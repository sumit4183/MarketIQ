'use client';

import React from 'react';

import { Search, Bell, User, HelpCircle, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/auth';

export function TopBar() {
    const { user, logout } = useAuth();
    const [isProfileOpen, setIsProfileOpen] = React.useState(false);

    return (
        <div className="h-16 border-b border-white/5 bg-[#0A0A0A] flex items-center justify-between px-8 sticky top-0 z-10">
            {/* Search */}
            <div className="flex-1 max-w-xl">
                <div className="relative group" suppressHydrationWarning>
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-white transition-colors" />
                    <input
                        type="text"
                        placeholder="Search tickers, news, or analysis..."
                        className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/20 focus:bg-[#202020] transition-all"
                        suppressHydrationWarning
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                        <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-medium text-gray-500 bg-[#2A2A2A] rounded border border-white/5">⌘K</kbd>
                    </div>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 ml-4">
                <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                    <HelpCircle className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0A0A0A]"></span>
                </button>
                <div className="w-px h-6 bg-white/10 mx-2"></div>

                <div className="relative">
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="p-1 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                    >
                        <div className="w-8 h-8 bg-[#2A2A2A] rounded-full flex items-center justify-center border border-white/10">
                            <User className="w-4 h-4" />
                        </div>
                    </button>

                    {isProfileOpen && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-[#111111] border border-white/10 rounded-xl shadow-xl py-1 z-50">
                            <div className="px-4 py-3 border-b border-white/5">
                                <p className="text-sm font-medium text-white">John Doe</p>
                                <p className="text-xs text-gray-500 truncate">john@example.com</p>
                            </div>
                            <button
                                onClick={() => logout()}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-white/5 transition-colors text-left"
                            >
                                <LogOut className="w-4 h-4" />
                                Log out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
