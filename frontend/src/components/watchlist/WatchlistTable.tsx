import React from 'react';
import { Star, Bell, MoreHorizontal, TrendingUp, TrendingDown } from 'lucide-react';

interface WatchlistItem {
    symbol: string;
    name: string;
    price: string;
    change: string;
    changePercent: string;
    isPositive: boolean;
    volume: string;
    mktCap: string;
    sentimentScore: number; // 0 to 100
    sentimentLabel: 'Very Bullish' | 'Bullish' | 'Neutral' | 'Bearish' | 'Very Bearish';
}

const mockData: WatchlistItem[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: '178.35', change: '+1.25', changePercent: '0.72%', isPositive: true, volume: '52.4M', mktCap: '2.8T', sentimentScore: 75, sentimentLabel: 'Bullish' },
    { symbol: 'TSLA', name: 'Tesla, Inc.', price: '235.40', change: '-5.60', changePercent: '2.32%', isPositive: false, volume: '112.1M', mktCap: '748B', sentimentScore: 30, sentimentLabel: 'Bearish' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '462.10', change: '+12.40', changePercent: '2.76%', isPositive: true, volume: '48.2M', mktCap: '1.1T', sentimentScore: 92, sentimentLabel: 'Very Bullish' },
    { symbol: 'AMD', name: 'Adv. Micro Devices', price: '105.20', change: '+2.10', changePercent: '2.04%', isPositive: true, volume: '65.8M', mktCap: '170B', sentimentScore: 65, sentimentLabel: 'Bullish' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: '332.80', change: '-1.10', changePercent: '0.33%', isPositive: false, volume: '22.5M', mktCap: '2.5T', sentimentScore: 50, sentimentLabel: 'Neutral' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: '135.20', change: '+1.80', changePercent: '1.35%', isPositive: true, volume: '35.1M', mktCap: '1.4T', sentimentScore: 70, sentimentLabel: 'Bullish' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '132.50', change: '-0.45', changePercent: '0.34%', isPositive: false, volume: '18.9M', mktCap: '1.7T', sentimentScore: 48, sentimentLabel: 'Neutral' },
];

export function WatchlistTable() {
    const getSentimentColor = (label: string) => {
        switch (label) {
            case 'Very Bullish': return 'bg-green-500';
            case 'Bullish': return 'bg-green-500';
            case 'Neutral': return 'bg-yellow-500';
            case 'Bearish': return 'bg-red-500';
            case 'Very Bearish': return 'bg-red-600';
            default: return 'bg-gray-500';
        }
    };

    const getSentimentTextColor = (label: string) => {
        switch (label) {
            case 'Very Bullish': return 'text-green-500';
            case 'Bullish': return 'text-green-500';
            case 'Neutral': return 'text-yellow-500';
            case 'Bearish': return 'text-red-500';
            case 'Very Bearish': return 'text-red-600';
            default: return 'text-gray-500';
        }
    };

    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                            <th className="p-4 pl-6">Symbol</th>
                            <th className="p-4 text-right">Price</th>
                            <th className="p-4 text-right">Change</th>
                            <th className="p-4 text-right">Volume</th>
                            <th className="p-4 text-right">Mkt Cap</th>
                            <th className="p-4 w-1/4">Sentiment</th>
                            <th className="p-4 text-center">Alerts</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {mockData.map((item) => (
                            <tr key={item.symbol} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 pl-6">
                                    <div className="flex items-center gap-3">
                                        <button className="text-gray-600 hover:text-yellow-500 transition-colors">
                                            <Star className="w-4 h-4" />
                                        </button>
                                        <div>
                                            <div className="font-bold text-white">{item.symbol}</div>
                                            <div className="text-xs text-gray-500">{item.name}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4 text-right font-medium text-white">
                                    ${item.price}
                                </td>
                                <td className="p-4 text-right">
                                    <div className={`flex flex-col items-end ${item.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                        <span className="flex items-center gap-1 text-xs font-bold">
                                            {item.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                            {item.changePercent}
                                        </span>
                                        <span className="text-xs opacity-80">
                                            {item.isPositive ? '+' : ''}{item.change}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-4 text-right text-sm text-gray-300">{item.volume}</td>
                                <td className="p-4 text-right text-sm text-gray-300">{item.mktCap}</td>
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${getSentimentColor(item.sentimentLabel)}`}
                                                style={{ width: `${item.sentimentScore}%` }}
                                            ></div>
                                        </div>
                                        <span className={`text-xs font-medium w-20 ${getSentimentTextColor(item.sentimentLabel)}`}>
                                            {item.sentimentLabel}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-4 text-center">
                                    <button className="text-gray-500 hover:text-white transition-colors">
                                        <Bell className="w-4 h-4" />
                                    </button>
                                </td>
                                <td className="p-4 text-center">
                                    <button className="text-gray-500 hover:text-white transition-colors">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
