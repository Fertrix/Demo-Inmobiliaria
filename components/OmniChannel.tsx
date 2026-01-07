import React, { useState } from 'react';
import { MessageCircle, Phone, Mic, X, Send, User, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const OmniChannel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'phone'>('chat');
  const [isCalling, setIsCalling] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-[320px] h-[450px] bg-[#181b25] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-4 bg-white/5 border-b border-white/5 flex justify-between items-center">
              <div className="flex gap-4">
                <button 
                  onClick={() => setActiveTab('chat')}
                  className={`text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === 'chat' ? 'border-emerald-400 text-white' : 'border-transparent text-gray-500'}`}
                >
                  WhatsApp
                </button>
                <button 
                  onClick={() => setActiveTab('phone')}
                  className={`text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === 'phone' ? 'border-indigo-400 text-white' : 'border-transparent text-gray-500'}`}
                >
                  VoIP Dialer
                </button>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={16} className="text-gray-500" /></button>
            </div>

            {/* Content */}
            <div className="flex-1 bg-black/20 relative">
              {activeTab === 'chat' ? (
                <div className="flex flex-col h-full">
                  <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                    <div className="bg-white/5 self-start p-2 rounded-lg rounded-tl-none max-w-[80%] text-xs text-gray-300">
                      Hola, me interesa el piso de Salamanca.
                    </div>
                    <div className="bg-emerald-500/20 border border-emerald-500/20 self-end p-2 rounded-lg rounded-tr-none max-w-[80%] text-xs text-emerald-100">
                      ¡Hola! Claro, tengo el dossier listo. ¿Te lo envío por aquí?
                    </div>
                  </div>
                  <div className="p-3 border-t border-white/5 flex gap-2">
                    <input type="text" placeholder="Escribe un mensaje..." className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-emerald-500/50" />
                    <button className="p-2 bg-emerald-600 rounded-lg text-white hover:bg-emerald-500"><Send size={16} /></button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-6">
                   {isCalling ? (
                     <div className="flex flex-col items-center animate-pulse">
                        <div className="w-20 h-20 rounded-full bg-indigo-500/20 flex items-center justify-center mb-4 border border-indigo-500">
                          <User size={40} className="text-indigo-400" />
                        </div>
                        <h3 className="text-white font-bold text-lg">+34 665 112 233</h3>
                        <p className="text-indigo-400 text-sm mb-6">Llamando...</p>
                        <div className="flex gap-1 items-end h-8 mb-8">
                           {[1,2,3,4,5].map(i => (
                             <motion.div 
                               key={i}
                               animate={{ height: [10, 30, 10] }}
                               transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1 }}
                               className="w-1 bg-indigo-500 rounded-full"
                             />
                           ))}
                        </div>
                        <button onClick={() => setIsCalling(false)} className="p-4 rounded-full bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                          <Phone size={24} className="rotate-[135deg]" />
                        </button>
                     </div>
                   ) : (
                     <>
                        <div className="text-2xl text-white font-mono mb-8 tracking-widest">+34 ___ ___ ___</div>
                        <div className="grid grid-cols-3 gap-4 mb-8">
                          {[1,2,3,4,5,6,7,8,9, '*', 0, '#'].map((n) => (
                            <button key={n} className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold transition-colors">
                              {n}
                            </button>
                          ))}
                        </div>
                        <button onClick={() => setIsCalling(true)} className="w-full py-3 bg-green-500 rounded-xl text-white font-bold shadow-lg hover:bg-green-400 transition-colors flex items-center justify-center gap-2">
                           <Phone size={18} /> Llamar
                        </button>
                     </>
                   )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:scale-105 transition-transform border border-white/20 text-white relative z-50"
      >
        {isOpen ? <ChevronUp size={24} className="rotate-180" /> : <MessageCircle size={24} />}
        <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0f111a] animate-pulse"></div>
      </button>
    </div>
  );
};