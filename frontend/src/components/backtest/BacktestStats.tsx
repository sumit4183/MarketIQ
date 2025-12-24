import React from 'react';
import { TrendingUp, TrendingDown, BarChart2, Activity } from 'lucide-react';

export function BacktestStats() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Return */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-medium text-gray-500">$ Total Return</span>
                </div>
                <div className="text-3xl font-bold text-green-500 mb-1">+35.0%</div>
                <div className="text-xs text-gray-500">$3,500 profit</div>
            </div>

            {/* Win Rate */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-medium text-gray-500 flex items-center gap-2">
                        <TrendingUp className="w-3 h-3" /> Win Rate
                    </span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">62.5%</div>
                <div className="text-xs text-gray-500">35 wins / 21 losses</div>
            </div>

            {/* Sharpe Ratio */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-medium text-gray-500 flex items-center gap-2">
                        <BarChart2 className="w-3 h-3" /> Sharpe Ratio
                    </span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">1.82</div>
                <div className="text-xs text-gray-500">Risk-adjusted return</div>
            </div>

            {/* Max Drawdown */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-medium text-gray-500 flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Max Drawdown
                    </span>
                </div>
                <div className="text-3xl font-bold text-red-500 mb-1">-8.2%</div>
                <div className="text-xs text-gray-500">$820 max loss</div>
            </div>
        </div>
    );
}
