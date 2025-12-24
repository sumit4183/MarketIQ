'use client';

import React from 'react';
import { Calendar } from 'lucide-react';
import DailyBriefingCard from '@/components/analysis/DailyBriefingCard';
import { TickerFocusCard } from '@/components/analysis/TickerFocusCard';

const tickerAnalysis = [
    {
        symbol: 'AAPL',
        name: 'Apple Inc.',
        timeframe: 'Today',
        recommendation: 'Buy' as const,
        summary: 'Strong iPhone 15 demand signals offset China concerns. Services revenue growth remains a key catalyst for Q4 earnings surprise.',
        targetPrice: '195',
        confidence: 85
    },
    {
        symbol: 'TSLA',
        name: 'Tesla, Inc.',
        timeframe: 'Today',
        recommendation: 'Hold' as const,
        summary: 'Margin compression fears linger after recent price cuts. Watching Cybertruck delivery numbers for the next major catalyst.',
        targetPrice: '240',
        confidence: 62
    },
    {
        symbol: 'NVDA',
        name: 'NVIDIA Corp.',
        timeframe: 'Yesterday',
        recommendation: 'Strong Buy' as const,
        summary: 'AI demand continues to outstrip supply. Data center revenue expected to double YoY. Valuation concerns persist but growth justifies premium.',
        targetPrice: '600',
        confidence: 92
    }
];

export default function AnalysisPage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Expert Analysis</h1>
                    <p className="text-sm text-gray-500">AI-driven insights and daily market intelligence</p>
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#111111] border border-white/10 rounded-lg text-sm text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>October 24, 2023</span>
                </div>
            </div>

            <div className="space-y-8">
                {/* Hero Section */}
                <DailyBriefingCard />

                {/* Ticker Focus Grid */}
                <div>
                    <h2 className="text-lg font-semibold text-white mb-4">Ticker Focus</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {tickerAnalysis.map((ticker) => (
                            <TickerFocusCard key={ticker.symbol} {...ticker} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
