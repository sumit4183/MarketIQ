'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', bullish: 60, neutral: 25, bearish: 15 },
    { name: 'Tue', bullish: 62, neutral: 23, bearish: 15 },
    { name: 'Wed', bullish: 58, neutral: 27, bearish: 15 },
    { name: 'Thu', bullish: 65, neutral: 20, bearish: 15 },
    { name: 'Fri', bullish: 64, neutral: 21, bearish: 15 },
];

export function SentimentTrendChart() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Sentiment Trend (Last 5 Days)</h2>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        stackOffset="expand"
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="name" stroke="#666" tick={{ fill: '#666' }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#666" tick={{ fill: '#666' }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value * 100}`} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="bearish" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.8} />
                        <Area type="monotone" dataKey="neutral" stackId="1" stroke="#000000" fill="#000000" fillOpacity={0.8} />
                        <Area type="monotone" dataKey="bullish" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.8} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-xs text-red-500 font-medium">Bearish</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-xs text-green-500 font-medium">Bullish</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-black border border-white/20"></div>
                    <span className="text-xs text-gray-400 font-medium">Neutral</span>
                </div>
            </div>
        </div>
    );
}
