'use client';

import React from 'react';
import { StrategyConfig } from '@/components/backtest/StrategyConfig';
import { BacktestStats } from '@/components/backtest/BacktestStats';
import { EquityCurve } from '@/components/backtest/EquityCurve';
import { RecentTrades } from '@/components/backtest/RecentTrades';

export default function BacktestPage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-1">Strategy Backtest</h1>
                <p className="text-sm text-gray-500">Test your trading strategies on historical data</p>
            </div>

            <div className="space-y-8">
                {/* Configuration */}
                <StrategyConfig />

                {/* Stats */}
                <BacktestStats />

                {/* Chart */}
                <EquityCurve />

                {/* Trades */}
                <RecentTrades />
            </div>
        </div>
    );
}
