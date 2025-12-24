import React from 'react';

const queries = [
    "Why is AAPL down today?",
    "Summarize Fed minutes",
    "NVDA earnings preview",
    "Crypto correlation w/ SPY"
];

export function SuggestedQueries() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Suggested Queries</h3>
            <div className="space-y-3">
                {queries.map((query, idx) => (
                    <button
                        key={idx}
                        className="w-full text-left px-4 py-3 bg-[#1A1A1A] border border-white/5 rounded-lg text-sm text-gray-300 hover:text-white hover:border-white/20 transition-all"
                    >
                        {query}
                    </button>
                ))}
            </div>
        </div>
    );
}
