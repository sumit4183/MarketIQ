'use client';

import Link from 'next/link';
import { Twitter, Github, Linkedin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-[#050505] border-t border-white/5 py-12">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                            <span className="text-black font-bold text-xs">M</span>
                        </div>
                        <span className="text-lg font-bold text-white">MarketIQ</span>
                    </div>

                    <div className="flex items-center gap-8 text-sm text-gray-400">
                        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Contact</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="#" className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                            <Twitter className="w-4 h-4" />
                        </Link>
                        <Link href="#" className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                            <Github className="w-4 h-4" />
                        </Link>
                        <Link href="#" className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                            <Linkedin className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
                <div className="mt-8 text-center text-xs text-gray-600">
                    © 2025 MarketIQ Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
