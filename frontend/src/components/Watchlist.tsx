import React, { useState, useEffect } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import api from '../lib/api';

interface WatchlistItem {
    symbol: string;
    added_at: string;
}

export default function Watchlist() {
    const [items, setItems] = useState<WatchlistItem[]>([]);
    const [newSymbol, setNewSymbol] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchWatchlist();
    }, []);

    const fetchWatchlist = async () => {
        try {
            const data = await api.getWatchlist();
            setItems(data);
        } catch (err) {
            console.error("Failed to fetch watchlist", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newSymbol) return;

        try {
            const item = await api.addToWatchlist(newSymbol);
            setItems([item, ...items]);
            setNewSymbol('');
            setError('');
        } catch (err: any) {
            setError(err.response?.data?.detail || "Failed to add symbol");
        }
    };

    const handleRemove = async (symbol: string) => {
        try {
            await api.removeFromWatchlist(symbol);
            setItems(items.filter(i => i.symbol !== symbol));
        } catch (err) {
            console.error("Failed to remove symbol", err);
        }
    };

    // Mock price data generator
    const getMockPrice = (symbol: string) => {
        // Realistic base prices for common stocks
        const basePrices: Record<string, number> = {
            'AAPL': 220.00, 'MSFT': 415.00, 'GOOGL': 175.00, 'AMZN': 180.00,
            'NVDA': 120.00, 'TSLA': 250.00, 'META': 500.00, 'NFLX': 650.00,
            'AMD': 160.00, 'INTC': 30.00, 'CMG': 60.00, 'GME': 25.00
        };

        let price = basePrices[symbol] || 100.00; // Default to 100 if unknown

        // Add some random variation based on symbol hash so it's consistent but "random"
        const hash = symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const variation = (hash % 20) - 10; // +/- 10
        price += variation;

        const change = (hash % 50) / 10 - 2.5; // +/- 2.5%

        return { price: price.toFixed(2), change: change.toFixed(2), isPositive: change >= 0 };
    };

    return (
        <div className="h-full flex flex-col">
            {/* Add Form - Hidden in premium view or moved to header? Keeping it simple for now */}
            <form onSubmit={handleAdd} className="flex gap-2 mb-4 relative" suppressHydrationWarning>
                <input
                    type="text"
                    value={newSymbol}
                    onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
                    placeholder="Add Symbol..."
                    className="flex-1 bg-[#1A1A1A] border border-white/5 rounded-lg pl-3 pr-10 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/20 transition-all"
                    suppressHydrationWarning
                />
                <button
                    type="submit"
                    disabled={!newSymbol}
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                </button>
            </form>

            {error && <p className="text-red-400 text-xs mb-2">{error}</p>}

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                {loading ? (
                    <div className="text-center text-gray-600 py-4 text-sm">Loading...</div>
                ) : items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-12 h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-3 text-gray-600">
                            <Plus className="w-5 h-5" />
                        </div>
                        <p className="text-sm text-gray-400 font-medium">Your watchlist is empty</p>
                        <p className="text-xs text-gray-600 mt-1">Add symbols to track their performance</p>
                    </div>
                ) : (
                    items.map((item) => {
                        const { price, change, isPositive } = getMockPrice(item.symbol);
                        return (
                            <div key={item.symbol} className="flex items-center justify-between p-2 rounded hover:bg-white/5 transition-colors group">
                                <div className="flex items-center gap-3">
                                    {/* Mini Sparkline Placeholder */}
                                    <div className={`w-1 h-8 rounded-full ${isPositive ? 'bg-green-500/20' : 'bg-red-500/20'}`}></div>
                                    <div>
                                        <h3 className="font-bold text-white text-sm">{item.symbol}</h3>
                                        <p className="text-[10px] text-gray-500">Stock</p>
                                    </div>
                                </div>

                                {/* Sparkline Graphic (SVG) */}
                                <div className="flex-1 mx-4 h-8 flex items-center justify-center">
                                    <svg width="60" height="20" viewBox="0 0 60 20" className="opacity-50">
                                        <path
                                            d={`M0,10 Q15,${isPositive ? 5 : 15} 30,10 T60,${isPositive ? 5 : 15}`}
                                            fill="none"
                                            stroke={isPositive ? '#22c55e' : '#ef4444'}
                                            strokeWidth="1.5"
                                        />
                                    </svg>
                                </div>

                                <div className="text-right min-w-[80px]">
                                    <p className="text-white font-medium text-sm">${price}</p>
                                    <p className={`text-[10px] flex items-center justify-end gap-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                        {isPositive ? '+' : ''}{change}%
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleRemove(item.symbol)}
                                    className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-400 transition-all ml-2"
                                >
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
