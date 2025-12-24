'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import api from '@/lib/api';
import Link from 'next/link';
import { Activity } from 'lucide-react';

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const username = email.split('@')[0];
            const res = await api.register({ email, username, password });
            login(res.access_token, res.refresh_token);
        } catch (err: any) {
            console.error(err);
            if (err.response?.data?.detail) {
                const detail = err.response.data.detail;
                if (typeof detail === 'string') {
                    setError(detail);
                } else if (Array.isArray(detail)) {
                    setError(detail.map((d: any) => d.msg).join(', '));
                } else {
                    setError('Registration failed');
                }
            } else {
                setError('Registration failed. Please try again.');
            }
        }
    };

    return (
        <div className="flex min-h-screen bg-black">
            {/* Left Side - Branding & Value Prop */}
            <div className="hidden lg:flex w-1/2 bg-[#0A0A0A] border-r border-white/5 flex-col p-12 relative overflow-hidden">
                {/* Background Pattern Removed */}


                {/* Logo */}
                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2">
                        <Activity className="w-6 h-6 text-blue-500" />
                        <span className="text-xl font-bold text-white">MarketIQ</span>
                    </Link>
                </div>

                {/* Centered Content */}
                <div className="flex-1 flex flex-col justify-center relative z-10">
                    <h1 className="text-5xl font-bold text-white mb-8 leading-tight">
                        Start your journey to smarter <br />
                        trading.
                    </h1>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 font-bold text-sm">1</div>
                            <span className="text-lg text-gray-400">Real-time market sentiment analysis</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 font-bold text-sm">2</div>
                            <span className="text-lg text-gray-400">AI-powered daily briefings</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 font-bold text-sm">3</div>
                            <span className="text-lg text-gray-400">Advanced strategy backtesting</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="relative z-10 text-xs text-gray-600">
                    © 2025 MarketIQ Inc. All rights reserved.
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-black">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-white mb-2">Create an account</h2>
                        <p className="text-sm text-gray-500">Enter your email below to create your account</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-sm text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5" suppressHydrationWarning>
                        <div className="space-y-2" suppressHydrationWarning>
                            <label className="text-sm font-medium text-gray-300">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                                required
                                suppressHydrationWarning
                            />
                        </div>
                        <div className="space-y-2" suppressHydrationWarning>
                            <label className="text-sm font-medium text-gray-300">Password</label>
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
                            Create account
                        </button>
                    </form>

                    <p className="text-center text-xs text-gray-500 leading-relaxed px-8">
                        By clicking continue, you agree to our <a href="#" className="underline hover:text-gray-400">Terms of Service</a> and <a href="#" className="underline hover:text-gray-400">Privacy Policy</a>.
                    </p>

                    <p className="text-center text-sm text-gray-500">
                        Already have an account? <Link href="/login" className="text-white hover:underline font-medium">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
