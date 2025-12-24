'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Filter } from 'lucide-react';
import { NewsCard } from '@/components/explore/NewsCard';
import { TrendingTickers } from '@/components/explore/TrendingTickers';
import { TopMovers } from '@/components/explore/TopMovers';
import { FilterMenu } from '@/components/explore/FilterMenu';
import { CustomizeFeedModal } from '@/components/explore/CustomizeFeedModal';
import api from '@/lib/api';

interface NewsItem {
    title: string;
    url: string;
    source: string;
    summary: string;
    published_at: string;
    sentiment_label: string;
    sentiment_score: string;
}

export default function ExplorePage() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [page, setPage] = useState(0);
    const LIMIT = 10;

    // Filter & Settings State
    const [filters, setFilters] = useState<{ sentiment?: string; source?: string }>({});
    const [feedSettings, setFeedSettings] = useState({ watchlistOnly: false });
    const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);

    const fetchNews = useCallback(async (skip: number, isLoadMore = false, currentFilters = filters, currentSettings = feedSettings) => {
        try {
            let tickerFilter: string | undefined = undefined;

            // If Watchlist Only, fetch watchlist first
            if (currentSettings.watchlistOnly) {
                try {
                    const watchlist = await api.getWatchlist();
                    if (watchlist && watchlist.length > 0) {
                        tickerFilter = watchlist.map((w: any) => w.symbol).join(',');
                    } else {
                        // Watchlist empty, but filter is on -> return empty or handle gracefully
                        // For now, let's pass a dummy filter or just empty
                        tickerFilter = "EMPTY_WATCHLIST_PLACEHOLDER";
                    }
                } catch (e) {
                    console.error("Failed to fetch watchlist for filter", e);
                }
            }

            const apiFilters = {
                ...currentFilters,
                tickers: tickerFilter
            };

            const data = await api.getNews(skip, LIMIT, apiFilters);

            if (data.length < LIMIT) {
                setHasMore(false);
            }

            if (isLoadMore) {
                setNews(prev => [...prev, ...data]);
            } else {
                setNews(data);
            }
        } catch (error) {
            console.error("Failed to fetch news", error);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    }, [filters, feedSettings]);

    // Initial Fetch
    useEffect(() => {
        fetchNews(0);
    }, []); // Run once on mount, but we also need to refetch when filters change.

    // Refetch when filters or settings change
    useEffect(() => {
        setLoading(true);
        setPage(0);
        setHasMore(true);
        fetchNews(0, false, filters, feedSettings);
    }, [filters, feedSettings, fetchNews]);

    const handleLoadMore = () => {
        setLoadingMore(true);
        const nextPage = page + 1;
        setPage(nextPage);
        fetchNews(nextPage * LIMIT, true);
    };

    const handleFilterChange = (newFilters: { sentiment?: string; source?: string }) => {
        setFilters(newFilters);
    };

    const handleSaveSettings = (newSettings: { watchlistOnly: boolean }) => {
        setFeedSettings(newSettings);
    };

    // Helper to extract potential tickers from text (simple regex)
    const extractTickers = (text: string) => {
        const matches = text.match(/\$[A-Z]{2,5}/g);
        return matches ? matches.map(t => t.replace('$', '')) : [];
    };

    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-white">Explore Feed</h1>
                <div className="flex gap-3">
                    <FilterMenu onFilterChange={handleFilterChange} />

                    <button
                        onClick={() => setIsCustomizeModalOpen(true)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${feedSettings.watchlistOnly
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-white text-black hover:bg-gray-200'
                            }`}
                    >
                        Customize Feed
                    </button>
                </div>
            </div>

            <CustomizeFeedModal
                isOpen={isCustomizeModalOpen}
                onClose={() => setIsCustomizeModalOpen(false)}
                onSave={handleSaveSettings}
                initialSettings={feedSettings}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Feed (Left) */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="mb-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-white">Market Pulse</h2>
                            {feedSettings.watchlistOnly && (
                                <span className="text-xs font-medium px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/20">
                                    Watchlist Only
                                </span>
                            )}
                        </div>

                        <div className="space-y-6">
                            {loading ? (
                                <div className="text-center py-12 text-gray-500">Loading market pulse...</div>
                            ) : news.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    {feedSettings.watchlistOnly
                                        ? "No news found for your watchlist."
                                        : "No news available matching your filters."}
                                </div>
                            ) : (
                                news.map((item, idx) => (
                                    <NewsCard
                                        key={idx}
                                        source={item.source}
                                        publishedAt={item.published_at}
                                        sentiment={item.sentiment_label as any}
                                        title={item.title}
                                        summary={item.summary}
                                        tickers={extractTickers(item.title + " " + item.summary)}
                                        url={item.url}
                                    />
                                ))
                            )}
                        </div>
                    </div>

                    {hasMore && news.length > 0 && (
                        <div className="flex justify-center pt-4">
                            <button
                                onClick={handleLoadMore}
                                disabled={loadingMore}
                                className="px-6 py-3 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-50"
                            >
                                {loadingMore ? 'Loading...' : 'Load More News'}
                            </button>
                        </div>
                    )}
                </div>

                {/* Sidebar (Right) */}
                <div className="lg:col-span-4">
                    <div className="sticky top-4 space-y-8">
                        <TrendingTickers />
                        <TopMovers />
                    </div>
                </div>
            </div>
        </div>
    );
}
