'use client';

import React, { useState } from 'react';

export function NotificationPrefs() {
    const [toggles, setToggles] = useState({
        priceAlerts: true,
        sentimentAlerts: true,
        economicCalendar: false,
        dailyDigest: false
    });

    const handleToggle = (key: keyof typeof toggles) => {
        setToggles(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-white mb-1">Notification Preferences</h2>
                <p className="text-sm text-gray-500">Choose what updates you want to receive</p>
            </div>

            <div className="space-y-6">
                {/* Price Alerts */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-white">Price Alerts</h3>
                        <p className="text-xs text-gray-500">Get notified when prices hit your targets</p>
                    </div>
                    <button
                        onClick={() => handleToggle('priceAlerts')}
                        className={`w-12 h-6 rounded-full relative transition-colors ${toggles.priceAlerts ? 'bg-white' : 'bg-[#2A2A2A]'}`}
                    >
                        <div className={`w-4 h-4 rounded-full absolute top-1 transition-all ${toggles.priceAlerts ? 'bg-black left-7' : 'bg-gray-500 left-1'}`}></div>
                    </button>
                </div>

                {/* Sentiment Alerts */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-white">Sentiment Alerts</h3>
                        <p className="text-xs text-gray-500">Receive alerts for unusual sentiment changes</p>
                    </div>
                    <button
                        onClick={() => handleToggle('sentimentAlerts')}
                        className={`w-12 h-6 rounded-full relative transition-colors ${toggles.sentimentAlerts ? 'bg-white' : 'bg-[#2A2A2A]'}`}
                    >
                        <div className={`w-4 h-4 rounded-full absolute top-1 transition-all ${toggles.sentimentAlerts ? 'bg-black left-7' : 'bg-gray-500 left-1'}`}></div>
                    </button>
                </div>

                {/* Economic Calendar */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-white">Economic Calendar</h3>
                        <p className="text-xs text-gray-500">Get reminders for important economic events</p>
                    </div>
                    <button
                        onClick={() => handleToggle('economicCalendar')}
                        className={`w-12 h-6 rounded-full relative transition-colors ${toggles.economicCalendar ? 'bg-white' : 'bg-[#2A2A2A]'}`}
                    >
                        <div className={`w-4 h-4 rounded-full absolute top-1 transition-all ${toggles.economicCalendar ? 'bg-black left-7' : 'bg-gray-500 left-1'}`}></div>
                    </button>
                </div>

                {/* Daily Digest */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-white">Daily Digest</h3>
                        <p className="text-xs text-gray-500">Receive a daily summary of market activity</p>
                    </div>
                    <button
                        onClick={() => handleToggle('dailyDigest')}
                        className={`w-12 h-6 rounded-full relative transition-colors ${toggles.dailyDigest ? 'bg-white' : 'bg-[#2A2A2A]'}`}
                    >
                        <div className={`w-4 h-4 rounded-full absolute top-1 transition-all ${toggles.dailyDigest ? 'bg-black left-7' : 'bg-gray-500 left-1'}`}></div>
                    </button>
                </div>
            </div>
        </div>
    );
}
