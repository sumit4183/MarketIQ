'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    sources?: string[];
}

export function ChatInterface() {
    const [query, setQuery] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: 'Market volatility is elevated today due to the upcoming FOMC meeting minutes. Tech sector is showing strong resilience led by NVDA. Would you like a summary of the latest CPI data impact?'
        },
        {
            role: 'user',
            content: 'Why is TSLA down today?'
        },
        {
            role: 'assistant',
            content: 'Tesla (TSLA) is trading lower by -2.32% today driven by two main factors:\n\n• Reports of price cuts in the China market affecting margin expectations.\n• General EV sector weakness following Rivian\'s production update.',
            sources: ['Bloomberg', 'Reuters']
        }
    ]);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        // Mock response for UI demo
        setMessages(prev => [...prev, { role: 'user', content: query }]);
        setQuery('');

        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: 'I am analyzing the latest data on that topic. Please wait a moment while I synthesize the market signals.'
            }]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-[600px] bg-[#111111] border border-white/5 rounded-xl overflow-hidden">
            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        {/* Avatar */}
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-[#2A2A2A]' : 'bg-blue-600/10'}`}>
                            {msg.role === 'user' ? (
                                <span className="text-xs font-bold text-gray-400">ME</span>
                            ) : (
                                <Sparkles className="w-5 h-5 text-blue-400" />
                            )}
                        </div>

                        {/* Message Bubble */}
                        <div className={`max-w-[80%] space-y-2`}>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold text-gray-500 uppercase">
                                    {msg.role === 'user' ? 'You' : 'Market IQ Analyst'}
                                </span>
                            </div>
                            <div className={`p-4 rounded-xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-[#2A2A2A] text-white' : 'bg-[#1A1A1A] border border-white/5 text-gray-300'}`}>
                                <p className="whitespace-pre-wrap">{msg.content}</p>
                                {msg.sources && (
                                    <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
                                        {msg.sources.map((source, i) => (
                                            <span key={i} className="text-[10px] px-2 py-1 bg-white/5 rounded text-gray-500 border border-white/5">
                                                Source: {source}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-[#111111]">
                <form onSubmit={handleSend} className="relative" suppressHydrationWarning>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ask about any stock or economic event..."
                        className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg pl-4 pr-12 py-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/20 transition-all"
                        suppressHydrationWarning
                    />
                    <button
                        type="submit"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-blue-500 hover:text-blue-400 transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}
