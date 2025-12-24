import React from 'react';

const contextTags = ['AAPL', 'TSLA', 'CPI Data', 'Q3 Earnings'];

export default function ActiveContext() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Active Context</h3>
            <div className="flex flex-wrap gap-2 mb-4">
                {contextTags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-[#1A1A1A] border border-white/10 rounded text-xs font-medium text-gray-300">
                        {tag}
                    </span>
                ))}
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
                The analyst is currently referencing live market data, latest SEC filings, and global news feeds from the last 24 hours.
            </p>
        </div>
    );
}
