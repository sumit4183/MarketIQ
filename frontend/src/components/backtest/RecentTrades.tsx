import React from 'react';

const trades = [
    { type: 'BUY', date: '2024-12-15', details: '10 @ $182.5', pnl: null },
    { type: 'SELL', date: '2024-12-20', details: '10 @ $185.2', pnl: '+$27', isWin: true },
    { type: 'BUY', date: '2024-12-22', details: '15 @ $183.8', pnl: null },
    { type: 'SELL', date: '2024-12-28', details: '15 @ $186.1', pnl: '+$34.5', isWin: true },
];

export function RecentTrades() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Recent Trades</h2>
            <div className="space-y-4">
                {trades.map((trade, idx) => (
                    <div key={idx} className="bg-[#1A1A1A] border border-white/5 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded ${trade.type === 'BUY' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                                }`}>
                                {trade.type}
                            </span>
                            <span className="text-sm text-gray-400">{trade.date}</span>
                            <span className="text-sm font-medium text-white">{trade.details}</span>
                        </div>
                        {trade.pnl && (
                            <span className={`text-sm font-bold ${trade.isWin ? 'text-green-500' : 'text-red-500'}`}>
                                {trade.pnl}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
