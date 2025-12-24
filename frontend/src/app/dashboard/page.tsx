'use client';

import { useAuth } from '@/lib/auth';
import api from '@/lib/api';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Settings } from 'lucide-react';
import Link from 'next/link';

import NewsFeed from '@/components/NewsFeed';
import SentimentChart from '@/components/SentimentChart';
import AIAnalyst from '@/components/AIAnalyst';
import Watchlist from '@/components/Watchlist';
import EconomicCalendar from '@/components/EconomicCalendar';
import DailyBrief from '@/components/DailyBrief';
import TradeInsights from '@/components/TradeInsights';
import MarketIndices from '@/components/dashboard/MarketIndices';

export default function DashboardPage() {
    const { user, logout, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-white">Loading...</div>;
    }

    return (
        <div className="space-y-6 max-w-[1600px] mx-auto">
            {/* Top Row: Market Indices */}
            <MarketIndices />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Main Column (Left) */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Market Overview Chart */}
                    <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-lg font-semibold text-white">Market Overview</h2>
                                <p className="text-sm text-gray-500">Intraday performance for SPY</p>
                            </div>
                            <div className="flex gap-2">
                                {['1D', '1W', '1M'].map((period) => (
                                    <button
                                        key={period}
                                        className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${period === '1D'
                                            ? 'bg-white/10 text-white'
                                            : 'text-gray-500 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {period}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="h-[400px]">
                            <SentimentChart />
                        </div>
                    </div>

                    {/* Bottom Row: Sentiment & Events */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Market Sentiment */}
                        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-semibold text-white">Market Sentiment</h3>
                                <button className="text-gray-500 hover:text-white">...</button>
                            </div>
                            {/* Gauges would go here, reusing SentimentChart logic or new component */}
                            <div className="h-[200px] flex items-center justify-center text-gray-500">
                                {/* Placeholder for Gauges - using existing chart for now but styled differently in next step */}
                                <div className="w-full text-center">
                                    <div className="text-4xl font-bold text-green-500 mb-2">65</div>
                                    <div className="text-sm text-gray-400">Overall Sentiment</div>
                                </div>
                            </div>
                        </div>

                        {/* Economic Events */}
                        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-semibold text-white">Today's Economic Events</h3>
                            </div>
                            <div className="h-[400px] overflow-y-auto custom-scrollbar">
                                <EconomicCalendar />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Side Column (Right) */}
                <div className="lg:col-span-4 space-y-6">
                    {/* AI Analyst */}
                    <div className="bg-[#111111] border border-white/5 rounded-xl p-6 h-[600px] flex flex-col">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                            <h3 className="font-semibold text-white">AI Analyst</h3>
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <AIAnalyst />
                        </div>
                    </div>

                    {/* Watchlist */}
                    <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold text-white">Watchlist</h3>
                        </div>
                        <div className="h-[400px]">
                            <Watchlist />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
