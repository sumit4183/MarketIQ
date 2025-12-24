import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const newsItems = [
    {
        title: 'Fed Signals Rate Cuts in Q2',
        tickers: ['SPY', 'QQQ', 'IWM'],
        time: '2h ago',
        impact: 12,
        isPositive: true
    },
    {
        title: 'Tech Earnings Beat Expectations',
        tickers: ['AAPL', 'MSFT', 'GOOGL'],
        time: '4h ago',
        impact: 8,
        isPositive: true
    },
    {
        title: 'Oil Prices Surge on Supply Concerns',
        tickers: ['XLE', 'USO'],
        time: '5h ago',
        impact: -6,
        isPositive: false
    },
    {
        title: 'Consumer Confidence Drops',
        tickers: ['XLY', 'AMZN'],
        time: '6h ago',
        impact: -4,
        isPositive: false
    }
];

export function NewsDrivers() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Top News Drivers (24h)</h2>
            <div className="space-y-4">
                {newsItems.map((item, idx) => (
                    <div key={idx} className="bg-[#1A1A1A] rounded-lg p-4 border border-white/5 flex items-start gap-4">
                        <div className={`p-2 rounded-full ${item.isPositive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                            {item.isPositive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="text-sm font-medium text-white">{item.title}</h3>
                                <span className={`text-sm font-bold ${item.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                    {item.isPositive ? '+' : ''}{item.impact}%
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex gap-2">
                                    {item.tickers.map((ticker) => (
                                        <span key={ticker} className="text-[10px] px-1.5 py-0.5 bg-white/5 rounded text-gray-400 border border-white/5">
                                            {ticker}
                                        </span>
                                    ))}
                                </div>
                                <span className="text-xs text-gray-600">{item.time}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
