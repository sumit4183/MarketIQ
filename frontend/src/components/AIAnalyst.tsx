import React, { useState, useRef, useEffect } from 'react';
import api from '../lib/api';
import { Send, Bot, User, Loader2, ExternalLink } from 'lucide-react';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    sources?: any[];
}

export default function AIAnalyst() {
    const [query, setQuery] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: 'Hello! I am your AI Market Analyst. Ask me about recent market news, trends, or specific tickers.' }
    ]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        const userMessage = query;
        setQuery('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setLoading(true);

        try {
            const response = await api.queryRAG(userMessage);

            let content = response.answer || "I found some relevant news articles for you.";

            const assistantMessage: Message = {
                role: 'assistant',
                content: content,
                sources: response.results
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error analyzing the market data." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-600' : 'bg-[#2A2A2A] border border-white/10'}`}>
                            {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-blue-400" />}
                        </div>
                        <div className={`max-w-[85%] rounded-xl p-3 text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-[#1A1A1A] border border-white/5 text-gray-300'}`}>
                            <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                            {msg.sources && msg.sources.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-white/10 space-y-2">
                                    <p className="text-[10px] font-semibold text-gray-500 uppercase">Sources</p>
                                    <div className="grid gap-1">
                                        {msg.sources.map((source: any, i: number) => (
                                            <a key={i} href={source.metadata.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-1.5 rounded bg-white/5 hover:bg-white/10 transition-colors group min-w-0">
                                                <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-gray-500 group-hover:text-white flex-shrink-0">{i + 1}</span>
                                                <p className="flex-1 text-xs text-blue-400 truncate group-hover:text-blue-300">
                                                    {source.metadata.title || source.metadata.source}
                                                </p>
                                                <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-white flex-shrink-0" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#2A2A2A] border border-white/10 flex items-center justify-center">
                            <Bot className="w-4 h-4 text-blue-400" />
                        </div>
                        <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-3 flex items-center gap-2">
                            <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                            <span className="text-xs text-gray-500">Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSearch} className="mt-4 relative" suppressHydrationWarning>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask MarketIQ..."
                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg pl-4 pr-10 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/20 transition-all"
                    suppressHydrationWarning
                />
                <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-white disabled:opacity-50 transition-colors"
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
}
