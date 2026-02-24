import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

export const EmployeeChart = ({ data }) => {
    // Assignment requirement: "salaries of the FIRST TEN employees" (by index, not sorted by salary)
    const first10Data = data.slice(0, 10).map(item => ({
        name: item.employee_name || item.name || 'Unknown',
        salary: parseInt(item.employee_salary || item.salary || 0)
    }));

    return (
        <div className="h-[400px] w-full">
            {first10Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={first10Data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                        <XAxis
                            dataKey="name"
                            stroke="#a1a1aa"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                        />
                        <YAxis
                            stroke="#a1a1aa"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `$${value.toLocaleString()}`}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                            contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', color: '#fff' }}
                            itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                            formatter={(value) => [`$${value.toLocaleString()}`, 'Salary']}
                        />
                        <Bar dataKey="salary" radius={[4, 4, 0, 0]}>
                            {first10Data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={'#6366f1'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className="h-full flex items-center justify-center text-zinc-500">
                    No salary data available for chart.
                </div>
            )}
        </div>
    );
};
