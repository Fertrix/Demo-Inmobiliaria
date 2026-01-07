import React from 'react';
import { CheckCircle, XCircle, ShieldAlert, DollarSign } from 'lucide-react';
import { useLeads } from '../context/LeadsContext';
import { formatCompactNumber } from '../utils/formatters';
import { LeadCategory } from '../types';

interface StatCardProps {
  title: string;
  value: string | number;
  subValue: string;
  icon: any;
  colorTheme: string; // 'emerald' | 'rose' | 'amber' | 'indigo'
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subValue, icon: Icon, colorTheme }) => {
  
  // Mapping for dynamic tailwind classes based on theme
  const themeMap: any = {
    emerald: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'group-hover:border-emerald-500/30', glow: 'group-hover:drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]' },
    rose: { text: 'text-rose-400', bg: 'bg-rose-500/10', border: 'group-hover:border-rose-500/30', glow: 'group-hover:drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]' },
    amber: { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'group-hover:border-amber-500/30', glow: 'group-hover:drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]' },
    indigo: { text: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'group-hover:border-indigo-500/30', glow: 'group-hover:drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]' },
  };

  const theme = themeMap[colorTheme] || themeMap.indigo;

  return (
    <div className={`relative overflow-hidden rounded-2xl p-6 group transition-all duration-300 border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent hover:bg-white/[0.05] ${theme.border} z-0 hover:z-10`}>
      
      {/* Background Glow Blob */}
      <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full ${theme.bg} blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
             <div className={`p-1.5 rounded-lg border border-white/5 bg-white/5 ${theme.text}`}>
               {/* Icon with Neon Glow on Hover */}
               <Icon size={18} className={`transition-all duration-300 transform group-hover:scale-110 ${theme.glow}`} />
             </div>
             <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 group-hover:text-gray-300 transition-colors">{title}</h3>
          </div>
          
          <div className="text-3xl font-bold text-white tracking-tight mb-1 group-hover:translate-x-1 transition-transform duration-300">
            {value}
          </div>
          
          <div className="text-[11px] font-medium text-gray-500 flex items-center gap-1">
             <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white/50 transition-colors"></span>
             {subValue}
          </div>
        </div>

        {/* Large Faded Icon in Background */}
        <div className={`absolute bottom-4 right-4 opacity-0 group-hover:opacity-10 -rotate-12 transform scale-150 transition-all duration-500 ${theme.text} pointer-events-none`}>
           <Icon size={60} />
        </div>
      </div>
    </div>
  );
};

export const DashboardStats: React.FC = () => {
  const { leads, loading } = useLeads();

  if (loading) return <div className="animate-pulse h-32 bg-white/5 rounded-2xl border border-white/5"></div>;

  const approved = leads.filter(l => l.category === LeadCategory.APPROVED);
  const suspended = leads.filter(l => l.category === LeadCategory.SUSPENDED);
  const spam = leads.filter(l => l.category === LeadCategory.SPAM);
  const totalValue = approved.reduce((acc, curr) => acc + curr.budget, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard 
        title="Aprobados" 
        value={approved.length} 
        subValue="Leads calificados" 
        icon={CheckCircle}
        colorTheme="emerald"
      />
      
      <StatCard 
        title="Suspendidos" 
        value={suspended.length} 
        subValue="No cumplen criterios" 
        icon={XCircle}
        colorTheme="rose"
      />

      <StatCard 
        title="Spam" 
        value={spam.length} 
        subValue="Filtrados por IA" 
        icon={ShieldAlert}
        colorTheme="amber"
      />
      
      <StatCard 
        title="Pipeline" 
        value={formatCompactNumber(totalValue) + ' €'} 
        subValue="Valor total activo" 
        icon={DollarSign}
        colorTheme="indigo"
      />
    </div>
  );
};