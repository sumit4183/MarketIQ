'use client';

import React from 'react';
import { Download } from 'lucide-react';
import { UploadArea } from '@/components/upload/UploadArea';
import { ProcessingStatus } from '@/components/upload/ProcessingStatus';
import { PerformanceStats } from '@/components/upload/PerformanceStats';
import { AIInsights } from '@/components/upload/AIInsights';

export default function UploadPage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Trade Journal & Analysis</h1>
                    <p className="text-sm text-gray-500">Upload your trade history (CSV) for AI-powered Insights</p>
                </div>

                <button className="flex items-center gap-2 px-4 py-2 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                    <Download className="w-4 h-4" />
                    Download Template
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Upload & Status */}
                <div className="lg:col-span-4 space-y-8">
                    <UploadArea />
                    <ProcessingStatus />
                </div>

                {/* Right Column: Stats & Insights */}
                <div className="lg:col-span-8 space-y-8">
                    <PerformanceStats />
                    <AIInsights />
                </div>
            </div>
        </div>
    );
}
