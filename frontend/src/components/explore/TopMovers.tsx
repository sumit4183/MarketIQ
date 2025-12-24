import React, { useState, useEffect } from 'react';
import api from '@/lib/api';

interface Mover {
    symbol: string;
    price: string;
    change: string;
}

interface MoversData {
    gainers: Mover[];
    losers: Mover[];
}

export function TopMovers() {
    const [activeTab, setActiveTab] = useState<'gainers' | 'losers'>('gainers');
    const [data, setData] = useState<MoversData>({ gainers: [], losers: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovers = async () => {
            try {
                const result = await api.getTopMovers();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch top movers", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMovers();
    }, []);

    const currentList = activeTab === 'gainers' ? data.gainers : data.losers;

    if (loading) {
        return (
            <div className="bg-[#111111] border border-white/5 rounded-xl p-6 animate-pulse">
                <div className="h-6 w-32 bg-white/10 rounded mb-6"></div>
                <div className="h-8 bg-white/10 rounded mb-6"></div>
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-10 bg-white/5 rounded"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Top Movers</h3>

            {/* Tabs */}
            <div className="flex bg-[#1A1A1A] rounded-lg p-1 mb-6">
                <button
                    onClick={() => setActiveTab('gainers')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'gainers'
                        ? 'bg-[#2A2A2A] text-white shadow-sm'
                        : 'text-gray-500 hover:text-gray-300'
                        }`}
                >
                    Gainers
                </button>
                <button
                    onClick={() => setActiveTab('losers')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'losers'
                        ? 'bg-[#2A2A2A] text-white shadow-sm'
                        : 'text-gray-500 hover:text-gray-300'
                        }`}
                >
                    Losers
                </button>
            </div>

            {/* List */}
            <div className="space-y-4">
                {currentList.length === 0 ? (
                    <div className="text-center text-gray-500 text-sm py-4">No data available</div>
                ) : (
                    currentList.map((item) => (
                        <div key={item.symbol} className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors">
                            <span className="font-medium text-white text-sm">{item.symbol}</span>
                            <div className="text-right">
                                <span className="text-gray-400 text-sm mr-3">{item.price}</span>
                                <span className={`text-sm font-medium ${activeTab === 'gainers' ? 'text-green-500' : 'text-red-500'}`}>
                                    {item.change}
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
