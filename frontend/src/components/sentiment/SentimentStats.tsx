import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function SentimentStats() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bullish */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-400 mb-4">Bullish Sentiment</h3>
                <div className="flex items-end justify-between">
                    <div>
                        <div className="text-3xl font-bold text-green-500 mb-1">64%</div>
                        <div className="text-xs text-gray-500">+5% from yesterday</div>
                    </div>
                    <TrendingUp className="w-6 h-6 text-green-500 mb-2" />
                </div>
            </div>

            {/* Neutral */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-400 mb-4">Neutral Sentiment</h3>
                <div className="flex items-end justify-between">
                    <div>
                        <div className="text-3xl font-bold text-white mb-1">21%</div>
                        <div className="text-xs text-gray-500">-2% from yesterday</div>
                    </div>
                    <Minus className="w-6 h-6 text-gray-500 mb-2" />
                </div>
            </div>

            {/* Bearish */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-400 mb-4">Bearish Sentiment</h3>
                <div className="flex items-end justify-between">
                    <div>
                        <div className="text-3xl font-bold text-red-500 mb-1">15%</div>
                        <div className="text-xs text-gray-500">-3% from yesterday</div>
                    </div>
                    <TrendingDown className="w-6 h-6 text-red-500 mb-2" />
                </div>
            </div>
        </div>
    );
}
