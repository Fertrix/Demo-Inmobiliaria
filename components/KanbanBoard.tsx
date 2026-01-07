import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';
import { Badge } from './Badge';
import { motion } from 'framer-motion';
import { useLeads } from '../context/LeadsContext';
import { formatCurrency, getScoreColor } from '../utils/formatters';

interface KanbanBoardProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
}

const COLUMNS = Object.values(LeadStatus);

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ leads, onSelectLead }) => {
  const { updateLeadStatus } = useLeads();
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedLeadId(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = (e: React.DragEvent, status: LeadStatus) => {
    e.preventDefault();
    if (draggedLeadId) {
      updateLeadStatus(draggedLeadId, status);
      setDraggedLeadId(null);
    }
  };

  return (
    <div className="flex overflow-x-auto gap-4 pb-4 h-[650px] items-start">
      {COLUMNS.map((status) => {
        const columnLeads = leads.filter(l => l.status === status);
        
        return (
          <div 
            key={status} 
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, status)}
            className="min-w-[320px] w-[320px] flex flex-col glass-panel rounded-xl border border-white/5 h-full bg-black/20 transition-colors hover:bg-white/[0.02]"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-white/[0.02] flex justify-between items-center sticky top-0 backdrop-blur-md z-10 rounded-t-xl">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${status === LeadStatus.IMMINENT ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-gray-500'}`}></div>
                <h3 className="font-semibold text-sm text-gray-200">{status}</h3>
              </div>
              <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-gray-400 font-mono">{columnLeads.length}</span>
            </div>

            {/* Cards Container */}
            <div className="p-3 overflow-y-auto space-y-3 flex-1 custom-scrollbar">
              {columnLeads.map((lead) => (
                <div
                  key={lead.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, lead.id)}
                  onClick={() => onSelectLead(lead)}
                  className="p-4 rounded-xl bg-[#181b25] border border-white/5 hover:border-indigo-500/30 hover:shadow-[0_0_15px_rgba(99,102,241,0.1)] transition-all cursor-grab active:cursor-grabbing group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-2 relative z-10">
                    <span className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">{lead.name}</span>
                    {lead.urgency === 'Crítica' && <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_5px_red]"></div>}
                  </div>
                  
                  <div className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">{lead.summary}</div>
                  
                  <div className="flex justify-between items-end relative z-10">
                    <span className="font-mono text-emerald-400 font-medium text-sm">
                      {formatCurrency(lead.budget)}
                    </span>
                    <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${getScoreColor(lead.leadScore)}`}>
                       <span>AI</span>
                       <span>{lead.leadScore}</span>
                    </div>
                  </div>
                  
                  {/* Subtle progress bar at bottom */}
                  <div className="absolute bottom-0 left-0 h-0.5 bg-gray-800 w-full">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-600 to-purple-600" 
                      style={{ width: `${lead.aiProbability}%` }}
                    />
                  </div>
                </div>
              ))}
              
              {columnLeads.length === 0 && (
                <div className="h-32 flex items-center justify-center text-gray-600 text-xs border-2 border-dashed border-white/5 rounded-xl mx-2">
                  Arrastra leads aquí
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};