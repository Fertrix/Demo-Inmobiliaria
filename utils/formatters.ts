import { LeadCategory } from '../types';

export const formatCurrency = (value: number | undefined | null) => {
  if (value === undefined || value === null) return '0 €';
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatCompactNumber = (number: number) => {
  return new Intl.NumberFormat('es-ES', { notation: "compact", compactDisplay: "short" }).format(number);
};

export const getCategoryColor = (category: LeadCategory) => {
  switch (category) {
    case LeadCategory.APPROVED: return 'emerald';
    case LeadCategory.SUSPENDED: return 'rose'; // Red-ish
    case LeadCategory.SPAM: return 'amber'; // Yellow/Orange
    default: return 'indigo';
  }
};

export const getQualityColor = (quality: number) => {
  if (quality >= 8) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
  if (quality >= 5) return 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10';
  return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
};

export const getScoreColor = (score: number | undefined) => {
  if (score === undefined) return 'border-gray-500 text-gray-500';
  if (score >= 80) return 'border-emerald-500 text-emerald-400';
  if (score >= 50) return 'border-indigo-500 text-indigo-400';
  return 'border-amber-500 text-amber-400';
};

export const generateId = () => {
  return 'L-' + Math.random().toString(36).substr(2, 9).toUpperCase();
};