import React, { useState, useRef, useEffect } from 'react';
import { chatWithResume } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, X, Loader2, Sparkles, MessageCircle } from 'lucide-react';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Nimish's AI Assistant. Ask me anything about his experience in Cloud, AI, or Data Engineering!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await chatWithResume(userMsg);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Network error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none font-sans">
      {/* Chat Window */}
      <div 
        className={`bg-white rounded-2xl shadow-2xl border border-slate-100 w-80 sm:w-96 transition-all duration-300 origin-bottom-right pointer-events-auto overflow-hidden ${
          isOpen ? 'scale-100 opacity-100 mb-4 translate-y-0' : 'scale-90 opacity-0 h-0 w-0 mb-0 translate-y-10'
        }`}
      >
        {/* Header */}
        <div className="bg-meta-gradient p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-white">
            <div className="bg-white/20 p-2 rounded-full backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Nimish AI</h3>
              <p className="text-[10px] opacity-80 font-medium">Online</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition bg-white/10 hover:bg-white/20 rounded-full p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 bg-slate-50 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm font-medium leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-brand-600 text-white rounded-br-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white rounded-2xl rounded-bl-none p-3 shadow-sm border border-slate-100">
                <Loader2 className="w-4 h-4 text-brand-600 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-slate-100">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask me anything..."
              className="flex-1 bg-slate-100 border-none focus:ring-2 focus:ring-brand-500/20 rounded-full text-sm px-4 py-3 transition-all outline-none text-slate-800 placeholder-slate-400"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-brand-600 hover:bg-brand-700 text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md transform active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`group flex items-center gap-3 px-6 py-4 rounded-full shadow-2xl transition-all duration-300 pointer-events-auto hover:shadow-brand-500/40 hover:-translate-y-1 ${
          isOpen ? 'bg-slate-800 text-white' : 'bg-meta-gradient text-white'
        }`}
      >
        {isOpen ? (
            <>
                <span className="font-bold text-sm">Close</span>
                <X className="w-5 h-5" />
            </>
        ) : (
            <>
                <MessageCircle className="w-6 h-6 fill-current" />
                <span className="font-bold text-sm">Chat with AI</span>
            </>
        )}
      </button>
    </div>
  );
};

export default AIChat;