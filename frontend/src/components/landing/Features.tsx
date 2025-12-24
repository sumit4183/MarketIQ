'use client';

import { Brain, TrendingUp, Zap, BarChart2, Shield, Calendar } from 'lucide-react';

const features = [
    {
        icon: Brain,
        title: "AI Analyst",
        description: "Your personal 24/7 market expert. Ask questions, get summaries, and uncover hidden trends in seconds.",
        color: "text-purple-400"
    },
    {
        icon: TrendingUp,
        title: "Sentiment Analysis",
        description: "Track the mood of the market with real-time social and news sentiment indicators.",
        color: "text-blue-400"
    },
    {
        icon: Zap,
        title: "Real-time Alerts",
        description: "Never miss a move. Get instant notifications for price anomalies, news events, and technical setups.",
        color: "text-yellow-400"
    },
    {
        icon: BarChart2,
        title: "Advanced Charting",
        description: "Professional-grade charts with over 100+ indicators and drawing tools built-in.",
        color: "text-green-400"
    },
    {
        icon: Shield,
        title: "Risk Management",
        description: "Analyze your trading performance and get AI-powered suggestions to improve your risk/reward ratio.",
        color: "text-red-400"
    },
    {
        icon: Calendar,
        title: "Economic Calendar",
        description: "Stay ahead of market-moving events with our comprehensive and interactive economic calendar.",
        color: "text-orange-400"
    }
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Everything you need to beat the market
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Our platform combines traditional technical analysis with next-generation AI and sentiment data.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <div key={idx} className="p-8 rounded-2xl bg-[#111111] border border-white/5 hover:border-white/10 transition-colors group">
                            <div className={`w-12 h-12 rounded-lg bg-[#1A1A1A] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
