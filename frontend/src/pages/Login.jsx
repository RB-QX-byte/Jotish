import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSpring, animated } from '@react-spring/web';
import { LogIn } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const Login = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const fadeProps = useSpring({
        from: { opacity: 0, transform: 'translateY(-20px) scale(0.95)' },
        to: { opacity: 1, transform: 'translateY(0) scale(1)' },
        config: { tension: 280, friction: 20 }
    });

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if ((username === 'testuser' && password === 'Test123') ||
            (username === 'test' && password === '123456')) {
            // Set auth flag before navigating so ProtectedRoute lets us through
            sessionStorage.setItem('isLoggedIn', 'true');
            navigate('/list');
        } else {
            setError('Invalid username or password.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4 relative overflow-hidden">
            {/* Cool background glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />

            <animated.div style={fadeProps} className="w-full max-w-md z-10">
                <Card className="border-indigo-900/50 bg-zinc-900/80 backdrop-blur-xl shadow-2xl">
                    <CardHeader className="space-y-1 text-center pb-8 border-b border-zinc-800">
                        <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 border border-indigo-500/30">
                            <LogIn className="w-6 h-6 text-indigo-400" />
                        </div>
                        <CardTitle className="text-3xl font-bold tracking-tight text-white">Welcome Back</CardTitle>
                        <CardDescription className="text-zinc-400">
                            Enter your credentials to access the portal
                        </CardDescription>
                    </CardHeader>

                    <form onSubmit={handleLogin}>
                        <CardContent className="space-y-4 pt-8">
                            {error && (
                                <div className="p-3 rounded-md bg-red-500/10 border border-red-500/50 text-red-500 text-sm mb-4">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <Label htmlFor="username" className="text-zinc-300">Username</Label>
                                <Input
                                    id="username"
                                    placeholder="e.g. testuser"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="bg-zinc-950/50 border-zinc-800 focus-visible:ring-indigo-500 text-white placeholder:text-zinc-600"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-zinc-300">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-zinc-950/50 border-zinc-800 focus-visible:ring-indigo-500 text-white placeholder:text-zinc-600"
                                    required
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="pb-8">
                            <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-300 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)]">
                                Sign In
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </animated.div>
        </div>
    );
};

export default Login;
