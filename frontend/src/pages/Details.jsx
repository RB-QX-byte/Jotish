import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Webcam from 'react-webcam';
import { useSpring, animated } from '@react-spring/web';
import { Camera, ArrowLeft, Loader2, RefreshCw, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SKIP_FIELDS = new Set(['id', 'profile_image']);

const formatKey = (key) =>
    key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const Details = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const webcamRef = useRef(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [isCapturing, setIsCapturing] = useState(false);

    // Camera device selection
    const [devices, setDevices] = useState([]);
    const [selectedDeviceId, setSelectedDeviceId] = useState(null);

    const record = location.state?.record;

    // Enumerate available video input devices when camera is opened
    const handleCameraOpen = async () => {
        try {
            // Request permission first so devices populate with labels
            await navigator.mediaDevices.getUserMedia({ video: true });
            const allDevices = await navigator.mediaDevices.enumerateDevices();
            const videoDevices = allDevices.filter(d => d.kind === 'videoinput');
            setDevices(videoDevices);

            // Prefer built-in / integrated camera: look for "integrated" or "built-in"
            // in the label, otherwise fall back to the first device
            const builtIn = videoDevices.find(d =>
                /integrated|built.?in|internal|facetime|hd camera/i.test(d.label)
            );
            setSelectedDeviceId(builtIn?.deviceId || videoDevices[0]?.deviceId || null);
        } catch (e) {
            console.warn('Could not enumerate devices:', e);
            setSelectedDeviceId(null); // fall back to default
        }
        setIsCameraOpen(true);
    };

    const fadeProps = useSpring({
        from: { opacity: 0, transform: 'translateY(20px)' },
        to: { opacity: 1, transform: 'translateY(0)' },
    });

    const slideProps = useSpring({
        transform: isCameraOpen ? 'translateY(0%)' : 'translateY(100%)',
        opacity: isCameraOpen ? 1 : 0,
        config: { tension: 280, friction: 25 }
    });

    if (!record) {
        return (
            <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-zinc-100">
                <h2 className="text-2xl font-bold mb-4">Record Not Found</h2>
                <p className="text-zinc-400 mb-6">Please select an employee from the list first.</p>
                <Link to="/list">
                    <Button variant="outline" className="border-indigo-500/50 text-indigo-300">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Directory
                    </Button>
                </Link>
            </div>
        );
    }

    const capturePhoto = useCallback(async () => {
        if (!webcamRef.current) return;
        setIsCapturing(true);
        await new Promise(resolve => setTimeout(resolve, 300));
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) {
            navigate('/photo-result', { state: { imageSrc, record } });
        }
        setIsCapturing(false);
    }, [webcamRef, navigate, record]);

    const displayName = record.employee_name || record.name || 'Unknown User';
    const displayId = record.id || record.employee_id || 'N/A';
    const fields = Object.entries(record).filter(([key]) => !SKIP_FIELDS.has(key));

    // Build videoConstraints: prefer selected device, else fall back to facingMode: 'user'
    const videoConstraints = selectedDeviceId
        ? { deviceId: { exact: selectedDeviceId } }
        : { facingMode: 'user' };

    return (
        <div className="min-h-screen bg-zinc-950 pb-20 relative overflow-hidden font-sans text-zinc-100">
            {/* Header */}
            <header className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
                <div className="max-w-4xl mx-auto flex items-center">
                    <Link to="/list">
                        <Button variant="ghost" size="icon" className="mr-4 text-zinc-400 hover:text-white hover:bg-zinc-800">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <h1 className="text-xl font-semibold tracking-tight text-white">Employee Profile</h1>
                </div>
            </header>

            <main className="max-w-4xl mx-auto p-6 mt-6">
                <animated.div style={fadeProps}>
                    <Card className="bg-zinc-900 border-zinc-800 overflow-hidden shadow-2xl text-white">
                        <div className="h-28 bg-gradient-to-r from-indigo-900/60 to-purple-900/60" />
                        <CardHeader className="relative pb-0 pt-0">
                            <div className="w-24 h-24 rounded-full bg-zinc-800 border-4 border-zinc-900 absolute -top-12 flex items-center justify-center text-3xl font-bold text-zinc-200 shadow-xl">
                                {displayName[0].toUpperCase()}
                            </div>
                            <div className="mt-14 mb-4">
                                <CardTitle className="text-3xl font-bold">{displayName}</CardTitle>
                                <p className="text-indigo-400 font-medium mt-1 uppercase text-sm tracking-wider">
                                    ID: {displayId}
                                </p>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                                {fields.map(([key, value]) => (
                                    <div key={key} className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50 space-y-1">
                                        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                                            {formatKey(key)}
                                        </p>
                                        <p className="text-lg font-semibold text-zinc-100 truncate">
                                            {value !== null && value !== '' ? String(value) : <span className="text-zinc-600 italic">N/A</span>}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Camera trigger */}
                    <div className="mt-8 flex justify-center">
                        <Button
                            onClick={handleCameraOpen}
                            size="lg"
                            className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_30px_rgba(79,70,229,0.3)] hover:shadow-[0_0_40px_rgba(79,70,229,0.5)] transition-all h-14 px-8 rounded-full text-lg"
                        >
                            <Camera className="w-5 h-5 mr-3" />
                            Capture ID Photo
                        </Button>
                    </div>
                </animated.div>
            </main>

            {/* Fullscreen Camera Overlay */}
            <animated.div
                style={slideProps}
                className="fixed inset-0 z-50 bg-black flex flex-col pointer-events-auto"
            >
                {isCameraOpen && (
                    <>
                        <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
                            <h2 className="text-white font-medium pl-2">Capture Photo</h2>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsCameraOpen(false)}
                                className="text-white hover:bg-white/20 rounded-full h-10 px-4"
                            >
                                Cancel
                            </Button>
                        </div>

                        {/* Camera switcher – only shown if multiple cameras are detected */}
                        {devices.length > 1 && (
                            <div className="absolute top-16 inset-x-0 z-10 flex justify-center px-4">
                                <div className="bg-black/70 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
                                    <Camera className="w-4 h-4 text-zinc-400 shrink-0" />
                                    <select
                                        value={selectedDeviceId || ''}
                                        onChange={e => setSelectedDeviceId(e.target.value)}
                                        className="bg-transparent text-white text-sm outline-none cursor-pointer max-w-[220px] truncate"
                                    >
                                        {devices.map(d => (
                                            <option key={d.deviceId} value={d.deviceId} className="bg-zinc-900 text-white">
                                                {d.label || `Camera ${devices.indexOf(d) + 1}`}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0" />
                                </div>
                            </div>
                        )}

                        <div className="flex-1 relative bg-zinc-950 flex items-center justify-center overflow-hidden">
                            <Webcam
                                audio={false}
                                ref={webcamRef}
                                screenshotFormat="image/jpeg"
                                videoConstraints={videoConstraints}
                                className="w-full h-full object-cover md:object-contain bg-black"
                            />
                            {/* Viewfinder */}
                            <div className="absolute inset-0 pointer-events-none border-[40px] border-black/50" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 border-2 border-white/50 rounded-3xl pointer-events-none" />
                        </div>

                        <div className="bg-black p-8 pb-12 flex justify-center items-center h-40">
                            <button
                                onClick={capturePhoto}
                                disabled={isCapturing}
                                className="w-20 h-20 bg-white rounded-full border-4 border-zinc-500 outline outline-4 outline-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                            >
                                {isCapturing && <Loader2 className="w-8 h-8 text-black animate-spin" />}
                            </button>
                        </div>
                    </>
                )}
            </animated.div>
        </div>
    );
};

export default Details;
