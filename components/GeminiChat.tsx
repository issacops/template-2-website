import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { chatWithGemini } from '../services/geminiService';
import { Message } from '../types';

export const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Welcome to Bespoke. How may I assist you with your dental journey today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseText = await chatWithGemini(userMsg.text, []);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[100] p-5 bg-bespoke-petrol text-bespoke-accent rounded-full shadow-floating hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-4 group border border-white/10"
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
        <span className={`max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-[10px] font-black tracking-[0.3em] uppercase`}>
          Concierge
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 z-[100] w-[90vw] md:w-96 bg-bespoke-cream/95 backdrop-blur-3xl rounded-[3rem] shadow-floating border border-white/60 flex flex-col overflow-hidden animate-in slide-in-from-bottom-12 fade-in duration-500 origin-bottom-right">
          
          {/* Header */}
          <div className="p-8 bg-bespoke-petrol text-white flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-bespoke-accent/10 border border-bespoke-accent/20 flex items-center justify-center shadow-inner">
                 <Sparkles size={20} className="text-bespoke-accent" />
              </div>
              <div>
                 <h3 className="font-serif text-2xl italic tracking-tight">Bespoke AI</h3>
                 <div className="flex items-center gap-2 mt-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div>
                    <p className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-black">Always Active</p>
                 </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors">
              <X size={20} className="opacity-50 hover:opacity-100 transition-opacity" />
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 p-8 overflow-y-auto h-[450px] space-y-8 no-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] p-6 text-[13px] font-medium leading-relaxed shadow-soft transition-all ${
                  msg.role === 'user' 
                    ? 'bg-bespoke-petrol text-white rounded-[1.8rem] rounded-br-none' 
                    : 'bg-white text-bespoke-petrol rounded-[1.8rem] rounded-bl-none border border-bespoke-petrol/5'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-bespoke-petrol/5 p-5 rounded-[1.8rem] rounded-bl-none shadow-soft flex gap-2 items-center h-14">
                  <div className="w-1.5 h-1.5 bg-bespoke-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-bespoke-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-bespoke-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white/40 border-t border-black/5 flex gap-4 backdrop-blur-xl">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Inquire about procedures..."
              className="flex-1 bg-white rounded-full px-7 py-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-bespoke-accent border border-black/5 transition-all placeholder:text-gray-300 text-bespoke-petrol"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className="w-14 h-14 bg-bespoke-petrol text-bespoke-accent rounded-full hover:scale-105 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center shadow-xl group"
            >
              <Send size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};