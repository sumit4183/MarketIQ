import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

import api from '@/lib/api';

interface TrendingTickerData {
    symbol: string;
    name: string;
    price: string;
    change: string;
    isPositive: boolean;
    vol: string;
}

export function TrendingTickers() {
    const [data, setData] = React.useState<TrendingTickerData[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await api.getTrendingTickers();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch trending tickers", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const getVolColor = (vol: string) => {
        if (vol === 'Extreme Vol') return 'bg-red-500/20 text-red-400 border-red-500/20';
        if (vol === 'Very High Vol') return 'bg-orange-500/20 text-orange-400 border-orange-500/20';
        if (vol === 'High Vol') return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
        return 'bg-gray-500/20 text-gray-400 border-gray-500/20';
    };

    if (loading) return <div className="bg-[#111111] border border-white/5 rounded-xl p-6 h-[400px] animate-pulse"></div>;

    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Trending Tickers</h3>
            <div className="space-y-6">
                {data.map((item) => (
                    <div key={item.symbol} className="flex items-center justify-between group cursor-pointer">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-white">{item.symbol}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getVolColor(item.vol)}`}>
                                    {item.vol}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">{item.name}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-white font-medium">{item.price}</p>
                            <p className={`text-xs font-medium flex items-center justify-end gap-1 ${item.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                {item.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {item.change}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
