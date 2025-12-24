'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Filter, Calendar as CalendarIcon, ChevronDown, Activity, TrendingUp, Briefcase, Globe, DollarSign } from 'lucide-react';
import CalendarEventRow from '@/components/calendar/CalendarEventRow';
import api from '@/lib/api';

interface EconomicEvent {
    id: string;
    date: string;
    event: string;
    country: string;
    impact: 'High' | 'Medium' | 'Low';
    actual?: string;
    forecast?: string;
    previous?: string;
}

interface GroupedEvents {
    date: string;
    items: EconomicEvent[];
}

type ImpactFilter = 'ALL' | 'High' | 'Medium' | 'Low';
type CategoryFilter = 'ALL' | 'Inflation' | 'Employment' | 'GDP' | 'Central Bank' | 'Consumption' | 'Production' | 'Confidence' | 'Trade';

export default function CalendarPage() {
    const [events, setEvents] = useState<GroupedEvents[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [dateRangeLabel, setDateRangeLabel] = useState('');

    // Dual Filters
    const [impactFilter, setImpactFilter] = useState<ImpactFilter>('ALL');
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('ALL');

    const [isImpactDropdownOpen, setIsImpactDropdownOpen] = useState(false);
    const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

    const impactRef = useRef<HTMLDivElement>(null);
    const categoryRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (impactRef.current && !impactRef.current.contains(event.target as Node)) {
                setIsImpactDropdownOpen(false);
            }
            if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
                setIsCategoryDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const fetchEvents = async (date: Date) => {
        setLoading(true);
        try {
            const dateStr = date.toISOString().split('T')[0];
            const data = await api.getEconomicEvents(dateStr);

            // Group events by date
            const grouped: { [key: string]: EconomicEvent[] } = {};

            data.forEach((evt: EconomicEvent) => {
                const dateObj = new Date(evt.date);
                const dateKey = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).toUpperCase();

                if (!grouped[dateKey]) {
                    grouped[dateKey] = [];
                }
                grouped[dateKey].push(evt);
            });

            const groupedArray = Object.keys(grouped).map(date => ({
                date,
                items: grouped[date]
            }));

            setEvents(groupedArray);

            const end = new Date(date);
            end.setDate(date.getDate() + 7);
            setDateRangeLabel(`${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`);

        } catch (error) {
            console.error("Failed to fetch calendar events", error);
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents(currentDate);
    }, [currentDate]);

    const handlePrevWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() - 7);
        setCurrentDate(newDate);
    };

    const handleNextWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() + 7);
        setCurrentDate(newDate);
    };

    // Helper to determine category from event name (matching backend logic)
    const getEventCategory = (eventName: string): CategoryFilter | 'Other' => {
        const lower = eventName.toLowerCase();
        if (lower.includes('cpi') || lower.includes('inflation') || lower.includes('ppi')) return 'Inflation';
        if (lower.includes('unemployment') || lower.includes('payroll') || lower.includes('job')) return 'Employment';
        if (lower.includes('gdp')) return 'GDP';
        if ((lower.includes('rate') && (lower.includes('fed') || lower.includes('bank') || lower.includes('interest')))) return 'Central Bank';
        if (lower.includes('retail') || lower.includes('spending')) return 'Consumption';
        if (lower.includes('manufacturing') || lower.includes('industrial') || lower.includes('pmi')) return 'Production';
        if (lower.includes('confidence') || lower.includes('sentiment')) return 'Confidence';
        if (lower.includes('trade') || lower.includes('export') || lower.includes('import')) return 'Trade';
        return 'Other';
    };

    // Filter events
    const displayedEvents = events.map(group => ({
        ...group,
        items: group.items.filter(item => {
            // Impact Filter
            if (impactFilter !== 'ALL' && item.impact !== impactFilter) return false;

            // Category Filter
            if (categoryFilter !== 'ALL') {
                const cat = getEventCategory(item.event);
                if (cat !== categoryFilter) return false;
            }

            return true;
        })
    })).filter(group => group.items.length > 0);

    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Economic Calendar</h1>
                    <p className="text-sm text-gray-500">Key global events and their market impact</p>
                </div>

                <div className="flex flex-wrap gap-3">
                    {/* Date Navigation */}
                    <div className="flex items-center gap-2 bg-[#111111] border border-white/10 rounded-lg p-1">
                        <button
                            onClick={handlePrevWeek}
                            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-2 px-2 text-sm font-medium text-white min-w-[140px] justify-center">
                            <CalendarIcon className="w-4 h-4 text-gray-400" />
                            {dateRangeLabel || 'Loading...'}
                        </div>
                        <button
                            onClick={handleNextWeek}
                            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded transition-colors"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Impact Filter */}
                    <div className="relative" ref={impactRef}>
                        <button
                            onClick={() => setIsImpactDropdownOpen(!isImpactDropdownOpen)}
                            className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${impactFilter !== 'ALL'
                                    ? 'bg-blue-600 border-blue-600 text-white hover:bg-blue-500'
                                    : 'bg-[#111111] border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <Activity className="w-4 h-4" />
                            {impactFilter === 'ALL' ? 'Impact' : impactFilter}
                            <ChevronDown className="w-4 h-4 ml-1 opacity-50" />
                        </button>

                        {isImpactDropdownOpen && (
                            <div className="absolute right-0 top-full mt-2 w-40 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-xl z-50 overflow-hidden">
                                <div className="p-1">
                                    {['ALL', 'High', 'Medium', 'Low'].map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => { setImpactFilter(opt as ImpactFilter); setIsImpactDropdownOpen(false); }}
                                            className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${impactFilter === opt ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                        >
                                            {opt === 'ALL' ? 'All Impacts' : opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Category Filter */}
                    <div className="relative" ref={categoryRef}>
                        <button
                            onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                            className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${categoryFilter !== 'ALL'
                                    ? 'bg-purple-600 border-purple-600 text-white hover:bg-purple-500'
                                    : 'bg-[#111111] border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <Filter className="w-4 h-4" />
                            {categoryFilter === 'ALL' ? 'Category' : categoryFilter}
                            <ChevronDown className="w-4 h-4 ml-1 opacity-50" />
                        </button>

                        {isCategoryDropdownOpen && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-xl z-50 overflow-hidden">
                                <div className="p-1 max-h-60 overflow-y-auto">
                                    <button
                                        onClick={() => { setCategoryFilter('ALL'); setIsCategoryDropdownOpen(false); }}
                                        className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${categoryFilter === 'ALL' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                    >
                                        All Categories
                                    </button>
                                    {[
                                        { id: 'Inflation', icon: TrendingUp },
                                        { id: 'Employment', icon: Briefcase },
                                        { id: 'GDP', icon: Globe },
                                        { id: 'Central Bank', icon: DollarSign },
                                        { id: 'Consumption', icon: Activity },
                                        { id: 'Production', icon: Activity },
                                        { id: 'Trade', icon: Globe },
                                    ].map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => { setCategoryFilter(cat.id as CategoryFilter); setIsCategoryDropdownOpen(false); }}
                                            className={`w-full flex items-center gap-2 text-left px-3 py-2 text-sm rounded-md transition-colors ${categoryFilter === cat.id ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                        >
                                            <cat.icon className="w-3 h-3 opacity-70" />
                                            {cat.id}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                {loading ? (
                    <div className="text-center text-gray-500 py-12">Loading economic events...</div>
                ) : displayedEvents.length === 0 ? (
                    <div className="text-center text-gray-500 py-12">No events found matching your filter.</div>
                ) : (
                    displayedEvents.map((group, idx) => (
                        <div key={idx}>
                            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 pl-1">
                                {group.date}
                            </h2>
                            <div className="space-y-3">
                                {group.items.map((item, i) => (
                                    <CalendarEventRow
                                        key={i}
                                        time={new Date(item.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                                        country={item.country}
                                        event={item.event}
                                        impact={item.impact}
                                        actual={item.actual || '--'}
                                        forecast={item.forecast || '--'}
                                        previous={item.previous || '--'}
                                    />
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
