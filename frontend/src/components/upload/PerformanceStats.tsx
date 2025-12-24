import React from 'react';
import { TrendingUp, Target, BarChart2 } from 'lucide-react';

export function PerformanceStats() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Net P&L */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Net P&L</span>
                    <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">+$4,250.50</div>
                <div className="text-xs text-gray-500">+12.4% this month</div>
            </div>

            {/* Win Rate */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Win Rate</span>
                    <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">68.2%</div>
                <div className="text-xs text-gray-500">42 wins / 19 losses</div>
            </div>

            {/* Profit Factor */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Profit Factor</span>
                    <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">2.14</div>
                <div className="text-xs text-gray-500">Gross Win / Gross Loss</div>
            </div>

            {/* Avg Winner */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Avg Winner</span>
                    <Target className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">$325.00</div>
                <div className="text-xs text-gray-500">vs $152.00 Avg Loser</div>
            </div>
        </div>
    );
}
