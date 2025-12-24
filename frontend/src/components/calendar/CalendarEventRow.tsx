import React from 'react';
import { Globe } from 'lucide-react';

interface CalendarEventProps {
    time: string;
    country: string;
    event: string;
    impact: 'High' | 'Medium' | 'Low';
    actual?: string;
    forecast?: string;
    previous?: string;
    isSpeech?: boolean;
}

export default function CalendarEventRow({ time, country, event, impact, actual, forecast, previous, isSpeech }: CalendarEventProps) {
    const getImpactColor = (imp: string) => {
        switch (imp) {
            case 'High': return 'bg-red-500/20 text-red-400 border-red-500/20';
            case 'Medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
            case 'Low': return 'bg-blue-500/20 text-blue-400 border-blue-500/20';
            default: return 'bg-gray-500/20 text-gray-400 border-gray-500/20';
        }
    };

    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-6">
                {/* Time & Country */}
                <div className="flex flex-col items-center min-w-[60px] border-r border-white/5 pr-6">
                    <span className="text-white font-bold text-sm">{time}</span>
                    <span className="text-xs text-gray-500 font-medium">{country}</span>
                </div>

                {/* Event Details */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                            <h3 className="text-white font-medium text-sm">{event}</h3>
                            {isSpeech && (
                                <span className="text-blue-400">
                                    <Globe className="w-3 h-3" />
                                </span>
                            )}
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded border uppercase font-bold tracking-wider ${getImpactColor(impact)}`}>
                            {impact}
                        </span>
                    </div>

                    {!isSpeech && (
                        <div className="flex gap-6 text-xs">
                            <div className="flex gap-1">
                                <span className="text-gray-500">Actual:</span>
                                <span className="text-white font-bold">{actual || '--'}</span>
                            </div>
                            <div className="flex gap-1">
                                <span className="text-gray-500">Forecast:</span>
                                <span className="text-gray-400">{forecast || '--'}</span>
                            </div>
                            <div className="flex gap-1">
                                <span className="text-gray-500">Prev:</span>
                                <span className="text-gray-400">{previous || '--'}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
