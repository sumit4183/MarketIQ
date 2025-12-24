'use client';

import Link from 'next/link';

export function CTA() {
    return (
        <section className="py-24 bg-black border-t border-white/5">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Ready to elevate your trading?
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
                    Join thousands of traders who are using MarketIQ to gain an edge in today's fast-paced markets.
                </p>
                <Link
                    href="/register"
                    className="inline-block px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors"
                >
                    Get Started for Free
                </Link>
            </div>
        </section>
    );
}
