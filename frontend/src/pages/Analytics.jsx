import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BarChart3, Map as MapIcon, Loader2, Users } from 'lucide-react';
import { EmployeeChart } from '../components/EmployeeChart';
import { CityMapDP } from '../components/CityMapDP';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSpring, animated } from '@react-spring/web';
import { fetchTableData } from '../services/api';

const Analytics = () => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const fadeProps = useSpring({
        from: { opacity: 0, transform: 'translateY(20px)' },
        to: { opacity: 1, transform: 'translateY(0)' },
        delay: 100
    });

    useEffect(() => {
        const load = async () => {
            try {
                const employees = await fetchTableData();
                setData(employees);
            } catch (err) {
                setError('Failed to load analytics data.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        load();
    }, []);

    return (
        <div className="min-h-screen bg-zinc-950 p-6 font-sans text-zinc-100">
            <nav className="flex items-center mb-8 pb-4 border-b border-zinc-800 gap-4">
                <Link to="/list">
                    <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div className="flex items-center gap-3 text-indigo-400">
                    <BarChart3 className="w-8 h-8" />
                    <h1 className="text-2xl font-bold text-white tracking-tight">Organization Analytics</h1>
                </div>
            </nav>

            <animated.div style={fadeProps} className="max-w-7xl mx-auto space-y-6">
                {error && (
                    <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm">
                        {error}
                    </div>
                )}

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center p-20 text-indigo-400">
                        <Loader2 className="w-10 h-10 animate-spin mb-4" />
                        <p className="animate-pulse">Loading analytics data...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Chart Card */}
                        <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm text-white shadow-xl">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-xl flex items-center gap-2">
                                            <Users className="w-5 h-5 text-indigo-400" />
                                            Salary Overview
                                        </CardTitle>
                                        <CardDescription className="text-zinc-400 mt-1">
                                            Salaries of the first 10 employees
                                        </CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="px-4 pb-4">
                                <EmployeeChart data={data} />
                            </CardContent>
                        </Card>

                        {/* Map Card */}
                        <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm text-white shadow-xl">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-xl flex items-center gap-2">
                                            <MapIcon className="w-5 h-5 text-emerald-400" />
                                            Global Distribution
                                        </CardTitle>
                                        <CardDescription className="text-zinc-400 mt-1">
                                            Employee concentration by city
                                        </CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="h-full">
                                <CityMapDP data={data} />
                            </CardContent>
                        </Card>
                    </div>
                )}
            </animated.div>
        </div>
    );
};

export default Analytics;
