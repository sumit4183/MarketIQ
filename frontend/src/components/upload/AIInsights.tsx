import React from 'react';
import { Sparkles } from 'lucide-react';

export function AIInsights() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-1.5 rounded bg-blue-600/10">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                </div>
                <h2 className="text-lg font-bold text-white">AI Performance Insights</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#1A1A1A] border border-white/5 rounded-lg p-5">
                    <h3 className="text-sm font-bold text-red-500 mb-2">The "Earnings Week" Leak</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        You consistently lose money during earnings weeks. Your win rate drops from 68% to 32% when trading symbols reporting earnings within 3 days.
                    </p>
                </div>

                <div className="bg-[#1A1A1A] border border-white/5 rounded-lg p-5">
                    <h3 className="text-sm font-bold text-green-500 mb-2">Best Time of Day</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Your most profitable trades occur between 10:30 AM and 11:30 AM EST. Consider focusing your size during this volatility window.
                    </p>
                </div>
            </div>
        </div>
    );
}
