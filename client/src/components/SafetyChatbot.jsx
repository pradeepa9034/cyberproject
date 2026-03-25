import React, { useState, useEffect, useRef } from 'react';
import { aiAPI } from '../services/api';
import { Send, X, Bot, User, Loader2 } from 'lucide-react';

const SafetyChatbot = ({ onClose, userLocation }) => {
    const [messages, setMessages] = useState([
        { role: 'system', content: 'Hello! I am SafeTour AI. How can I help you stay safe today?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef();

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setLoading(true);

        try {
            const res = await aiAPI.chat(userMsg, userLocation);
            setMessages(prev => [...prev, { role: 'bot', content: res.data.reply }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'bot', content: "I'm having trouble connecting. Please try again later." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[500px] w-full max-w-sm glass border-teal-500/30 rounded-2xl shadow-2xl overflow-hidden scale-in">
            {/* Header */}
            <div className="p-4 bg-teal-600 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5" />
                    <span className="font-bold">SafeTour AI Assistant</span>
                </div>
                <button onClick={onClose} className="hover:bg-teal-500 p-1 rounded-lg"><X size={18} /></button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-teal-600 rounded-tr-none' : 'bg-slate-800 rounded-tl-none border border-slate-700'}`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-700">
                            <Loader2 className="w-4 h-4 animate-spin text-teal-500" />
                        </div>
                    </div>
                )}
                <div ref={scrollRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-slate-900/50 border-t border-slate-800 flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about safety..."
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                />
                <button type="submit" className="bg-teal-600 p-2 rounded-xl hover:bg-teal-500 transition-colors">
                    <Send size={18} />
                </button>
            </form>
        </div>
    );
};

export default SafetyChatbot;
