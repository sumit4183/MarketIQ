import React from 'react';

const sectors = [
    { name: 'Technology', value: 72, color: 'bg-green-500' },
    { name: 'Healthcare', value: 65, color: 'bg-green-500' },
    { name: 'Finance', value: 58, color: 'bg-green-400' },
    { name: 'Energy', value: 45, color: 'bg-yellow-500' },
    { name: 'Consumer', value: 52, color: 'bg-green-200' },
    { name: 'Industrials', value: 38, color: 'bg-orange-500' },
    { name: 'Materials', value: 32, color: 'bg-red-400' },
    { name: 'Real Estate', value: 28, color: 'bg-red-500' },
];

export function SectorHeatmap() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Sector Sentiment Heatmap</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sectors.map((sector) => (
                    <div key={sector.name} className="bg-[#1A1A1A] rounded-lg p-4 border border-white/5">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-medium text-white">{sector.name}</span>
                            <span className="text-xs text-gray-500">{sector.value}%</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${sector.color}`}
                                style={{ width: `${sector.value}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
