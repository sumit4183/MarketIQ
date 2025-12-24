

import React from 'react';
import { Search } from 'lucide-react';
import { SentimentStats } from '@/components/sentiment/SentimentStats';
import { SentimentTrendChart } from '@/components/sentiment/SentimentTrendChart';
import { SectorHeatmap } from '@/components/sentiment/SectorHeatmap';
import { NewsDrivers } from '@/components/sentiment/NewsDrivers';

export default function SentimentPage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-1">Sentiment & Market Intelligence</h1>
                <p className="text-sm text-gray-500">Real-time sentiment analysis across markets</p>
            </div>

            {/* Search Bar */}
            <div className="bg-[#111111] border border-white/5 rounded-xl p-4 mb-8 flex gap-4">
                <div className="flex-1 relative" suppressHydrationWarning>
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search ticker for sentiment analysis..."
                        className="w-full bg-black/20 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-white/20"
                        suppressHydrationWarning
                    />
                </div>
                <button className="px-6 py-2 bg-white text-black font-bold rounded-lg text-sm hover:bg-gray-200 transition-colors">
                    Analyze
                </button>
            </div>

            <div className="space-y-8">
                {/* Stats Cards */}
                <SentimentStats />

                {/* Chart */}
                <SentimentTrendChart />

                {/* Heatmap */}
                <SectorHeatmap />

                {/* News Drivers */}
                <NewsDrivers />
            </div>
        </div>
    );
}
