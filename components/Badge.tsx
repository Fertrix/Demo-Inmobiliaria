import React from 'react';
import { LeadStatus, LeadUrgency, LeadIntent } from '../types';

interface BadgeProps {
  type: 'status' | 'urgency' | 'intent';
  value: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case LeadStatus.SIGNED: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case LeadStatus.IMMINENT: return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    case LeadStatus.PROPOSAL: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case LeadStatus.UPS_ELLING: return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    case LeadStatus.LOST: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default: return 'bg-gray-500/10 text-gray-400';
  }
};

const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case LeadUrgency.CRITICAL: return 'bg-red-500/10 text-red-500 border-red-500/20 animate-pulse';
    case LeadUrgency.MEDIUM: return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    case LeadUrgency.LOW: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    default: return 'bg-gray-500/10 text-gray-400';
  }
};

const getIntentColor = (intent: string) => {
  return 'bg-white/5 text-gray-300 border-white/10';
};

export const Badge: React.FC<BadgeProps> = ({ type, value }) => {
  let colorClass = '';
  
  if (type === 'status') colorClass = getStatusColor(value);
  else if (type === 'urgency') colorClass = getUrgencyColor(value);
  else colorClass = getIntentColor(value);

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass} backdrop-blur-sm whitespace-nowrap`}>
      {value}
    </span>
  );
};
