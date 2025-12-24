import React from 'react';
import { ThumbsUp, ThumbsDown, Share2, ExternalLink } from 'lucide-react';

interface NewsCardProps {
    source: string;
    publishedAt: string;
    sentiment: 'Positive' | 'Negative' | 'Neutral';
    title: string;
    summary: string;
    tickers: string[];
    url?: string;
}

export function NewsCard({ source, publishedAt, sentiment, title, summary, tickers, url }: NewsCardProps) {
    const [liked, setLiked] = React.useState(false);
    const [unliked, setUnliked] = React.useState(false);
    const [copied, setCopied] = React.useState(false);
    const [timeAgo, setTimeAgo] = React.useState('');

    const calculateTimeAgo = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (seconds < 0) return "Just now";

        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + "y ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + "mo ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + "d ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + "h ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + "m ago";
        return Math.floor(seconds) + "s ago";
    };

    React.useEffect(() => {
        setTimeAgo(calculateTimeAgo(publishedAt));
        const interval = setInterval(() => {
            setTimeAgo(calculateTimeAgo(publishedAt));
        }, 60000); // Update every minute

        return () => clearInterval(interval);
    }, [publishedAt]);

    const getSentimentStyles = (s: string) => {
        const lowerS = s.toLowerCase();
        if (lowerS === 'positive') return 'bg-green-500/10 text-green-500 border-green-500/20';
        if (lowerS === 'negative') return 'bg-red-500/10 text-red-500 border-red-500/20';
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    };

    const handleLike = () => {
        setLiked(!liked);
        if (unliked) setUnliked(false);
    };

    const handleUnlike = () => {
        setUnliked(!unliked);
        if (liked) setLiked(false);
    };

    const handleShare = async () => {
        if (url) {
            try {
                await navigator.clipboard.writeText(url);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        }
    };

    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6 hover:border-white/10 transition-all">
            <div className="flex items-center gap-3 mb-3">
                <span className="font-bold text-white text-sm">{source}</span>
                <span className="text-gray-500 text-xs">• {timeAgo}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded border uppercase font-medium ${getSentimentStyles(sentiment)}`}>
                    {sentiment}
                </span>
            </div>

            <h3 className="text-lg font-semibold text-white mb-2 leading-tight">
                {title}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {tickers.map((ticker) => (
                    <span key={ticker} className="px-2 py-1 bg-white/5 rounded text-xs font-medium text-gray-300 border border-white/5">
                        ${ticker}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex gap-4">
                    <button
                        onClick={handleLike}
                        className={`transition-colors ${liked ? 'text-green-500' : 'text-gray-500 hover:text-white'}`}
                    >
                        <ThumbsUp className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleUnlike}
                        className={`transition-colors ${unliked ? 'text-red-500' : 'text-gray-500 hover:text-white'}`}
                    >
                        <ThumbsDown className="w-4 h-4" />
                    </button>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={handleShare}
                        className={`flex items-center gap-2 text-xs transition-colors ${copied ? 'text-green-500' : 'text-gray-500 hover:text-white'}`}
                    >
                        <Share2 className="w-3 h-3" />
                        {copied ? 'Copied!' : 'Share'}
                    </button>
                    <a
                        href={url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors"
                    >
                        <ExternalLink className="w-3 h-3" />
                        Read Full
                    </a>
                </div>
            </div>
        </div>
    );
}
