import React from 'react';
import { Play, Save } from 'lucide-react';

export function StrategyConfig() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Configure Strategy</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2" suppressHydrationWarning>
                    <label className="text-xs font-medium text-gray-400">Ticker Symbol</label>
                    <input
                        type="text"
                        placeholder="e.g., AAPL"
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20"
                        suppressHydrationWarning
                    />
                </div>
                <div className="space-y-2" suppressHydrationWarning>
                    <label className="text-xs font-medium text-gray-400">Long Period</label>
                    <input
                        type="number"
                        defaultValue={50}
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20"
                        suppressHydrationWarning
                    />
                </div>

                <div className="space-y-2" suppressHydrationWarning>
                    <label className="text-xs font-medium text-gray-400">Strategy Type</label>
                    <select className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20" suppressHydrationWarning>
                        <option>Simple Moving Average (SMA)</option>
                        <option>Exponential Moving Average (EMA)</option>
                        <option>RSI Reversal</option>
                        <option>MACD Crossover</option>
                    </select>
                </div>
                <div className="space-y-2" suppressHydrationWarning>
                    <label className="text-xs font-medium text-gray-400">Start Date</label>
                    <input
                        type="date"
                        defaultValue="2023-01-01"
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20"
                        suppressHydrationWarning
                    />
                </div>

                <div className="space-y-2" suppressHydrationWarning>
                    <label className="text-xs font-medium text-gray-400">Short Period</label>
                    <input
                        type="number"
                        defaultValue={20}
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20"
                        suppressHydrationWarning
                    />
                </div>
                <div className="space-y-2" suppressHydrationWarning>
                    <label className="text-xs font-medium text-gray-400">End Date</label>
                    <input
                        type="date"
                        defaultValue="2024-01-01"
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20"
                        suppressHydrationWarning
                    />
                </div>
            </div>

            <div className="flex gap-3">
                <button className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors">
                    <Play className="w-4 h-4" />
                    Run Backtest
                </button>
                <button className="flex items-center gap-2 px-6 py-2 bg-[#1A1A1A] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                    <Save className="w-4 h-4" />
                    Save Strategy
                </button>
            </div>
        </div>
    );
}
