'use client';

import React from 'react';
import { Download, Settings2, Plus } from 'lucide-react';
import { WatchlistTable } from '@/components/watchlist/WatchlistTable';

export default function WatchlistPage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">My Watchlist</h1>
                    <p className="text-sm text-gray-500">Track your favorite assets and their performance</p>
                </div>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                        <Download className="w-4 h-4" />
                        Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                        <Settings2 className="w-4 h-4" />
                        Columns
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors">
                        <Plus className="w-4 h-4" />
                        Add Symbol
                    </button>
                </div>
            </div>

            <WatchlistTable />
        </div>
    );
}
