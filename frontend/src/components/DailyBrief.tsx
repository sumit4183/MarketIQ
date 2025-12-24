import React, { useState, useEffect } from 'react';
import { Coffee, Sparkles } from 'lucide-react';
import api from '../lib/api';

export default function DailyBrief() {
    const [brief, setBrief] = useState<string>('');
    const [timestamp, setTimestamp] = useState<string>('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBrief = async () => {
            try {
                const data = await api.getDailyBrief();
                setBrief(data.summary);
                setTimestamp(data.timestamp);
            } catch (error) {
                console.error("Failed to fetch daily brief", error);
                setBrief("Unable to generate briefing at this time.");
            } finally {
                setLoading(false);
            }
        };

        fetchBrief();
    }, []);

    return (
        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 backdrop-blur-xl rounded-xl border border-white/10 p-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-orange-500/20 rounded-lg">
                        <Coffee className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            Morning Briefing
                            <Sparkles className="w-4 h-4 text-yellow-400" />
                        </h2>
                        <p className="text-xs text-gray-400">
                            {timestamp ? new Date(timestamp).toLocaleString() : 'Loading...'}
                        </p>
                    </div>
                </div>

                <div className="prose prose-invert max-w-none">
                    {loading ? (
                        <div className="space-y-2 animate-pulse">
                            <div className="h-4 bg-white/10 rounded w-3/4"></div>
                            <div className="h-4 bg-white/10 rounded w-full"></div>
                            <div className="h-4 bg-white/10 rounded w-5/6"></div>
                        </div>
                    ) : (
                        <p className="text-gray-200 leading-relaxed whitespace-pre-line">
                            {brief}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
