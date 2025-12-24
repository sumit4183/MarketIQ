import React, { useState, useEffect } from 'react';
import { Calendar, Clock } from 'lucide-react';
import api from '../lib/api';

interface EconomicEvent {
    id: string;
    date: string;
    event: string;
    country: string;
    impact: 'High' | 'Medium' | 'Low';
    forecast: string;
    previous: string;
}

export default function EconomicCalendar() {
    const [events, setEvents] = useState<EconomicEvent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await api.getEconomicEvents();
                setEvents(data);
            } catch (error) {
                console.error("Failed to fetch economic events", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const getImpactColor = (impact: string) => {
        switch (impact) {
            case 'High': return 'bg-red-500/20 text-red-400 border-red-500/20';
            case 'Medium': return 'bg-orange-500/20 text-orange-400 border-orange-500/20';
            case 'Low': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-3">
                {loading ? (
                    <div className="text-center text-gray-500 py-4">Loading events...</div>
                ) : (
                    events.map((evt) => (
                        <div key={evt.id} className="bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-colors border border-white/5">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                    <Clock className="w-3 h-3" />
                                    {new Date(evt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    <span className="text-gray-600">|</span>
                                    <span>{new Date(evt.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                                </div>
                                <span className={`text-xs px-2 py-0.5 rounded border ${getImpactColor(evt.impact)}`}>
                                    {evt.impact}
                                </span>
                            </div>

                            <h3 className="text-white font-medium mb-2">{evt.event}</h3>

                            <div className="flex justify-between text-xs text-gray-500">
                                <div>
                                    <span className="block text-gray-600">Forecast</span>
                                    <span className="text-gray-300">{evt.forecast || '--'}</span>
                                </div>
                                <div>
                                    <span className="block text-gray-600">Previous</span>
                                    <span className="text-gray-300">{evt.previous || '--'}</span>
                                </div>
                                <div className="text-right">
                                    <span className="block text-gray-600">Country</span>
                                    <span className="text-gray-300">{evt.country}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
