import React, { useState } from 'react';
import { LayoutDashboard, CheckCircle, XCircle, AlertTriangle, PieChart, Menu, Zap, ShieldAlert, FolderOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { LeadCategory } from '../types';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const [collapsed, setCollapsed] = useState(false); // Expanded by default for better visibility

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-indigo-400' },
    // Nueva pestaña "Cartera Global" (Todos menos spam)
    { id: 'all_leads', icon: FolderOpen, label: 'Cartera Global', color: 'text-blue-400' }, 
    // Renombrado: Approved -> Viables
    { id: LeadCategory.APPROVED, icon: CheckCircle, label: 'Viables', color: 'text-emerald-400' },
    // Renombrado: Suspended -> Complejos
    { id: LeadCategory.SUSPENDED, icon: AlertTriangle, label: 'Complejos', color: 'text-rose-400' },
    { id: LeadCategory.SPAM, icon: ShieldAlert, label: 'Spam', color: 'text-amber-400' },
    { id: 'analytics', icon: PieChart, label: 'Analytics', color: 'text-gray-400' },
  ];

  return (
    <motion.div 
      animate={{ width: collapsed ? '80px' : '240px' }}
      className="h-screen bg-[#0f111a]/80 backdrop-blur-xl border-r border-white/5 flex flex-col z-50 sticky top-0 flex-shrink-0 shadow-2xl"
    >
      <div className="p-5 flex items-center justify-between h-24">
        {!collapsed && (
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-tighter text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Artificially</span>
            <span className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase">Intelligence</span>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="p-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors">
          <Menu size={20} />
        </button>
      </div>

      <div className="flex-1 px-3 space-y-2 mt-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <div 
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-300 relative group overflow-hidden
                ${isActive ? 'bg-white/5 border border-white/5' : 'hover:bg-white/[0.02] border border-transparent'}`}
            >
              {/* Active Indicator Glow */}
              {isActive && <div className={`absolute left-0 top-0 w-[2px] h-full ${item.color.replace('text', 'bg')} shadow-[0_0_10px_currentColor]`}></div>}

              <item.icon size={20} className={`min-w-[20px] z-10 transition-colors ${isActive ? item.color : 'text-gray-500 group-hover:text-gray-300'}`} />
              
              {!collapsed && (
                <span className={`text-sm font-medium whitespace-nowrap z-10 transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                  {item.label}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className={`flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 ${collapsed ? 'justify-center' : ''}`}>
           <Zap size={18} className="text-yellow-400 min-w-[18px] drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]" />
           {!collapsed && (
             <div>
               <div className="text-xs font-bold text-white">Versión 2.1</div>
               <div className="text-[10px] text-gray-400">Conectado</div>
             </div>
           )}
        </div>
      </div>
    </motion.div>
  );
};