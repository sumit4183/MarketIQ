import React, { useState, useRef, useEffect } from 'react';
import { Filter, Check, ChevronDown } from 'lucide-react';

interface FilterMenuProps {
    onFilterChange: (filters: { sentiment?: string; source?: string }) => void;
}

export const FilterMenu: React.FC<FilterMenuProps> = ({ onFilterChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [sentiment, setSentiment] = useState<string | undefined>(undefined);
    const [selectedSources, setSelectedSources] = useState<string[]>([]);
    const menuRef = useRef<HTMLDivElement>(null);

    const sentiments = ['Positive', 'Negative', 'Neutral'];
    const sources = [
        "Yahoo Finance",
        "CNBC Finance",
        "MarketWatch",
        "Investing.com",
        "NYT Business",
        "Seeking Alpha",
        "Financial Times",
        "The Economist",
        "Business Insider"
    ];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleApply = () => {
        onFilterChange({
            sentiment,
            source: selectedSources.length > 0 ? selectedSources.join(',') : undefined
        });
        setIsOpen(false);
    };

    const handleReset = () => {
        setSentiment(undefined);
        setSelectedSources([]);
        onFilterChange({ sentiment: undefined, source: undefined });
        setIsOpen(false);
    };

    const toggleSource = (s: string) => {
        if (selectedSources.includes(s)) {
            setSelectedSources(selectedSources.filter(item => item !== s));
        } else {
            setSelectedSources([...selectedSources, s]);
        }
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${isOpen || sentiment || selectedSources.length > 0
                    ? 'bg-white text-black border-white'
                    : 'bg-[#111111] border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
            >
                <Filter className="w-4 h-4" />
                Filter
                {(sentiment || selectedSources.length > 0) && (
                    <span className="ml-1 flex h-2 w-2 rounded-full bg-blue-500" />
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#1A1A1A] border border-white/10 rounded-xl shadow-xl z-50 p-4">
                    <div className="space-y-6">
                        {/* Sentiment */}
                        <div>
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                                Sentiment
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {sentiments.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setSentiment(sentiment === s ? undefined : s)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${sentiment === s
                                            ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                                            : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Source */}
                        <div>
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                                Sources
                            </label>
                            <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                                {sources.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => toggleSource(s)}
                                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${selectedSources.includes(s)
                                            ? 'bg-blue-500/10 text-blue-400'
                                            : 'text-gray-300 hover:bg-white/5'
                                            }`}
                                    >
                                        {s}
                                        {selectedSources.includes(s) && <Check className="w-4 h-4" />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-4 flex gap-2 border-t border-white/10">
                            <button
                                onClick={handleReset}
                                className="flex-1 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors"
                            >
                                Reset
                            </button>
                            <button
                                onClick={handleApply}
                                className="flex-1 px-3 py-2 bg-white text-black rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors"
                            >
                                Apply ({selectedSources.length})
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
