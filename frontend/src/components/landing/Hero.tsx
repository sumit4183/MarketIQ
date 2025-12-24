'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Radial Gradient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs font-medium text-gray-300">Now with Real-time AI Analysis</span>
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
                    The Intelligence Engine <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">for Modern Traders</span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                    MarketIQ brings institutional-grade data, AI-driven insights, and advanced sentiment analysis to your fingertips. Stop guessing, start knowing.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <Link
                        href="/register"
                        className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center gap-2"
                    >
                        Start Trading Now
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button className="px-8 py-4 bg-[#111111] border border-white/10 text-white font-medium rounded-xl hover:bg-white/5 transition-colors">
                        View Live Demo
                    </button>
                </div>

                {/* Dashboard Preview */}
                <div className="relative max-w-6xl mx-auto rounded-xl border border-white/10 bg-[#0A0A0A] shadow-2xl shadow-blue-900/20 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10"></div>
                    {/* Placeholder for dashboard image - using a div for now to simulate the look */}
                    <div className="aspect-[16/9] bg-[#111111] relative">
                        {/* We will replace this with an actual screenshot image later if available, or build a CSS mock */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-700 font-mono text-sm">
                            [Dashboard Preview Image]
                        </div>
                        {/* Mock UI Elements for visual interest if no image */}
                        <div className="absolute top-4 left-4 right-4 h-12 bg-[#1A1A1A] rounded-lg border border-white/5 flex items-center px-4 gap-4">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="absolute top-20 left-4 w-64 bottom-4 bg-[#1A1A1A] rounded-lg border border-white/5"></div>
                        <div className="absolute top-20 left-72 right-4 bottom-4 grid grid-cols-2 gap-4">
                            <div className="bg-[#1A1A1A] rounded-lg border border-white/5"></div>
                            <div className="bg-[#1A1A1A] rounded-lg border border-white/5"></div>
                            <div className="col-span-2 bg-[#1A1A1A] rounded-lg border border-white/5"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
