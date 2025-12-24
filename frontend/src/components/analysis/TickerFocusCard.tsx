import React from 'react';

interface TickerFocusProps {
    symbol: string;
    name: string;
    timeframe: string;
    recommendation: 'Buy' | 'Strong Buy' | 'Hold' | 'Sell';
    summary: string;
    targetPrice: string;
    confidence: number;
}

export function TickerFocusCard({ symbol, name, timeframe, recommendation, summary, targetPrice, confidence }: TickerFocusProps) {
    const getRecColor = (rec: string) => {
        switch (rec) {
            case 'Strong Buy': return 'bg-green-500/20 text-green-400 border-green-500/20';
            case 'Buy': return 'bg-green-500/20 text-green-400 border-green-500/20';
            case 'Hold': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
            case 'Sell': return 'bg-red-500/20 text-red-400 border-red-500/20';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <div className="flex items-baseline gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white">{symbol}</h3>
                        <span className="text-xs text-gray-500">{timeframe}</span>
                    </div>
                    <p className="text-xs text-gray-500">{name}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded border uppercase font-bold tracking-wider ${getRecColor(recommendation)}`}>
                    {recommendation}
                </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1">
                {summary}
            </p>

            <div className="pt-4 border-t border-white/5 flex items-end justify-between">
                <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Target</p>
                    <p className="text-lg font-bold text-white">${targetPrice}</p>
                </div>
                <div className="text-right w-1/2">
                    <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-gray-500 uppercase tracking-wider">AI Confidence</span>
                        <span className="text-blue-400 font-bold">{confidence}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${confidence}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
