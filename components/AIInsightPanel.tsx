import React from 'react';
import { motion } from 'framer-motion';
import { X, Brain, MessageSquare, MapPin, Activity, Phone, MessageCircle } from 'lucide-react';
import { Lead } from '../types';
import { SmartResponse } from './SmartResponse';
import { getQualityColor } from '../utils/formatters';

interface AIInsightPanelProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  colorTheme: string;
}

export const AIInsightPanel: React.FC<AIInsightPanelProps> = ({ lead, isOpen, onClose, colorTheme }) => {
  if (!lead) return null;

  const handleWhatsApp = () => {
     if (lead.phone) {
         // Cleanup phone number for URL (remove spaces, etc)
         const cleanPhone = lead.phone.replace(/[^0-9+]/g, '');
         window.open(`https://wa.me/${cleanPhone}`, '_blank');
     }
  };

  return (
    <>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      <motion.div
        className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-[#0f111a] border-l border-white/10 z-50 shadow-2xl flex flex-col"
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Header */}
        <div className="px-8 py-6 border-b border-white/10 flex justify-between items-start bg-[#0f111a]/90 backdrop-blur-md sticky top-0 z-20">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight mb-1">{lead.name}</h2>
            <div className="flex items-center gap-3 text-sm mb-3">
                <span className="text-gray-400 font-mono">{lead.email}</span>
                {lead.phone && (
                    <>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-400 font-mono">{lead.phone}</span>
                    </>
                )}
            </div>
            <div className={`text-xs text-${colorTheme}-400 font-bold uppercase tracking-wider flex items-center gap-2 bg-${colorTheme}-500/10 px-2 py-1 rounded w-fit`}>
               {lead.category} • {lead.operation}
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors bg-white/5 border border-white/5">
            <X className="text-gray-400" size={20} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-[#0a0c10] custom-scrollbar space-y-6">
          
          {/* Quick Actions */}
          {lead.phone && (
            <div className="flex gap-3">
               <button 
                 onClick={handleWhatsApp}
                 className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
               >
                   <MessageCircle size={18} />
                   Contactar WhatsApp
               </button>
            </div>
          )}

          {/* Quality Score */}
          <div className="glass-panel p-6 rounded-2xl border-white/5 relative overflow-hidden flex items-center gap-6">
            <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center text-2xl font-bold ${getQualityColor(lead.quality)}`}>
              {lead.quality}
            </div>
            <div>
              <div className="text-gray-400 text-xs uppercase font-bold mb-1">Calidad del Lead</div>
              <p className="text-sm text-gray-300">Puntuación basada en presupuesto y datos de contacto.</p>
            </div>
          </div>

          {/* AI Summary */}
          <div className="bg-[#181b25] p-5 rounded-2xl border border-white/5">
            <div className="flex items-center gap-2 mb-3 text-indigo-400">
               <Brain size={18} />
               <h3 className="font-bold text-sm">Resumen IA</h3>
            </div>
            <p className="text-white text-sm leading-relaxed">{lead.aiSummary || "Sin resumen disponible."}</p>
          </div>

          {/* Original Message */}
          <div className="bg-[#181b25] p-5 rounded-2xl border border-white/5">
            <div className="flex items-center gap-2 mb-3 text-gray-400">
               <MessageSquare size={18} />
               <h3 className="font-bold text-sm">Mensaje Original</h3>
            </div>
            <p className="text-gray-300 text-sm italic border-l-2 border-white/10 pl-4 py-1">
              "{lead.originalMessage || "Sin mensaje."}"
            </p>
          </div>

          {/* Location & Budget */}
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-gray-400 mb-2 text-xs uppercase font-bold">
                   <MapPin size={14} /> Zona
                </div>
                <div className="text-white font-medium">{lead.zone}</div>
             </div>
             <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="text-gray-400 mb-2 text-xs uppercase font-bold">Presupuesto</div>
                <div className="text-white font-mono font-medium">{new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(lead.budget)}</div>
             </div>
          </div>

          {/* Activity Timeline (Formerly Smart Response) */}
          <div className="pt-4 border-t border-white/10">
             <div className="flex items-center gap-2 mb-4">
                <Activity size={16} className="text-indigo-400" />
                <h3 className="text-sm font-bold text-white">Actividad Reciente & Seguimiento IA</h3>
             </div>
             <SmartResponse lead={lead} />
          </div>

        </div>
      </motion.div>
    </>
  );
};