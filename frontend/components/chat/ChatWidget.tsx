"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { io, Socket } from "socket.io-client";

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'bot';
}

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const socketRef = useRef<Socket | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initial greeting
        setMessages([{ id: 0, text: "¡Hola! ¿En qué podemos ayudarte hoy?", sender: 'bot' }]);

        // Connect to Socket
        socketRef.current = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001");

        socketRef.current.on("receive_message", (msg: Message) => {
            setMessages((prev) => [...prev, msg]);
        });

        return () => {
            socketRef.current?.disconnect();
        };
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), text: input, sender: 'user' };
        setMessages((prev) => [...prev, userMsg]);
        socketRef.current?.emit("send_message", { message: input });
        setInput("");
    };

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50">
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            className="absolute bottom-16 right-0 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
                        >
                            {/* Header */}
                            <div className="bg-primary p-4 flex items-center justify-between text-white">
                                <div>
                                    <h3 className="font-bold">Chat Restaurante</h3>
                                    <span className="text-xs text-blue-200">En línea</span>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="hover:bg-primary-dark p-1 rounded">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Messages */}
                            <div className="h-80 overflow-y-auto p-4 bg-slate-50 space-y-4">
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                                    ? 'bg-primary text-white rounded-tr-none'
                                                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Inupt */}
                            <form onSubmit={sendMessage} className="p-3 bg-white border-t flex gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Escribe tu mensaje..."
                                    className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-800"
                                />
                                <button
                                    type="submit"
                                    className="p-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors"
                                >
                                    <Send size={18} />
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-primary hover:bg-primary-dark text-white p-4 rounded-full shadow-lg shadow-primary/40 transition-colors"
                >
                    <MessageCircle size={28} />
                </motion.button>
            </div>
        </>
    );
}
