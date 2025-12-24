import React, { useState, useEffect } from 'react';
import { X, Settings } from 'lucide-react';

interface CustomizeFeedModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (settings: { watchlistOnly: boolean }) => void;
    initialSettings: { watchlistOnly: boolean };
}

export const CustomizeFeedModal: React.FC<CustomizeFeedModalProps> = ({ isOpen, onClose, onSave, initialSettings }) => {
    const [watchlistOnly, setWatchlistOnly] = useState(initialSettings.watchlistOnly);

    useEffect(() => {
        if (isOpen) {
            setWatchlistOnly(initialSettings.watchlistOnly);
        }
    }, [isOpen, initialSettings]);

    if (!isOpen) return null;

    const handleSave = () => {
        onSave({ watchlistOnly });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl w-full max-w-md p-6 shadow-2xl transform transition-all">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/5 rounded-lg">
                            <Settings className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-xl font-bold text-white">Customize Feed</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                        <div>
                            <h3 className="font-medium text-white">Watchlist Only</h3>
                            <p className="text-sm text-gray-400 mt-1">
                                Only show news related to stocks in your watchlist
                            </p>
                        </div>
                        <button
                            onClick={() => setWatchlistOnly(!watchlistOnly)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${watchlistOnly ? 'bg-blue-600' : 'bg-gray-700'
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${watchlistOnly ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                            />
                        </button>
                    </div>
                </div>

                <div className="mt-8 flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-3 bg-white/5 text-white rounded-xl font-medium hover:bg-white/10 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex-1 px-4 py-3 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-colors"
                    >
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
    );
};
