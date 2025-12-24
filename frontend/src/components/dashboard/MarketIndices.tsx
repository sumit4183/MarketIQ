'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

const indices = [
    { name: 'S&P 500', value: '4,185.82', change: '+1.2%', isPositive: true },
    { name: 'Nasdaq 100', value: '14,320.45', change: '+1.8%', isPositive: true },
    { name: 'Bitcoin', value: '$36,420.00', change: '-0.4%', isPositive: false },
    { name: 'VIX', value: '14.25', change: '-2.1%', isPositive: false }, // VIX down is usually good, but strictly visually it's negative change
];

export default function MarketIndices() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {indices.map((index) => (
                <div key={index.name} className="bg-[#111111] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-gray-400 text-sm font-medium">{index.name}</span>
                        {index.isPositive ? (
                            <TrendingUp className="w-4 h-4 text-green-500" />
                        ) : (
                            <TrendingDown className="w-4 h-4 text-red-500" />
                        )}
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-white">{index.value}</span>
                        <span className={`text-sm font-medium ${index.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                            {index.change}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}
