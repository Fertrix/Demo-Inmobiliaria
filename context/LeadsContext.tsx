import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import { Lead, LeadCategory } from '../types';
import { fetchLeadsFromSheet } from '../services/sheetService';
import { generateId } from '../utils/formatters';

interface LeadsContextType {
  leads: Lead[];
  loading: boolean;
  error: string | null;
  refreshLeads: () => Promise<void>;
  addLead: (lead: Omit<Lead, 'id'>) => void;
  // Stats
  stats: {
    totalPipeline: number;
    approvedCount: number;
    suspendedCount: number;
  };
}

const LeadsContext = createContext<LeadsContextType | undefined>(undefined);

export const LeadsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Ref to track active requests and prevent overlap
  const isFetchingRef = useRef(false);

  const refreshLeads = async (isAutoRefresh = false) => {
    // Prevent overlapping requests if one is already in progress
    if (isFetchingRef.current) return;
    
    isFetchingRef.current = true;
    if (!isAutoRefresh) setLoading(true);
    setError(null);
    
    try {
      const data = await fetchLeadsFromSheet();
      setLeads(data);
    } catch (err) {
      console.error("Failed to load leads", err);
      // Only show error state if we have NO data. If it's an auto-refresh fail, keep old data.
      if (leads.length === 0) {
        setError("Error de conexión con Google Sheets.");
      }
    } finally {
      if (!isAutoRefresh) setLoading(false);
      isFetchingRef.current = false;
    }
  };

  useEffect(() => {
    // Initial Load
    refreshLeads();

    // Real-time Polling (Every 5 seconds instead of 30)
    // Faster updates without overloading thanks to isFetchingRef guard
    const intervalId = setInterval(() => {
      refreshLeads(true);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  const addLead = (leadData: Omit<Lead, 'id'>) => {
    // Just mock adding locally for now
    const newLead = { ...leadData, id: generateId() };
    setLeads(prev => [newLead, ...prev]);
  };

  const stats = {
    totalPipeline: leads.filter(l => l.category === LeadCategory.APPROVED).reduce((acc, curr) => acc + curr.budget, 0),
    approvedCount: leads.filter(l => l.category === LeadCategory.APPROVED).length,
    suspendedCount: leads.filter(l => l.category === LeadCategory.SUSPENDED).length
  };

  return (
    <LeadsContext.Provider value={{ 
      leads,
      loading,
      error,
      refreshLeads,
      addLead,
      stats
    }}>
      {children}
    </LeadsContext.Provider>
  );
};

export const useLeads = () => {
  const context = useContext(LeadsContext);
  if (context === undefined) {
    throw new Error('useLeads must be used within a LeadsProvider');
  }
  return context;
};