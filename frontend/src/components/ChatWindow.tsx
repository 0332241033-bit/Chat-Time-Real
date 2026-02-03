import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../store/useChatStore';
import { Send, Phone, Video, MoreVertical, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getChatId, formatTime } from '../utils/chatUtils';

export const ChatWindow = ({ onSendMessage }: { onSendMessage: (content: string) => void }) => {
    const { activeChat, messages, currentUser, setMessages } = useChatStore();
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Retrieve messages for the current chat
    const chatId = (currentUser?.nickName && activeChat)
        ? getChatId(currentUser.nickName, activeChat)
        : null;

    useEffect(() => {
        if (activeChat && currentUser && activeChat !== 'AI_BOT' && chatId) {
            // Fetch history from backend
            fetch(`/messages/${currentUser.nickName}/${activeChat}`)
                .then(res => res.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        setMessages(chatId, data);
                    }
                })
                .catch(err => console.error("Failed to fetch history", err));
        }
    }, [activeChat, currentUser, chatId, setMessages]);

    const currentMessages = chatId ? (messages[chatId] || []) : [];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [currentMessages]); // Correct dependency: scroll when messages change

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    if (!activeChat) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 text-slate-500">
                <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-4">
                    <Send className="w-10 h-10 -ml-1 text-slate-700" />
                </div>
                <p className="text-lg">Select a conversation to start chatting</p>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-[#050511]">
            {/* Header */}
            <div className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-[#0a0a16]/80 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        {activeChat[0].toUpperCase()}
                    </div>
                    <div>
                        <h2 className="font-bold text-lg text-white">{activeChat}</h2>
                        <p className="text-xs text-teal-500">Online</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 text-slate-400">
                    <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors"><Phone className="w-5 h-5" /></button>
                    <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors"><Video className="w-5 h-5" /></button>
                    <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors"><MoreVertical className="w-5 h-5" /></button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
                <AnimatePresence>
                    {currentMessages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.sender === currentUser?.nickName ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[70%] px-6 py-4 rounded-3xl shadow-lg relative ${msg.sender === currentUser?.nickName
                                    ? 'bg-gradient-to-br from-indigo-600 to-cyan-600 text-white rounded-br-sm'
                                    : 'bg-white/10 text-slate-200 rounded-bl-sm border border-white/5'
                                    }`}
                            >
                                <p className="leading-relaxed text-sm md:text-base">{msg.content}</p>
                                <p className={`text-[10px] mt-2 text-right ${msg.sender === currentUser?.nickName ? 'text-cyan-100/70' : 'text-slate-500'
                                    }`}>
                                    {formatTime(msg.timestamp) || 'Just now'}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-[#0a0a16]/90 backdrop-blur-xl border-t border-white/5">
                <form onSubmit={handleSend} className="flex items-center gap-4 max-w-5xl mx-auto">
                    <button type="button" className="p-3 text-slate-400 hover:text-cyan-400 transition-colors">
                        <Smile className="w-6 h-6" />
                    </button>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={activeChat === 'AI_BOT' ? "Ask Gemini anything..." : "Type a message..."}
                        className="flex-1 bg-white/5 border border-white/10 text-white px-6 py-4 rounded-2xl focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all placeholder:text-slate-600 focus:bg-white/10"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="p-4 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-2xl shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};
