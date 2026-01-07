import React, { useState } from 'react';
import { RefreshCw, Loader2, WifiOff } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView'; 
import { LeadTable } from './components/LeadTable';
import { AIInsightPanel } from './components/AIInsightPanel';
import { LeadsProvider, useLeads } from './context/LeadsContext';
import { NewLeadModal } from './components/NewLeadModal';
import { Lead, LeadCategory } from './types';
import { AnalyticsView } from './components/AnalyticsView'; 
import { getCategoryColor } from './utils/formatters';

// --- MAIN CONTENT COMPONENT ---
const MainContent: React.FC = () => {
  // Default to Dashboard view
  const [activeTab, setActiveTab] = useState('dashboard');
  const { leads, loading, error, refreshLeads } = useLeads();
  
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);
  
  // Determine current category based on activeTab
  const isDashboard = activeTab === 'dashboard';
  const isAnalytics = activeTab === 'analytics';
  const isAllLeads = activeTab === 'all_leads';
  
  // Filter leads based on active Tab
  const displayedLeads = leads.filter(l => {
    if (isDashboard || isAnalytics) return true;
    if (isAllLeads) return l.category !== LeadCategory.SPAM; // Show everything except SPAM
    return l.category === activeTab;
  });

  // Dynamic Theme Color
  let themeColor = 'indigo';
  if (isAllLeads) themeColor = 'blue';
  else if (!isDashboard && !isAnalytics) themeColor = getCategoryColor(activeTab as LeadCategory);

  // --- LOADING / ERROR ---
  if (loading && leads.length === 0) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-transparent text-white flex-col gap-4">
        <Loader2 size={48} className="animate-spin text-indigo-500" />
        <h2 className="text-xl font-bold">Sincronizando Leads...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-transparent text-white flex-col gap-6 p-6 text-center">
        <WifiOff size={40} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-red-400">Error de Conexión</h2>
        <button onClick={() => refreshLeads()} className="px-6 py-3 bg-indigo-600 rounded-xl font-bold">Reintentar</button>
      </div>
    );
  }

  const handleSelectLead = (lead: Lead) => {
    setSelectedLead(lead);
    setIsPanelOpen(true);
  };

  // Helper for dynamic header title
  const getHeaderTitle = () => {
    if (isDashboard) return 'Dashboard General';
    if (isAnalytics) return 'Analytics Pro';
    if (isAllLeads) return 'Cartera Global';
    if (activeTab === LeadCategory.APPROVED) return 'Leads Viables';
    if (activeTab === LeadCategory.SUSPENDED) return 'Leads Complejos';
    return activeTab;
  };

  const getHeaderSubtitle = () => {
    if (isDashboard) return 'Visión 360º de la cartera';
    if (isAnalytics) return 'Métricas de rendimiento';
    if (isAllLeads) return `Total ${displayedLeads.length} leads activos (excluyendo spam)`;
    if (activeTab === LeadCategory.APPROVED) return 'Alta probabilidad de cierre';
    if (activeTab === LeadCategory.SUSPENDED) return 'Requieren seguimiento intensivo';
    return `${displayedLeads.length} registros filtrados`;
  };

  return (
    <div className="flex min-h-screen text-white selection:bg-indigo-500/30 overflow-hidden font-inter">
      
      <Sidebar activeTab={activeTab} onNavigate={setActiveTab} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Refined Ambient Background Glow */}
        <div className="fixed inset-0 z-0 pointer-events-none transition-colors duration-1000">
           {/* Top Left - Primary Glow */}
          <div className={`absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-${themeColor}-900/20 rounded-full blur-[120px] mix-blend-screen`}></div>
           {/* Bottom Right - Secondary Glow */}
          <div className={`absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px] mix-blend-screen`}></div>
        </div>

        {/* Header */}
        <header className="flex justify-between items-center px-8 py-6 border-b border-white/5 relative z-20 bg-transparent backdrop-blur-sm">
          <div>
              <h1 className="text-2xl font-bold tracking-tight text-white capitalize drop-shadow-lg">
                {getHeaderTitle()}
              </h1>
              <p className="text-sm text-gray-400 mt-1 font-medium">
                {getHeaderSubtitle()}
              </p>
          </div>

          <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                 {/* Status Indicator */}
                 <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-white/5 backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></span>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide">En vivo</span>
                 </div>
                 
                 <button onClick={() => refreshLeads()} className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all hover:rotate-180 duration-500" title="Recargar datos manualmente">
                    <RefreshCw size={20} />
                 </button>
              </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-8 scroll-smooth custom-scrollbar relative z-10">
          
          {isDashboard ? (
            <DashboardView onSelectLead={handleSelectLead} onNavigate={setActiveTab} />
          ) : isAnalytics ? (
            <AnalyticsView />
          ) : (
             <LeadTable leads={displayedLeads} onSelectLead={handleSelectLead} colorTheme={themeColor} />
          )}

        </div>
      </div>

      <AIInsightPanel lead={selectedLead} isOpen={isPanelOpen} onClose={() => setIsPanelOpen(false)} colorTheme={themeColor} />
      <NewLeadModal isOpen={isNewLeadModalOpen} onClose={() => setIsNewLeadModalOpen(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LeadsProvider>
      <MainContent />
    </LeadsProvider>
  );
};

export default App;