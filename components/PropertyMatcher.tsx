import React from 'react';
import { MOCK_PROPERTIES } from '../constants';
import { Lead } from '../types';
import { Check, FileText, Send } from 'lucide-react';

interface PropertyMatcherProps {
  lead: Lead;
}

export const PropertyMatcher: React.FC<PropertyMatcherProps> = ({ lead }) => {
  return (
    <div className="space-y-4">
      {MOCK_PROPERTIES.map((prop) => (
        <div key={prop.id} className="glass-panel p-3 rounded-xl border border-white/5 hover:border-indigo-500/30 transition-all flex gap-4 group">
          <div className="w-24 h-24 rounded-lg overflow-hidden relative flex-shrink-0">
             <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
             <div className="absolute top-1 right-1 bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
               {prop.matchScore}% Match
             </div>
          </div>
          
          <div className="flex-1 flex flex-col justify-between">
             <div>
               <h4 className="text-white font-medium text-sm leading-tight mb-1">{prop.title}</h4>
               <p className="text-xs text-gray-400 mb-2">{prop.location}</p>
               <div className="flex gap-2">
                 {prop.features.map((f, i) => (
                   <span key={i} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-300 border border-white/5">{f}</span>
                 ))}
               </div>
             </div>
             
             <div className="flex justify-between items-end mt-2">
               <span className="font-mono text-white font-bold">{new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(prop.price)}</span>
               <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 bg-white/10 hover:bg-indigo-600 rounded-lg text-white transition-colors" title="Generar PDF">
                    <FileText size={14} />
                  </button>
                  <button className="p-1.5 bg-white/10 hover:bg-emerald-600 rounded-lg text-white transition-colors" title="Enviar al cliente">
                    <Send size={14} />
                  </button>
               </div>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};