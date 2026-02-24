import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { LogOut, LayoutDashboard, BarChart3, Users, Building2, Wallet, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { fetchTableData } from '../services/api';

const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-4 shadow-lg">
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
            <Icon className="w-5 h-5" />
        </div>
        <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium">{label}</p>
            <p className="text-xl font-bold text-white mt-0.5">{value}</p>
        </div>
    </div>
);

const List = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [listRef] = useAutoAnimate();

    useEffect(() => {
        const load = async () => {
            try {
                const employees = await fetchTableData();
                setData(employees);
            } catch (err) {
                setError('Failed to load employee data.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        load();
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem('isLoggedIn');
        navigate('/login');
    };

    // Derived stats
    const totalEmployees = data.length;
    const avgSalary = totalEmployees > 0
        ? Math.round(data.reduce((s, i) => s + parseInt(i.employee_salary || i.salary || 0), 0) / totalEmployees).toLocaleString()
        : '—';
    const topSalary = totalEmployees > 0
        ? Math.max(...data.map(i => parseInt(i.employee_salary || i.salary || 0))).toLocaleString()
        : '—';
    const uniqueCities = new Set(data.map(i => i.city).filter(Boolean)).size;

    return (
        <div className="min-h-screen bg-zinc-950 p-6 font-sans text-zinc-100">
            {/* Header Nav */}
            <nav className="flex flex-col sm:flex-row justify-between items-center mb-8 pb-4 border-b border-zinc-800 gap-4">
                <div className="flex items-center gap-3 text-indigo-400">
                    <LayoutDashboard className="w-8 h-8" />
                    <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
                </div>
                <div className="flex gap-4">
                    <Link to="/analytics">
                        <Button variant="outline" className="border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 hover:text-white transition-all bg-transparent">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Analytics &amp; Maps
                        </Button>
                    </Link>
                    <Button variant="ghost" onClick={handleLogout} className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                    </Button>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-8 duration-500">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-white mb-1">Employee Directory</h2>
                    <p className="text-zinc-400 text-sm">View and manage comprehensive employee records.</p>
                </div>

                {/* Stats row */}
                {!isLoading && data.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <StatCard icon={Users} label="Total Employees" value={totalEmployees} color="bg-indigo-500/15 text-indigo-400" />
                        <StatCard icon={Wallet} label="Avg Salary" value={`$${avgSalary}`} color="bg-emerald-500/15 text-emerald-400" />
                        <StatCard icon={TrendingUp} label="Top Salary" value={`$${topSalary}`} color="bg-amber-500/15 text-amber-400" />
                        <StatCard icon={Building2} label="Cities" value={uniqueCities} color="bg-blue-500/15 text-blue-400" />
                    </div>
                )}

                {error && (
                    <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm">
                        ⚠️ {error}
                    </div>
                )}

                {/* Main Table */}
                <Card className="bg-zinc-900/50 border-zinc-800/50 shadow-2xl backdrop-blur-sm overflow-hidden text-white">
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[600px]">
                                <thead>
                                    <tr className="bg-zinc-900/80 border-b border-zinc-800/50">
                                        <th className="font-medium text-zinc-400 p-4">#</th>
                                        <th className="font-medium text-zinc-400 p-4">Name</th>
                                        <th className="font-medium text-zinc-400 p-4 hidden md:table-cell">Position</th>
                                        <th className="font-medium text-zinc-400 p-4">Salary</th>
                                        <th className="font-medium text-zinc-400 p-4">City</th>
                                        <th className="font-medium text-zinc-400 p-4 hidden lg:table-cell">Start Date</th>
                                        <th className="font-medium text-zinc-400 p-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody ref={listRef} className="divide-y divide-zinc-800/50">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan="5" className="p-8 text-center text-zinc-500">
                                                <div className="flex items-center justify-center gap-3">
                                                    <div className="w-5 h-5 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                                                    Loading records...
                                                </div>
                                            </td>
                                        </tr>
                                    ) : data.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="p-8 text-center text-zinc-500">No records found.</td>
                                        </tr>
                                    ) : (
                                        data.map((item, index) => (
                                            <tr
                                                key={item.id || index}
                                                className="hover:bg-zinc-800/40 transition-colors cursor-pointer"
                                                onClick={() => navigate(`/details/${item.id || index}`, { state: { record: item } })}
                                            >
                                                <td className="p-4 text-zinc-500 text-sm">{index + 1}</td>
                                                <td className="p-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-9 h-9 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-semibold uppercase shrink-0">
                                                            {(item.employee_name || item.name || 'U')[0]}
                                                        </div>
                                                        <span className="font-medium text-zinc-200">
                                                            {item.employee_name || item.name || 'Unknown'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="p-4 text-zinc-400 text-sm hidden md:table-cell">
                                                    {item.position || '—'}
                                                </td>
                                                <td className="p-4">
                                                    <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                                                        <Wallet className="w-3.5 h-3.5" />
                                                        ${(item.employee_salary || item.salary || '0').toLocaleString()}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-zinc-400">
                                                    <span className="flex items-center gap-1.5">
                                                        <Building2 className="w-3.5 h-3.5 text-blue-400" />
                                                        {item.city || '—'}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-zinc-500 text-sm hidden lg:table-cell">
                                                    {item.start_date || '—'}
                                                </td>
                                                <td className="p-4 text-right">
                                                    <span className="text-xs text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full bg-indigo-500/5 hover:bg-indigo-500/20 transition-colors">
                                                        View →
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default List;
