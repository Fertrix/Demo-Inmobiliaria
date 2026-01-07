import React from 'react';
import { useLeads } from '../context/LeadsContext';
import { LeadCategory, LeadIntent } from '../types';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  ScatterChart, Scatter, ZAxis, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Cell 
} from 'recharts';
import { TrendingUp, Users, Target, DollarSign, Brain } from 'lucide-react';
import { formatCompactNumber } from '../utils/formatters';

const KpiCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-[#181b25]/50 border border-white/5 p-6 rounded-xl">
     <div className="flex justify-between items-start mb-2">
       <div>
         <div className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">{title}</div>
         <div className="text-2xl font-bold text-white tracking-tight">{value}</div>
       </div>
       <div className={`p-2 rounded-lg ${color.replace('text', 'bg')}/10`}>
         <Icon className={color} size={20} />
       </div>
     </div>
     <div className="text-[11px] text-gray-500">{subtext}</div>
  </div>
);

export const AnalyticsView: React.FC = () => {
  const { leads } = useLeads();
  const approvedLeads = leads.filter(l => l.category === LeadCategory.APPROVED);

  // Data Logic
  const totalValue = approvedLeads.reduce((acc, curr) => acc + curr.budget, 0);
  const avgTicket = approvedLeads.length > 0 ? totalValue / approvedLeads.length : 0;
  const conversionRate = leads.length > 0 ? (approvedLeads.length / leads.length) * 100 : 0;
  
  const scatterData = approvedLeads.map(l => ({
    x: l.budget,
    y: l.quality,
    z: 1,
    name: l.name || l.email
  }));

  const avgQuality = approvedLeads.reduce((acc, l) => acc + l.quality, 0) / (approvedLeads.length || 1);
  const highBudgetCount = approvedLeads.filter(l => l.budget > 500000).length;
  const buyIntentCount = approvedLeads.filter(l => l.operation === LeadIntent.BUY).length;

  const radarData = [
    { subject: 'CALIDAD', A: (avgQuality / 10) * 100, fullMark: 100 },
    { subject: 'PRESUPUESTO', A: (highBudgetCount / approvedLeads.length) * 100, fullMark: 100 },
    { subject: 'INTENCIÓN', A: (buyIntentCount / approvedLeads.length) * 100, fullMark: 100 },
    { subject: 'IA SCORE', A: 85, fullMark: 100 }, 
    { subject: 'VERIFICADO', A: 60, fullMark: 100 }, 
  ];

  const trendData = approvedLeads.slice(0, 20).map((l, i) => ({
    name: `L${i}`,
    value: l.budget,
    cumulative: approvedLeads.slice(0, i+1).reduce((sum, curr) => sum + curr.budget, 0)
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0f111a] border border-white/10 p-2 rounded shadow-lg">
           <p className="text-white text-[10px] font-bold mb-1 uppercase tracking-wider">{payload[0].payload.name || label}</p>
           {payload.map((p: any, i: number) => (
             <div key={i} className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 bg-current" style={{ color: p.color }}></div>
               <p className="text-white text-xs font-mono">
                 {p.name === 'CALIDAD' ? p.value : formatCompactNumber(p.value)}
               </p>
             </div>
           ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between mb-2">
        <div>
           <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
             Analytics
           </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <KpiCard title="Pipeline Total" value={formatCompactNumber(totalValue) + '€'} subtext="Activo" icon={DollarSign} color="text-indigo-400" />
         <KpiCard title="Ticket Medio" value={formatCompactNumber(avgTicket) + '€'} subtext="Avg." icon={Target} color="text-emerald-400" />
         <KpiCard title="Conversión" value={conversionRate.toFixed(1) + '%'} subtext="Ratio" icon={TrendingUp} color="text-amber-400" />
         <KpiCard title="Precisión IA" value="94%" subtext="Score" icon={Brain} color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
         
         {/* Scatter: Matrix Style */}
         <div className="lg:col-span-2 bg-[#181b25]/50 border border-white/5 rounded-xl p-6">
            <h3 className="text-emerald-400 text-xs uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
               Calidad vs Presupuesto
            </h3>
            <div className="w-full h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                 <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                   <XAxis 
                     type="number" 
                     dataKey="x" 
                     tick={{fill: '#666', fontSize: 10}} 
                     tickFormatter={(val) => formatCompactNumber(val)} 
                     axisLine={false}
                     tickLine={false}
                   />
                   <YAxis 
                     type="number" 
                     dataKey="y" 
                     domain={[0, 10]} 
                     tick={{fill: '#666', fontSize: 10}} 
                     axisLine={false}
                     tickLine={false}
                   />
                   <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
                   <Scatter name="Leads" data={scatterData} fill="#10b981">
                      {scatterData.map((entry, index) => (
                        <Cell 
                           key={`cell-${index}`} 
                           fill={entry.y > 7 ? '#10b981' : entry.y > 4 ? '#6366f1' : '#f43f5e'} 
                        />
                      ))}
                   </Scatter>
                 </ScatterChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Radar: Simple Style */}
         <div className="bg-[#181b25]/50 border border-white/5 rounded-xl p-6 flex flex-col items-center">
            <h3 className="text-purple-400 text-xs uppercase tracking-widest font-bold mb-2 w-full text-left">
               Perfil Radar
            </h3>
            <div className="flex-1 w-full min-h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                   <PolarGrid stroke="#333" />
                   <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10, fontWeight: 'bold' }} />
                   <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                   <Radar 
                      name="Cartera" 
                      dataKey="A" 
                      stroke="#a855f7" 
                      strokeWidth={2} 
                      fill="#a855f7" 
                      fillOpacity={0.4}
                   />
                   <Tooltip content={<CustomTooltip />} />
                 </RadarChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* Trend: Clean Area */}
      <div className="bg-[#181b25]/50 border border-white/5 rounded-xl p-6 h-[380px]">
          <h3 className="text-emerald-400 text-xs uppercase tracking-widest font-bold mb-6">
             Crecimiento Acumulado
          </h3>
          <div className="w-full h-[280px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                 <defs>
                   <linearGradient id="simpleArea" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <XAxis dataKey="name" hide />
                 <YAxis 
                    tick={{fill: '#666', fontSize: 10}} 
                    tickFormatter={(val) => formatCompactNumber(val)} 
                    axisLine={false}
                    tickLine={false}
                 />
                 <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                 <Tooltip content={<CustomTooltip />} />
                 <Area 
                    type="monotone" 
                    dataKey="cumulative" 
                    stroke="#10b981" 
                    strokeWidth={2} 
                    fillOpacity={1} 
                    fill="url(#simpleArea)" 
                    animationDuration={1500}
                 />
               </AreaChart>
             </ResponsiveContainer>
          </div>
      </div>

    </div>
  );
};