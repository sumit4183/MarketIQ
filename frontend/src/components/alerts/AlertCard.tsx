import React from 'react';
import { Activity, TrendingUp, FileText, AlertTriangle } from 'lucide-react';

export type AlertType = 'sentiment' | 'technical' | 'news' | 'risk';

interface AlertCardProps {
    type: AlertType;
    symbol: string;
    title: string;
    description: string;
    time: string;
}

export function AlertCard({ type, symbol, title, description, time }: AlertCardProps) {
    const getStyles = (t: AlertType) => {
        switch (t) {
            case 'sentiment':
                return {
                    border: 'border-orange-500/20',
                    bg: 'bg-orange-500/5',
                    iconBg: 'bg-orange-500/10',
                    iconColor: 'text-orange-500',
                    icon: Activity
                };
            case 'technical':
                return {
                    border: 'border-yellow-500/20',
                    bg: 'bg-yellow-500/5',
                    iconBg: 'bg-yellow-500/10',
                    iconColor: 'text-yellow-500',
                    icon: TrendingUp
                };
            case 'news':
                return {
                    border: 'border-blue-500/20',
                    bg: 'bg-blue-500/5',
                    iconBg: 'bg-blue-500/10',
                    iconColor: 'text-blue-500',
                    icon: FileText
                };
            case 'risk':
                return {
                    border: 'border-red-500/20',
                    bg: 'bg-red-500/5',
                    iconBg: 'bg-red-500/10',
                    iconColor: 'text-red-500',
                    icon: AlertTriangle
                };
        }
    };

    const styles = getStyles(type);
    const Icon = styles.icon;

    return (
        <div className={`rounded-xl border p-4 ${styles.border} ${styles.bg} transition-all hover:bg-opacity-10`}>
            <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg ${styles.iconBg} ${styles.iconColor}`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{symbol}</span>
                            <span className="text-sm font-medium text-gray-300">{title}</span>
                        </div>
                        <span className="text-xs text-gray-500">{time}</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
}
