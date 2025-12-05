import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { generateAIResponse } from '../services/geminiService';
import { GeminiStatus } from '../types';
import { Send, Sparkles } from 'lucide-react';

const Contact: React.FC = () => {
  const [query, setQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [status, setStatus] = useState<GeminiStatus>(GeminiStatus.IDLE);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setStatus(GeminiStatus.LOADING);
    const response = await generateAIResponse(query);
    setAiResponse(response);
    setStatus(GeminiStatus.SUCCESS);
  };

  return (
    <section id="contact" className="py-32 bg-champagne text-rich-black relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Main CTA */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-sans font-bold tracking-tighter mb-8"
            >
              LET'S <br /> CREATE.
            </motion.h2>
            <p className="text-xl font-serif italic text-gray-700 mb-12 max-w-md">
              Ready to elevate your digital presence? We are currently accepting commissions for Q4 2024.
            </p>
            <motion.a 
              href="mailto:hello@lumiere.design"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block bg-rich-black text-champagne px-12 py-5 text-sm uppercase tracking-widest font-bold hover:bg-gray-800 transition-colors"
            >
              Start a Project
            </motion.a>
          </div>

          {/* AI Concierge */}
          <div className="bg-white/50 backdrop-blur-sm p-8 md:p-12 border border-white/20 shadow-xl">
            <div className="flex items-center space-x-3 mb-6">
              <Sparkles size={20} className="text-gray-600" />
              <h3 className="text-sm font-bold uppercase tracking-widest">Lumi AI Concierge</h3>
            </div>
            
            <div className="h-64 overflow-y-auto mb-6 pr-2 no-scrollbar flex flex-col-reverse">
               {aiResponse && (
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="bg-rich-black text-white p-4 self-start mb-4 max-w-[90%]"
                 >
                   <p className="font-serif italic text-sm md:text-base leading-relaxed">{aiResponse}</p>
                 </motion.div>
               )}
               {status === GeminiStatus.LOADING && (
                 <div className="text-xs uppercase tracking-widest text-gray-500 animate-pulse mb-4">Lumi is thinking...</div>
               )}
               {!aiResponse && status !== GeminiStatus.LOADING && (
                 <p className="text-gray-400 font-serif italic text-sm">Ask me about our services, pricing philosophy, or availability...</p>
               )}
            </div>

            <form onSubmit={handleAskAI} className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask Lumi..."
                className="w-full bg-transparent border-b border-gray-400 py-3 pr-12 text-rich-black placeholder-gray-500 focus:outline-none focus:border-rich-black transition-colors font-sans"
              />
              <button 
                type="submit"
                disabled={status === GeminiStatus.LOADING}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:opacity-50 transition-opacity disabled:opacity-30"
              >
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>

        <div className="mt-32 pt-8 border-t border-rich-black/10 flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest text-gray-500">
          <p>© 2024 Lumière Digital.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-rich-black transition-colors">Instagram</a>
            <a href="#" className="hover:text-rich-black transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-rich-black transition-colors">Behance</a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;