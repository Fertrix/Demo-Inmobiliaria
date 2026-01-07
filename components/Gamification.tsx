import React from 'react';
import { Trophy, Target, Crown, Zap } from 'lucide-react';

export const Gamification: React.FC = () => {
  const agents = [
    { name: 'Ana R.', score: 12400, deals: 5, avatar: 'bg-purple-500' },
    { name: 'Carlos M.', score: 9800, deals: 3, avatar: 'bg-indigo-500' },
    { name: 'Tú', score: 8500, deals: 2, avatar: 'bg-emerald-500', isMe: true },
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl border border-white/10 h-full relative overflow-hidden">
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h3 className="text-white font-bold flex items-center gap-2">
          <Trophy size={16} className="text-yellow-400" />
          Ranking Semanal
        </h3>
        <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-gray-300">Resetea en 2d</span>
      </div>

      <div className="space-y-3 relative z-10">
        {agents.map((agent, index) => (
          <div key={index} className={`flex items-center gap-3 p-2 rounded-lg ${agent.isMe ? 'bg-white/10 border border-white/10' : ''}`}>
             <div className="w-6 text-center font-bold text-gray-500 text-sm">#{index + 1}</div>
             <div className={`w-8 h-8 rounded-full ${agent.avatar} flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
                {index === 0 ? <Crown size={14} className="text-yellow-200" /> : agent.name.charAt(0)}
             </div>
             <div className="flex-1">
                <div className="text-xs font-medium text-white flex justify-between">
                  {agent.name}
                  <span className="text-indigo-300">{agent.deals} Cierres</span>
                </div>
                <div className="w-full h-1.5 bg-black/40 rounded-full mt-1 overflow-hidden">
                   <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${(agent.score / 15000) * 100}%` }}></div>
                </div>
             </div>
          </div>
        ))}
      </div>
      
      {/* Decorative */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl"></div>
    </div>
  );
};