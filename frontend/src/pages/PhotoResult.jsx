import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useSpring, animated } from '@react-spring/web';
import { CheckCircle2, ArrowLeft, Download, UploadCloud, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const PhotoResult = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { imageSrc, record } = location.state || {};

    const [isSaved, setIsSaved] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    const fadeProps = useSpring({
        from: { opacity: 0, transform: 'scale(0.95)' },
        to: { opacity: 1, transform: 'scale(1)' },
    });

    if (!imageSrc) {
        return (
            <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-zinc-100">
                <h2 className="text-2xl font-bold mb-4">No Photo Found</h2>
                <p className="text-zinc-400 mb-6">Please go back and capture a photo first.</p>
                <Link to="/list">
                    <Button variant="outline" className="border-indigo-500/50 text-indigo-300">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Directory
                    </Button>
                </Link>
            </div>
        );
    }

    // ─── Download to device ────────────────────────────────────────────────────
    // Converts the base64 screenshot into a file download.
    // This works entirely client-side with no backend required.
    const handleDownload = () => {
        const employeeName = (record?.employee_name || record?.name || 'employee')
            .replace(/\s+/g, '_').toLowerCase();
        const link = document.createElement('a');
        link.href = imageSrc;
        link.download = `${employeeName}_id_photo.jpg`;
        link.click();
        setIsSaved(true);
    };

    // ─── Optional: also try to POST to backend (best-effort) ──────────────────
    const handleSaveToServer = async () => {
        setIsUploading(true);
        try {
            const response = await fetch('http://localhost:5000/api/photo/photo_result', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ recordId: record?.id, image: imageSrc })
            });
            if (!response.ok) throw new Error('Server returned an error');
            setIsSaved(true);
        } catch {
            // Backend is optional – fall back to local download instead
            handleDownload();
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 p-6 flex flex-col items-center justify-center font-sans">
            <animated.div style={fadeProps} className="w-full max-w-xl">
                <Card className="bg-zinc-900 border-zinc-800 overflow-hidden shadow-2xl relative text-white">
                    <CardHeader className="text-center pb-4 border-b border-zinc-800/50">
                        <CardTitle className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                            Photo Captured
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="p-6">
                        <div className="rounded-xl overflow-hidden border-2 border-zinc-800 bg-black relative w-full aspect-[4/3] flex items-center justify-center shadow-inner">
                            <img
                                src={imageSrc}
                                alt="Captured photo"
                                className="w-full h-full object-cover"
                            />
                            {isSaved && (
                                <div className="absolute inset-0 bg-emerald-500/20 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-500">
                                    <div className="bg-zinc-900 rounded-full p-3 mb-2 shadow-lg">
                                        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                                    </div>
                                    <p className="px-4 py-1.5 bg-zinc-900 rounded-full text-sm font-medium text-emerald-400 shadow-lg">
                                        Saved Successfully
                                    </p>
                                </div>
                            )}
                        </div>

                        {!isSaved && (
                            <p className="text-zinc-400 text-center text-sm mt-4">
                                Review the image before saving to{' '}
                                <span className="text-zinc-200">{record?.employee_name || record?.name || 'the employee'}</span>'s profile.
                            </p>
                        )}
                    </CardContent>

                    <CardFooter className="flex gap-3 p-6 pt-0 flex-wrap">
                        {!isSaved ? (
                            <>
                                <Button
                                    variant="outline"
                                    className="flex-1 border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                                    onClick={() => navigate(-1)}
                                    disabled={isUploading}
                                >
                                    Retake Photo
                                </Button>

                                {/* Download to device — always works, no backend needed */}
                                <Button
                                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white"
                                    onClick={handleDownload}
                                    disabled={isUploading}
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Download
                                </Button>

                                {/* Save via server — attempts backend, falls back to download */}
                                <Button
                                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white"
                                    onClick={handleSaveToServer}
                                    disabled={isUploading}
                                >
                                    {isUploading ? (
                                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</>
                                    ) : (
                                        <><UploadCloud className="w-4 h-4 mr-2" /> Save Photo</>
                                    )}
                                </Button>
                            </>
                        ) : (
                            <Link to="/list" className="w-full">
                                <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white">
                                    Return to Directory
                                </Button>
                            </Link>
                        )}
                    </CardFooter>
                </Card>
            </animated.div>
        </div>
    );
};

export default PhotoResult;
