import React, { useMemo } from 'react';
import { Mail, Phone, FileText, CheckCircle, AlertTriangle, Clock, ArrowUpRight, MessageSquare, XCircle, ShieldAlert } from 'lucide-react';
import { Lead, LeadCategory } from '../types';

interface ActivityFeedProps {
  lead: Lead;
}

// Helper to generate fake history based on lead status
const generateMockHistory = (lead: Lead) => {
  const isApproved = lead.category === LeadCategory.APPROVED;
  const isSuspended = lead.category === LeadCategory.SUSPENDED;
  const isSpam = lead.category === LeadCategory.SPAM;

  // Common initial event
  const baseEvents = [
    {
      id: 1,
      type: 'entry',
      title: 'Lead Capturado',
      desc: `Ingreso vía formulario web (Fuente: Idealista).`,
      time: 'Hace 5 días',
      icon: ArrowUpRight,
      color: 'text-gray-400',
      bg: 'bg-white/5'
    }
  ];

  let specificEvents: any[] = [];

  if (isApproved) {
    specificEvents = [
      {
        id: 2,
        type: 'ai_analysis',
        title: 'Scoring IA Completado',
        desc: `Perfil validado. Probabilidad de cierre: ${lead.aiProbability || 85}%.`,
        time: 'Hace 5 días',
        icon: FileText,
        color: 'text-indigo-400',
        bg: 'bg-indigo-500/10'
      },
      {
        id: 3,
        type: 'email',
        title: 'Email Automático Enviado',
        desc: 'Asunto: "Selección de propiedades exclusivas en tu zona".',
        time: 'Hace 4 días',
        icon: Mail,
        color: 'text-blue-400',
        bg: 'bg-blue-500/10'
      },
      {
        id: 4,
        type: 'whatsapp',
        title: 'Interacción Detectada',
        desc: 'Cliente abrió el dossier y pasó 4 min revisando "Ático Centro".',
        time: 'Hace 2 días',
        icon: MessageSquare,
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10'
      },
      {
        id: 5,
        type: 'call',
        title: 'Llamada Saliente (IA Agent)',
        desc: 'Confirmada visita para la próxima semana. Tono: Interesado.',
        time: 'Hace 3 horas',
        icon: Phone,
        color: 'text-green-400',
        bg: 'bg-green-500/10'
      }
    ];
  } else if (isSuspended) {
    specificEvents = [
      {
        id: 2,
        type: 'ai_analysis',
        title: 'Alerta de Presupuesto',
        desc: `El presupuesto (${new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumSignificantDigits: 3 }).format(lead.budget)}) está un 20% por debajo de la media de la zona.`,
        time: 'Hace 4 días',
        icon: AlertTriangle,
        color: 'text-amber-400',
        bg: 'bg-amber-500/10'
      },
      {
        id: 3,
        type: 'email',
        title: 'Email de Seguimiento',
        desc: 'Solicitud de ampliación de zona o presupuesto. Sin respuesta.',
        time: 'Hace 3 días',
        icon: Mail,
        color: 'text-gray-400',
        bg: 'bg-white/5'
      },
      {
        id: 4,
        type: 'call',
        title: 'Intento de Llamada',
        desc: 'Buzón de voz. Sin retorno de llamada en 48h.',
        time: 'Ayer',
        icon: Phone,
        color: 'text-rose-400',
        bg: 'bg-rose-500/10'
      },
      {
        id: 5,
        type: 'status',
        title: 'Suspendido Automáticamente',
        desc: 'IA movió el lead a suspendido por falta de cualificación.',
        time: 'Hace 1 hora',
        icon: XCircle,
        color: 'text-red-400',
        bg: 'bg-red-500/10'
      }
    ];
  } else if (isSpam) {
    specificEvents = [
        {
        id: 2,
        type: 'security',
        title: 'Filtro de Seguridad',
        desc: 'Patrón de bot detectado en el origen de la IP.',
        time: 'Hace 5 días',
        icon: ShieldAlert,
        color: 'text-amber-400',
        bg: 'bg-amber-500/10'
      }
    ]
  }

  // Reverse to show newest first
  return [...baseEvents, ...specificEvents].reverse();
};

export const SmartResponse: React.FC<ActivityFeedProps> = ({ lead }) => {
  const history = useMemo(() => generateMockHistory(lead), [lead]);

  return (
    <div className="mt-4">
      {/* Timeline Container */}
      <div className="relative pl-4 space-y-6 before:content-[''] before:absolute before:left-[19px] before:top-2 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-white/10 before:to-transparent">
        
        {history.map((evt, index) => (
          <div key={evt.id} className="relative pl-8 group">
            {/* Icon Bubble */}
            <div className={`absolute left-0 w-10 h-10 rounded-full border border-[#0f111a] flex items-center justify-center ${evt.bg} z-10 shadow-lg ring-4 ring-[#0f111a]`}>
               <evt.icon size={16} className={evt.color} />
            </div>

            {/* Content Card */}
            <div className="glass-panel p-4 rounded-xl border border-white/5 hover:bg-white/[0.03] transition-colors relative overflow-hidden">
               {index === 0 && (
                 <div className="absolute top-0 right-0 px-2 py-0.5 bg-indigo-500/20 text-[10px] text-indigo-300 rounded-bl-lg font-bold">
                    ÚLTIMO
                 </div>
               )}
               
               <div className="flex justify-between items-start mb-1">
                 <h4 className={`text-sm font-bold ${evt.color === 'text-gray-400' ? 'text-gray-300' : 'text-white'}`}>
                    {evt.title}
                 </h4>
                 <span className="text-[10px] text-gray-500 font-mono whitespace-nowrap ml-2">
                    {evt.time}
                 </span>
               </div>
               
               <p className="text-xs text-gray-400 leading-relaxed">
                 {evt.desc}
               </p>
            </div>
          </div>
        ))}

      </div>

      <div className="mt-6 flex justify-center">
         <button className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
            <Clock size={12} />
            Ver todo el historial completo
         </button>
      </div>
    </div>
  );
};