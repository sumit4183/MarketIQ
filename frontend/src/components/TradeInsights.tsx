import React, { useState, useEffect } from 'react';
import { Brain, TrendingUp, TrendingDown, Target, Activity, Upload } from 'lucide-react';
import api from '../lib/api';

interface TradeMetrics {
    win_rate: number;
    profit_factor: number;
    total_trades: number;
    best_trade: number;
    worst_trade: number;
}

export default function TradeInsights() {
    const [metrics, setMetrics] = useState<TradeMetrics | null>(null);
    const [analysis, setAnalysis] = useState<string>('');
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    const fetchInsights = async () => {
        try {
            const data = await api.getTradeInsights();
            setMetrics(data.metrics);
            setAnalysis(data.analysis);
        } catch (error) {
            console.error("Failed to fetch trade insights", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInsights();
    }, []);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        setUploading(true);
        try {
            await api.uploadTrades(e.target.files[0]);
            // Refresh insights after upload
            await fetchInsights();
        } catch (error) {
            console.error("Failed to upload trades", error);
            alert("Failed to upload CSV. Please check the format.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-white/10 p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-400" />
                    AI Trade Coach
                </h2>
                <label className="cursor-pointer bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-xs px-3 py-1.5 rounded-lg border border-purple-500/20 transition-colors" suppressHydrationWarning>
                    {uploading ? 'Uploading...' : 'Upload CSV'}
                    <input
                        type="file"
                        accept=".csv"
                        className="hidden"
                        onChange={handleFileUpload}
                        disabled={uploading}
                        suppressHydrationWarning
                    />
                </label>
            </div>

            {loading ? (
                <div className="flex-1 flex items-center justify-center text-gray-500">
                    Analyzing your trading history...
                </div>
            ) : metrics ? (
                <div className="space-y-6">
                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                                <Target className="w-3 h-3" /> Win Rate
                            </div>
                            <div className={`text-xl font-bold ${metrics.win_rate >= 50 ? 'text-green-400' : 'text-red-400'}`}>
                                {metrics.win_rate}%
                            </div>
                        </div>
                        <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                                <Activity className="w-3 h-3" /> Profit Factor
                            </div>
                            <div className="text-xl font-bold text-blue-400">
                                {metrics.profit_factor}
                            </div>
                        </div>
                    </div>

                    {/* AI Analysis */}
                    <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                        <h3 className="text-sm font-semibold text-purple-300 mb-2 flex items-center gap-2">
                            <SparklesIcon /> Coach's Feedback
                        </h3>
                        <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                            {analysis}
                        </p>
                    </div>

                    {/* Best/Worst */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-gray-500 block">Best Trade</span>
                            <span className="text-green-400 font-mono">+${metrics.best_trade.toFixed(2)}</span>
                        </div>
                        <div className="text-right">
                            <span className="text-gray-500 block">Worst Trade</span>
                            <span className="text-red-400 font-mono">${metrics.worst_trade.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-white/10 rounded-xl hover:border-white/20 transition-colors">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mb-4 text-purple-400">
                        <Upload className="w-6 h-6" />
                    </div>
                    <h3 className="text-white font-medium mb-1">No trades analyzed yet</h3>
                    <p className="text-sm text-gray-500 mb-4 max-w-[200px]">Upload your trading history CSV to get AI-powered insights.</p>
                    <label className="cursor-pointer bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                        Upload CSV
                        <input
                            type="file"
                            accept=".csv"
                            className="hidden"
                            onChange={handleFileUpload}
                            disabled={uploading}
                        />
                    </label>
                </div>
            )}
        </div>
    );
}

function SparklesIcon() {
    return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
    );
}
