import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { cn } from '../utils/cn';
import axios from 'axios';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Hi! I am Aura, your AI shopping assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await axios.post('/api/chat', { 
        message: userMessage,
        history: messages.map(m => ({ 
          role: m.role === 'bot' ? 'model' : 'user', 
          parts: [{ text: m.text }] 
        }))
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.data.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border",
              darkMode ? "bg-[#0c0c0c] border-white/10" : "bg-white border-gray-200"
            )}
          >
            {/* Header */}
            <div className="bg-brand-red p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-white">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Aura Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] opacity-80">AI Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex items-start gap-2", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white",
                    msg.role === 'user' ? "bg-brand-red" : "bg-white/10"
                  )}>
                    {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] p-3 text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-brand-red text-white rounded-2xl rounded-tr-none" 
                      : (darkMode ? "bg-white/5 text-white/90" : "bg-gray-100 text-gray-800") + " rounded-2xl rounded-tl-none"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-xs opacity-50 ml-10 italic">
                  <Loader2 size={12} className="animate-spin" />
                  Aura is thinking...
                </div>
              )}
            </div>

            {/* Input */}
            <div className={cn("p-4 border-t", darkMode ? "border-white/10" : "border-gray-200")}>
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about orders, products..."
                  className={cn(
                    "w-full pr-12 pl-4 py-3 rounded-full text-sm outline-none border transition-all",
                    darkMode ? "bg-white/5 border-white/10 focus:border-brand-red" : "bg-gray-100 border-transparent focus:bg-white focus:border-brand-red"
                  )}
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-red text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized Assistant Bar */}
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          onClick={() => setIsOpen(true)}
          className="bg-white/10 backdrop-blur-2xl border border-white/20 p-2 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-4 px-5 py-3 hover:bg-white/20 transition-all group"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center font-black text-white italic animate-pulse shadow-lg shadow-brand-red/40 group-hover:scale-110 transition-transform">AI</div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0A0A0A] rounded-full"></div>
          </div>
          <div className="text-left pr-2">
            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Assistant Online</p>
            <p className="text-sm font-bold text-white">How can I help you shop?</p>
          </div>
        </motion.button>
      )}

      {/* Close button overlay (only when open) */}
      {isOpen && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => setIsOpen(false)}
          className="w-14 h-14 bg-brand-red text-white rounded-full shadow-2xl flex items-center justify-center shadow-brand-red/30"
        >
          <X size={28} />
        </motion.button>
      )}
    </div>
  );
}
