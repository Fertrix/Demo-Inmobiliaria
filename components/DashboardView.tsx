import React from 'react';
import { DashboardStats } from './DashboardStats';
import { useLeads } from '../context/LeadsContext';
import { LeadCategory } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { Activity, PieChart as PieIcon, TrendingUp, Users } from 'lucide-react';
import { LeadTable } from './LeadTable';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, icon: Icon }: any) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="p-2 rounded bg-indigo-500/20 text-indigo-400">
      <Icon size={18} />
    </div>
    <h3 className="font-bold text-white text-base uppercase tracking-wider">{title}</h3>
  </div>
);

interface DashboardViewProps {
  onSelectLead: (l: any) => void;
  onNavigate: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onSelectLead, onNavigate }) => {
  const { leads, stats } = useLeads();

  // Flat Neon Colors
  const COLORS = {
    approved: '#10b981', // Emerald
    suspended: '#f43f5e', // Rose
    spam: '#f59e0b',     // Amber
    budgetTop: '#6366f1', // Indigo
    budget: '#4f46e5'     // Indigo darker
  };

  const categoryData = [
    { name: 'Aprobados', value: stats.approvedCount, color: COLORS.approved }, 
    { name: 'Suspendidos', value: stats.suspendedCount, color: COLORS.suspended },
    { name: 'Spam', value: leads.filter(l => l.category === LeadCategory.SPAM).length, color: COLORS.spam }
  ];

  const budgetData = leads
    .filter(l => l.category === LeadCategory.APPROVED)
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 5)
    .map(l => ({
      name: l.name.length > 15 ? l.name.substring(0, 15) + '...' : l.name,
      fullName: l.name,
      email: l.email,
      budget: l.budget,
    }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0f111a] border border-white/10 p-2 rounded shadow-xl">
          <p className="text-white font-bold text-xs mb-1">{payload[0].payload.fullName || payload[0].name}</p>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: payload[0].fill || payload[0].color }}></div>
             <p className="text-gray-300 text-xs font-mono">
               {typeof payload[0].value === 'number' && payload[0].value > 1000 
                  ? new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(payload[0].value)
                  : payload[0].value
               }
             </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "tween", ease: "easeOut", duration: 0.3 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 pb-20"
    >
      <motion.div variants={item}>
        <DashboardStats />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Simple Donut Chart */}
          <motion.div variants={item} className="bg-[#181b25]/50 border border-white/5 rounded-xl p-6 relative">
             <SectionHeader title="Distribución" icon={PieIcon} />
             <div className="h-[250px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36} 
                      iconType="circle" 
                      iconSize={8}
                      formatter={(value) => <span className="text-gray-400 text-xs ml-1">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                    <div className="text-4xl font-bold text-white tracking-tighter">{leads.length}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Total</div>
                </div>
             </div>
          </motion.div>

          {/* Simple Bar Chart */}
          <motion.div variants={item} className="lg:col-span-2 bg-[#181b25]/50 border border-white/5 rounded-xl p-6">
             <div className="flex justify-between items-center mb-2">
                <SectionHeader title="Oportunidades Top" icon={TrendingUp} />
             </div>
             
             <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={budgetData} 
                    layout="vertical" 
                    margin={{ top: 0, right: 0, left: 0, bottom: 0 }} 
                    barSize={20}
                  >
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={120} 
                      tick={{ fill: '#9ca3af', fontSize: 11 }} 
                      interval={0}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                    <Bar 
                      dataKey="budget" 
                      radius={[0, 4, 4, 0]}
                    > 
                      {budgetData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#6366f1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <motion.div variants={item} className="lg:col-span-2 space-y-4">
           <div className="flex items-center justify-between">
              <SectionHeader title="Últimos Aprobados" icon={Users} />
              <button 
                onClick={() => onNavigate(LeadCategory.APPROVED)}
                className="text-xs text-indigo-400 hover:text-white transition-colors uppercase tracking-wider font-bold"
              >
                Ver todos
              </button>
           </div>
           <LeadTable 
             leads={leads.filter(l => l.category === LeadCategory.APPROVED).slice(0, 5)} 
             onSelectLead={onSelectLead} 
             colorTheme="emerald" 
             compact
           />
         </motion.div>
         
         <motion.div variants={item}>
            <div className="bg-[#181b25]/50 border border-white/5 rounded-xl p-6 h-full">
              <SectionHeader title="Spam Reciente" icon={Activity} />
              
              <div className="flex items-end justify-between mb-6">
                 <div>
                    <span className="block text-gray-400 text-xs font-medium mb-1">Total Interceptados</span>
                    <span className="text-3xl font-bold text-white">{leads.filter(l => l.category === LeadCategory.SPAM).length}</span>
                 </div>
              </div>

              <div className="space-y-2">
                 {leads.filter(l => l.category === LeadCategory.SPAM).slice(0, 4).map(spam => (
                    <div key={spam.id} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                       <div className="flex flex-col truncate max-w-[150px]">
                           <span className="text-gray-200 text-sm truncate">{spam.name}</span>
                           <span className="text-[10px] text-gray-500 truncate">{spam.email}</span>
                       </div>
                       <span className="text-[10px] bg-red-500/10 text-red-400 px-2 py-1 rounded">Blocked</span>
                    </div>
                 ))}
                 {leads.filter(l => l.category === LeadCategory.SPAM).length === 0 && (
                   <div className="text-center text-gray-500 text-xs py-4">Sin actividad de spam reciente</div>
                 )}
              </div>
           </div>
         </motion.div>
      </div>
    </motion.div>
  );
};