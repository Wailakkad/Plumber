import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../../lib/utils";

interface Message {
    id: string;
    text: string;
    sender: "user" | "ai";
    timestamp: Date;
}

const WEBHOOK_URL = "https://newauto2025.app.n8n.cloud/webhook-test/8f098b47-d6a9-4ceb-87fb-438d28809ba5";

export const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            text: "Hello! I'm your AI plumbing assistant. How can I help you today?",
            sender: "ai",
            timestamp: new Date(),
        },
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            sender: "user",
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const urlWithParams = new URL(WEBHOOK_URL);
            urlWithParams.searchParams.append("chatInput", input);

            const response = await fetch(urlWithParams.toString(), {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.status === 404) {
                throw new Error("n8n-404: The webhook is not listening.");
            }

            if (!response.ok) throw new Error("Failed to reach AI agent");

            const data = await response.json();

            const aiText = Array.isArray(data) ? data[0]?.output || data[0]?.response : data.output || data.response || data.text || "I'm sorry, I couldn't process that.";

            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: aiText,
                sender: "ai",
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, aiMessage]);
        } catch (error: any) {
            console.error("Chat Error:", error);
            let errorText = "Sorry, I'm having trouble connecting right now.";

            if (error.message.includes("n8n-404")) {
                errorText = "The AI Agent is not listening. Please click 'Test Workflow' in n8n and try again.";
            }

            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: errorText,
                sender: "ai",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100]">
            <AnimatePresence mode="wait">
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }}
                        transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        className="absolute bottom-24 right-0 w-[400px] h-[600px] bg-white/80 backdrop-blur-2xl rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/40 overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 p-6 flex items-center justify-between relative overflow-hidden">
                            {/* Decorative Glow */}
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />

                            <div className="flex items-center gap-4 relative z-10">
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner">
                                        <Bot className="text-white" size={28} />
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-blue-600 shadow-md">
                                        <div className="w-full h-full bg-green-400 rounded-full animate-ping opacity-75" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-lg tracking-tight leading-none flex items-center gap-2">
                                        PlumbAI Assistant
                                        <Sparkles size={14} className="text-blue-200" />
                                    </h3>
                                    <p className="text-blue-100/80 text-xs mt-1.5 font-medium flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                                        Always Online
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all active:scale-95 border border-white/10"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-slate-50/50 to-white/50 scrollbar-hide">
                            {messages.map((m, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ delay: 0.1 }}
                                    key={m.id}
                                    className={cn(
                                        "flex flex-col gap-1.5",
                                        m.sender === "user" ? "items-end" : "items-start"
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "px-5 py-3.5 rounded-[22px] text-sm max-w-[85%] shadow-sm transition-all relative group",
                                            m.sender === "user"
                                                ? "bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-tr-none shadow-blue-200/50"
                                                : "bg-white/70 backdrop-blur-md text-slate-700 border border-slate-200/50 rounded-tl-none"
                                        )}
                                    >
                                        {m.text}
                                        {/* Subtle Timestamp on Hover */}
                                        <div className={cn(
                                            "absolute -bottom-5 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-slate-400 whitespace-nowrap",
                                            m.sender === "user" ? "right-0" : "left-0"
                                        )}>
                                            {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex items-center gap-3 text-slate-400 font-medium text-xs ml-1"
                                >
                                    <div className="flex gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                                    </div>
                                    AI processing...
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6 bg-white/80 backdrop-blur-md border-t border-slate-100">
                            <div className="relative flex items-center group">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                    placeholder="Type your question..."
                                    className="w-full bg-slate-100/80 border border-slate-200 rounded-[20px] py-4 pl-5 pr-14 text-sm focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 focus:outline-none transition-all placeholder:text-slate-400 font-medium"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || isLoading}
                                    className="absolute right-2 w-11 h-11 bg-blue-600 text-white rounded-[14px] hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-blue-500/20"
                                >
                                    {isLoading ? (
                                        <Loader2 size={20} className="animate-spin" />
                                    ) : (
                                        <Send size={20} />
                                    )}
                                </button>
                            </div>
                            <p className="text-[10px] text-center text-slate-400 mt-4 font-medium uppercase tracking-wider">
                                Powered by PlumbAI Engine
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <div className="relative group">
                {/* Glow Effect when closed */}
                {!isOpen && (
                    <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse" />
                )}

                <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className={cn(
                        "relative w-16 h-16 rounded-[24px] shadow-2xl flex items-center justify-center transition-all duration-500 border border-white/20 overflow-hidden",
                        isOpen
                            ? "bg-slate-900 rotate-90"
                            : "bg-gradient-to-br from-blue-600 to-indigo-800"
                    )}
                >
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div
                                key="close"
                                initial={{ opacity: 0, rotate: -45 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: 45 }}
                                transition={{ duration: 0.2 }}
                            >
                                <X className="text-white" size={28} />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="open"
                                initial={{ opacity: 0, rotate: 45 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: -45 }}
                                transition={{ duration: 0.2 }}
                                className="relative"
                            >
                                <MessageSquare className="text-white" size={28} />
                                {/* Notification dot */}
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-blue-600" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>
        </div>
    );
};
