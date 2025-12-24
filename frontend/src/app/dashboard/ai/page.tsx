'use client';

import React from 'react';
import { History, FileText, Zap } from 'lucide-react';
import { ChatInterface } from '@/components/ai/ChatInterface';
import { SuggestedQueries } from '@/components/ai/SuggestedQueries';
import ActiveContext from '@/components/ai/ActiveContext';

export default function AIAnalystPage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">AI Market Analyst</h1>
                    <p className="text-sm text-gray-500">Deep dive analysis powered by RAG technology</p>
                </div>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                        <History className="w-4 h-4" />
                        History
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                        <FileText className="w-4 h-4" />
                        Export Chat
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-500 transition-colors">
                        <Zap className="w-4 h-4" />
                        New Analysis
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Sidebar (Left) */}
                <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
                    <SuggestedQueries />
                    <ActiveContext />
                </div>

                {/* Main Chat (Right) */}
                <div className="lg:col-span-8 order-1 lg:order-2">
                    <ChatInterface />
                </div>
            </div>
        </div>
    );
}
