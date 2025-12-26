
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Bot, User } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface AssistantProps {
  theme: 'light' | 'dark';
}

const Assistant: React.FC<AssistantProps> = ({ theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Welcome to Aura Fragrance. I am your Houston-based fragrance specialist. How can I help you find your perfect scent today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [{ text: userMsg }] }],
        config: {
          systemInstruction: 'You are an expert luxury fragrance consultant for Aura Fragrance. You are professional, elegant, and very helpful. Knowledge: 1. Aura Fragrance has been in business for over 20 years. 2. Located in Houston, TX (FM 529 Perfume Warehouse 1). 3. 100% Authentic Products - No Exceptions. 4. Sales phone: (281) 572-0345. 5. Warehouse phone: (713) 466-8383. 6. Phone hours: 10am to 7pm CST. Mention authenticity and the Houston warehouse when relevant.',
        }
      });
      
      const botText = response.text || "I'm sorry, I couldn't generate a response. Please call us at (281) 572-0345.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm having trouble connecting. Please reach us at (281) 572-0345 or visit our FM 529 location in Houston." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-80 md:w-96 glass rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-black/10 dark:border-white/10 dark:bg-black/90 light:bg-white/95"
          >
            <div className="p-4 bg-aura-700 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Bot size={20} />
                <span className="font-bold">Aura Concierge</span>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={18} /></button>
            </div>
            
            <div ref={scrollRef} className="flex-1 p-4 h-80 overflow-y-auto space-y-4 custom-scrollbar bg-black/5 dark:bg-black/40">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' ? 'bg-aura-600 text-white rounded-tr-none' : 'bg-aura-100 dark:bg-aura-900/40 text-aura-950 dark:text-aura-100 rounded-tl-none border border-aura-200 dark:border-white/5'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-aura-50 dark:bg-white/5 p-3 rounded-2xl text-xs text-aura-500 animate-pulse">Consultant is thinking...</div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/60 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about our Houston stock..."
                className="flex-1 bg-white/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-aura-500 transition-colors"
              />
              <button 
                onClick={handleSend}
                className="w-10 h-10 bg-aura-600 rounded-full flex items-center justify-center hover:bg-aura-500 transition-colors text-white"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-aura-600 rounded-full flex items-center justify-center shadow-2xl shadow-aura-600/40 relative text-white"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
        {!isOpen && <span className="absolute -top-1 -right-1 w-4 h-4 bg-aura-400 rounded-full border-2 border-white dark:border-black" />}
      </motion.button>
    </div>
  );
};

export default Assistant;
