'use client';

import React from 'react';
import { Settings, Bell } from 'lucide-react';
import { AlertCard, AlertType } from '@/components/alerts/AlertCard';
import { ActiveMonitorsCard } from '@/components/alerts/ActiveMonitorsCard';

const alerts = [
    {
        type: 'sentiment' as AlertType,
        symbol: 'NVDA',
        title: 'Unusual Sentiment Spike',
        description: 'Social sentiment volume increased by 450% in the last hour following earnings leak rumors.',
        time: '2m ago'
    },
    {
        type: 'technical' as AlertType,
        symbol: 'TSLA',
        title: 'Support Level Breached',
        description: 'Price crossed below key support level of $240.00 with high volume.',
        time: '15m ago'
    },
    {
        type: 'news' as AlertType,
        symbol: 'AAPL',
        title: 'Supply Chain Report',
        description: 'Minor delays reported in iPhone 15 Pro Max shipping estimates.',
        time: '42m ago'
    },
    {
        type: 'risk' as AlertType,
        symbol: 'SPY',
        title: 'Dark Pool Activity',
        description: 'Unusual large block trade detected: 2.5M shares at $425.50.',
        time: '1h ago'
    }
];

export default function AlertsPage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Market Alerts</h1>
                    <p className="text-sm text-gray-500">Real-time anomalies, sentiment spikes, and price triggers</p>
                </div>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                        <Settings className="w-4 h-4" />
                        Configure
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors">
                        <Bell className="w-4 h-4" />
                        Create Alert
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Feed */}
                <div className="lg:col-span-8">
                    <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Live Feed</h2>
                    <div className="space-y-4">
                        {alerts.map((alert, idx) => (
                            <AlertCard key={idx} {...alert} />
                        ))}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4">
                    <ActiveMonitorsCard />
                </div>
            </div>
        </div>
    );
}
