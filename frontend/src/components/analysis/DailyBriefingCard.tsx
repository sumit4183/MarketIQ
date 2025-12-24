import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function DailyBriefingCard() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-2xl p-8 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">AI Daily Briefing</span>
                </div>

                <h2 className="text-2xl font-bold text-white mb-4">
                    Tech Sector Rallies Ahead of Earnings Week
                </h2>

                <p className="text-gray-400 leading-relaxed mb-6 max-w-3xl">
                    Markets are showing resilience this morning as traders position themselves for a busy earnings week.
                    <span className="text-gray-200 font-medium"> Mega-cap tech</span> is leading the charge, driven by retreating bond yields and optimism surrounding AI infrastructure spending.
                </p>

                <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-3 text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>
                            <strong className="text-blue-400">Yields Retreat:</strong> The 10-year Treasury yield pulled back to 4.85%, providing relief to growth stocks.
                        </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>
                            <strong className="text-blue-400">Oil Prices:</strong> Crude stabilized around $85/barrel, easing immediate inflation concerns.
                        </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>
                            <strong className="text-blue-400">Key Watch:</strong> Volatility is expected to pick up Wednesday ahead of the Fed minutes release.
                        </span>
                    </li>
                </ul>

                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium text-white transition-colors">
                    Read Full Report
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>

            {/* Decorative Icon */}
            <div className="absolute top-8 right-8 opacity-20">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
            </div>
        </div>
    );
}
