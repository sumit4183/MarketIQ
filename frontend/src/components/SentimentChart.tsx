import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../lib/api';

interface SentimentSnapshot {
    date: string;
    average_score: number;
    article_count: number;
}

export default function SentimentChart() {
    const [data, setData] = useState<SentimentSnapshot[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const snapshots = await api.getSentimentSnapshots();
                // Format date
                const formattedData = snapshots.map((item: any) => ({
                    ...item,
                    date: new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
                    average_score: parseFloat(item.average_score.toFixed(2))
                })).reverse(); // Show oldest to newest
                setData(formattedData);
            } catch (error) {
                console.error("Failed to fetch sentiment snapshots", error);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis
                        dataKey="date"
                        stroke="#525252"
                        tick={{ fill: '#737373', fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        dy={10}
                    />
                    <YAxis
                        stroke="#525252"
                        domain={['auto', 'auto']}
                        tick={{ fill: '#737373', fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        dx={-10}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1A1A1A',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                        }}
                        itemStyle={{ color: '#e2e8f0' }}
                        labelStyle={{ color: '#9ca3af', marginBottom: '0.25rem' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="average_score"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorScore)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
