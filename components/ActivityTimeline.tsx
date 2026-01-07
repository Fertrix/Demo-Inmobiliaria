import React from 'react';
import { Mail, Phone, FileText, CheckCircle, AlertCircle } from 'lucide-react';

export const ActivityTimeline: React.FC = () => {
  const events = [
    { type: 'ai_alert', text: 'Urgencia detectada por AI', time: 'Hace 10 min', icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { type: 'email', text: 'Email de seguimiento enviado', time: 'Hace 2h', icon: Mail, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { type: 'call', text: 'Llamada saliente (3m 24s)', time: 'Ayer, 10:00', icon: Phone, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { type: 'status_change', text: 'Estado cambiado a "Propuesta"', time: '24 Oct', icon: CheckCircle, color: 'text-gray-400', bg: 'bg-white/5' },
  ];

  return (
    <div className="relative pl-4 space-y-6 before:content-[''] before:absolute before:left-[19px] before:top-2 before:bottom-0 before:w-[1px] before:bg-white/10">
      {events.map((evt, i) => (
        <div key={i} className="relative pl-8 group">
          <div className={`absolute left-0 w-10 h-10 rounded-full border border-[#0f111a] flex items-center justify-center ${evt.bg} z-10`}>
             <evt.icon size={16} className={evt.color} />
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-3 rounded-xl hover:bg-white/5 transition-colors">
            <div className="text-sm text-gray-200 font-medium">{evt.text}</div>
            <div className="text-xs text-gray-500 font-mono mt-1">{evt.time}</div>
          </div>
        </div>
      ))}
      <button className="ml-8 text-xs text-indigo-400 hover:text-indigo-300 font-medium">Ver todo el historial...</button>
    </div>
  );
};