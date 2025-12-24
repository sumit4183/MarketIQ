import React from 'react';

export function ProcessingStatus() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h3 className="text-sm font-bold text-white mb-4">Processing Status</h3>
            <div className="bg-[#1A1A1A] border border-white/5 rounded-lg p-4 flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium text-green-500">trades_oct_2023.csv</span>
                </div>
                <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded">Parsed</span>
            </div>
            <p className="text-xs text-gray-500">
                142 trades analyzed from last import
            </p>
        </div>
    );
}
