'use client';

import React from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    LineChart,
    BarChart2,
    Calendar,
    FileText,
    PieChart,
    Bell,
    Bot,
    Upload,
    Zap,
    Settings,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

const menuItems = [
    {
        category: 'PLATFORM',
        items: [
            { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
            { name: 'Explore Feed', icon: LineChart, href: '/dashboard/explore' },
            { name: 'Watchlist', icon: BarChart2, href: '/dashboard/watchlist' },
            { name: 'Economic Calendar', icon: Calendar, href: '/dashboard/calendar' },
        ]
    },
    {
        category: 'INTELLIGENCE',
        items: [
            { name: 'Expert Analysis', icon: FileText, href: '/dashboard/analysis' },
            { name: 'Sentiment & Data', icon: PieChart, href: '/dashboard/sentiment' },
            { name: 'Alerts & Anomalies', icon: Bell, href: '/dashboard/alerts' },
            { name: 'AI Analyst', icon: Bot, href: '/dashboard/ai' },
        ]
    },
    {
        category: 'PORTFOLIO',
        items: [
            { name: 'Trade Upload', icon: Upload, href: '/dashboard/upload' },
            { name: 'Strategy Backtest', icon: Zap, href: '/dashboard/backtest' },
        ]
    }
];

export function Sidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = React.useState(false);

    return (
        <div className={`${isCollapsed ? 'w-20' : 'w-64'} bg-[#0A0A0A] border-r border-white/5 flex flex-col h-screen sticky top-0 transition-all duration-300`}>
            {/* Logo & Toggle */}
            <div className={`p-6 flex items-center justify-between ${isCollapsed ? 'flex-col gap-4' : ''}`}>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-black font-bold text-xl shrink-0">M</div>
                    {!isCollapsed && <span className="text-white font-bold text-lg tracking-tight whitespace-nowrap">MarketIQ</span>}
                </div>
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="text-gray-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
                >
                    {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 space-y-8">
                {menuItems.map((section) => (
                    <div key={section.category}>
                        {!isCollapsed && <h3 className="text-xs font-semibold text-gray-500 mb-4 px-2 whitespace-nowrap">{section.category}</h3>}
                        <div className="space-y-1">
                            {section.items.map((item) => {
                                const isActive = pathname === item.href;
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                            ? 'bg-white/10 text-white'
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                            } ${isCollapsed ? 'justify-center' : ''}`}
                                        title={isCollapsed ? item.name : ''}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />
                                        {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Settings */}
            <div className="p-4 border-t border-white/5">
                <Link
                    href="/dashboard/settings"
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === '/dashboard/settings'
                        ? 'bg-white/10 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                        } ${isCollapsed ? 'justify-center' : ''}`}
                    title={isCollapsed ? 'Settings' : ''}
                >
                    <Settings className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span className="whitespace-nowrap">Settings</span>}
                </Link>
            </div>
        </div>
    );
}
