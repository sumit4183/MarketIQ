'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { date: 'Jan', value: 10000 },
    { date: 'Feb', value: 10500 },
    { date: 'Mar', value: 10200 },
    { date: 'Apr', value: 11000 },
    { date: 'May', value: 11500 },
    { date: 'Jun', value: 11200 },
    { date: 'Jul', value: 12000 },
    { date: 'Aug', value: 12500 },
    { date: 'Sep', value: 12200 },
    { date: 'Oct', value: 13000 },
    { date: 'Nov', value: 13200 },
    { date: 'Dec', value: 13500 },
];

export function EquityCurve() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Equity Curve</h2>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="date" stroke="#666" tick={{ fill: '#666' }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#666" tick={{ fill: '#666' }} axisLine={false} tickLine={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
