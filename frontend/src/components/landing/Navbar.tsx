'use client';

import Link from 'next/link';
import { Activity } from 'lucide-react';

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                        <span className="text-black font-bold text-lg">M</span>
                    </div>
                    <span className="text-xl font-bold text-white">MarketIQ</span>
                </Link>

                {/* Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</Link>
                    <Link href="#solutions" className="text-sm text-gray-400 hover:text-white transition-colors">Solutions</Link>
                    <Link href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                        Log in
                    </Link>
                    <Link
                        href="/register"
                        className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    );
}
