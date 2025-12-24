import React from 'react';
import { ShieldCheck, Activity } from 'lucide-react';

export function ActiveMonitorsCard() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
                <ShieldCheck className="w-5 h-5 text-yellow-500" />
                <h2 className="text-lg font-bold text-yellow-500">Active Monitors</h2>
            </div>

            <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                        <div className="text-sm font-medium text-gray-300 mb-1">Sentiment Scanners</div>
                        <div className="text-xs text-gray-500">Scanning Top 500 by Vol</div>
                    </div>
                    <span className="text-xs font-bold text-green-500">Active</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                        <div className="text-sm font-medium text-gray-300 mb-1">Price Breakouts</div>
                        <div className="text-xs text-gray-500">5% move / 15min</div>
                    </div>
                    <span className="text-xs font-bold text-green-500">Active</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                        <div className="text-sm font-medium text-gray-300 mb-1">News Sentiment</div>
                        <div className="text-xs text-gray-500">delayed ~2mins</div>
                    </div>
                    <span className="text-xs font-bold text-yellow-500">Degraded</span>
                </div>
            </div>

            <button className="w-full mt-6 py-3 bg-[#1A1A1A] hover:bg-[#222] border border-white/5 rounded-lg text-sm font-medium text-gray-300 transition-colors">
                View System Status
            </button>
        </div>
    );
}
