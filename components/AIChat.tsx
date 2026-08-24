/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Disc3, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Welcome to the Raw B LUNATIC showcase. Ask me about track previews, booking rates, festival specs, or lyrical excerpts!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      const { scrollHeight, clientHeight } = chatContainerRef.current;
      chatContainerRef.current.scrollTo({
        top: scrollHeight - clientHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(scrollToBottom, 100);

    const responseText = await sendMessageToGemini(input);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-20 right-4 md:bottom-20 md:right-8 z-40 flex flex-col items-end pointer-events-auto">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-3 w-[90vw] md:w-96 bg-[#161730]/95 backdrop-blur-2xl border border-white/15 rounded-3xl overflow-hidden shadow-2xl shadow-black/80"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#31326f] to-[#1f2048] p-4 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#a8fbd3]/20 border border-[#a8fbd3] flex items-center justify-center text-[#a8fbd3]">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
                    Raw B Assistant
                  </h3>
                  <span className="text-[10px] font-mono text-[#a8fbd3] block">
                    Bookings & Album Concierge
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-white/50 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={chatContainerRef}
              className="h-64 md:h-80 overflow-y-auto p-4 space-y-3 scroll-smooth text-xs"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-[#4fb7b3] text-black font-medium rounded-tr-none'
                        : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5 leading-relaxed font-light'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 bg-[#a8fbd3] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-[#a8fbd3] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-[#a8fbd3] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="px-3 py-2 bg-black/40 border-t border-white/5 flex gap-1.5 overflow-x-auto">
              {['Booking inquiry', 'Track list', 'LUNATIC release', 'Rider specs'].map(prompt => (
                <button
                  key={prompt}
                  onClick={() => {
                    setInput(prompt);
                    setTimeout(handleSend, 50);
                  }}
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/5 hover:bg-white/15 text-white/70 whitespace-nowrap border border-white/10"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10 bg-black/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask about booking Raw B or tracks..."
                  className="flex-1 bg-transparent text-white placeholder-white/30 text-xs px-2 focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-[#a8fbd3] p-2 rounded-xl text-black hover:bg-white transition-colors disabled:opacity-40"
                >
                  <Send className="w-4 h-4 fill-black" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-3 rounded-full bg-gradient-to-r from-[#31326f] via-[#4fb7b3] to-[#a8fbd3] text-black font-bold flex items-center gap-2.5 shadow-xl shadow-[#4fb7b3]/30 border border-white/20 z-40"
      >
        {isOpen ? (
          <X className="w-5 h-5 text-black" />
        ) : (
          <>
            <MessageSquare className="w-4 h-4 text-black fill-black" />
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-black hidden sm:inline">
              Ask AI Booking
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
};

export default AIChat;
