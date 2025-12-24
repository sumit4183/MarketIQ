'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import api from '@/lib/api';
import Link from 'next/link';
import { Github, Chrome, Activity } from 'lucide-react';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const formData = new URLSearchParams();
            formData.append('username', username);
            formData.append('password', password);

            const data = await api.login(formData);
            login(data.access_token, data.refresh_token);
        } catch (err: any) {
            console.error(err);
            if (err.response?.data?.detail) {
                const detail = err.response.data.detail;
                if (typeof detail === 'string') {
                    setError(detail);
                } else if (Array.isArray(detail)) {
                    setError(detail.map((d: any) => d.msg).join(', '));
                } else {
                    setError('Login failed');
                }
            } else {
                setError('Login failed. Please check your credentials.');
            }
        }
    };

    return (
        <div className="flex min-h-screen bg-black">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex w-1/2 bg-[#0A0A0A] border-r border-white/5 p-12 flex-col justify-between relative overflow-hidden">
                <div className="flex items-center gap-2 z-10">
                    <Activity className="w-6 h-6 text-blue-500" />
                    <span className="text-xl font-bold text-white">MarketIQ</span>
                </div>

                <div className="z-10 max-w-lg">
                    <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                        Master the markets with AI-driven intelligence.
                    </h1>
                    <p className="text-lg text-gray-400 leading-relaxed">
                        Join thousands of traders using MarketIQ to analyze sentiment, backtest strategies, and stay ahead of economic events.
                    </p>
                </div>

                <div className="z-10 text-sm text-gray-500">
                    © 2025 MarketIQ Inc. All rights reserved.
                </div>

                {/* Background Gradient Effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/10 to-transparent pointer-events-none"></div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
                        <p className="text-sm text-gray-500">Enter your email to sign in to your account</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5" suppressHydrationWarning>
                        <div className="space-y-2" suppressHydrationWarning>
                            <label className="text-sm font-medium text-gray-300">Email</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="name@example.com"
                                className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                                required
                                suppressHydrationWarning
                            />
                        </div>
                        <div className="space-y-2" suppressHydrationWarning>
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-medium text-gray-300">Password</label>
                                <Link href="/forgot-password" className="text-xs text-blue-500 hover:text-blue-400">
                                    Forgot password?
                                </Link>
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                                required
                                suppressHydrationWarning
                            />
                        </div>
                        <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-bold transition-colors">
                            Sign In
                        </button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-black px-2 text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-white hover:bg-white/5 transition-colors">
                            <Github className="w-4 h-4" />
                            Github
                        </button>
                        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111111] border border-white/10 rounded-lg text-sm font-medium text-white hover:bg-white/5 transition-colors">
                            <Chrome className="w-4 h-4" />
                            Google
                        </button>
                    </div>

                    <p className="text-center text-sm text-gray-500">
                        Don't have an account? <Link href="/register" className="text-white hover:underline font-medium">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
