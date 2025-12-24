import React, { useEffect, useState } from 'react';
import api from '../lib/api';
import { ExternalLink, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface NewsItem {
    title: string;
    url: string;
    source: string;
    summary: string;
    published_at: string;
    sentiment_label: string;
    sentiment_score: string;
}

export default function NewsFeed() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const data = await api.getNews();
                setNews(data);
            } catch (error) {
                console.error("Failed to fetch news", error);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
        // Poll every minute
        const interval = setInterval(fetchNews, 60000);
        return () => clearInterval(interval);
    }, []);

    const getSentimentIcon = (label: string) => {
        switch (label?.toLowerCase()) {
            case 'positive': return <TrendingUp className="w-4 h-4 text-green-500" />;
            case 'negative': return <TrendingDown className="w-4 h-4 text-red-500" />;
            default: return <Minus className="w-4 h-4 text-gray-400" />;
        }
    };

    const getSentimentColor = (label: string) => {
        switch (label?.toLowerCase()) {
            case 'positive': return 'bg-green-500/10 text-green-500 border-green-500/20';
            case 'negative': return 'bg-red-500/10 text-red-500 border-red-500/20';
            default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
        }
    };

    if (loading) return <div className="text-gray-400 text-sm">Loading news...</div>;

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                    Market News
                </h2>
                <span className="text-xs text-gray-500 font-mono">LIVE</span>
            </div>

            <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">
                {news.map((item, index) => (
                    <div key={index} className="group p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
                        <div className="flex justify-between items-start gap-4">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 flex-wrap">
                                    <span className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full border flex items-center gap-1.5 ${getSentimentColor(item.sentiment_label)}`}>
                                        {getSentimentIcon(item.sentiment_label)}
                                        {item.sentiment_label || 'Neutral'}
                                    </span>
                                    <span className="text-xs text-gray-400 font-medium">{item.source}</span>
                                    <span className="text-xs text-gray-600">•</span>
                                    <span className="text-xs text-gray-500">{new Date(item.published_at).toLocaleDateString([], { month: 'short', day: 'numeric' })} • {new Date(item.published_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-200 leading-relaxed group-hover:text-blue-400 transition-colors">
                                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                                        {item.title}
                                    </a>
                                </h3>
                                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{item.summary}</p>
                            </div>
                            <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
