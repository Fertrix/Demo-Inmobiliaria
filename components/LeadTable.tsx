import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lead, LeadIntent } from '../types';
import { ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Filter, Calendar, DollarSign, Search, X, ChevronDown, Check, Layers, Phone } from 'lucide-react';
import { formatCurrency, getQualityColor, formatCompactNumber } from '../utils/formatters';

interface LeadTableProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  colorTheme: string; 
  compact?: boolean;
}

type SortField = 'date' | 'budget' | 'quality' | 'name' | 'phone';
type SortDirection = 'asc' | 'desc';

// --- ANIMATED CELL WRAPPER ---
// Only animates if the content changes
const AnimatedCell = ({ children, className }: { children?: React.ReactNode, className?: string }) => {
  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={children ? String(children) : 'empty'} // Key change triggers animation
          initial={{ opacity: 0, y: -4, filter: 'blur(2px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 4, filter: 'blur(2px)' }}
          transition={{ duration: 0.2 }}
          className="inline-block whitespace-nowrap"
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

// --- CUSTOM DATE MENU COMPONENT ---
const DateFilterMenu = ({ dateStart, dateEnd, setDateStart, setDateEnd }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const hasValue = dateStart || dateEnd;
  const label = hasValue 
    ? `${dateStart ? new Date(dateStart).toLocaleDateString('es-ES', {month:'short', day:'numeric'}) : 'Inicio'} - ${dateEnd ? new Date(dateEnd).toLocaleDateString('es-ES', {month:'short', day:'numeric'}) : 'Fin'}` 
    : 'Todo el periodo';

  return (
    <div className="space-y-1 relative" ref={menuRef}>
      <label className="text-[10px] uppercase font-bold text-gray-500 flex items-center gap-1">
        <Calendar size={10}/> Fecha Registro
      </label>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-black/20 border rounded-lg px-3 py-2 text-xs text-left flex items-center justify-between transition-colors outline-none relative z-10
          ${isOpen ? 'border-indigo-500 ring-1 ring-indigo-500/50' : 'border-white/10 hover:bg-white/5'}
          ${hasValue ? 'text-white' : 'text-gray-500'}
        `}
      >
        <span className="truncate">{label}</span>
        <ChevronDown size={14} className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* DROPDOWN MENU - Z-Index 100 to ensure it floats above table */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full left-0 w-[240px] mt-2 bg-[#181b25] border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] p-4 z-[100] flex flex-col gap-4 ring-1 ring-white/5"
          >
             <div>
                <span className="text-[10px] uppercase font-bold text-gray-500 mb-1.5 block">Desde</span>
                <input 
                  type="date" 
                  value={dateStart} 
                  onChange={e => setDateStart(e.target.value)} 
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white outline-none focus:border-indigo-500" 
                />
             </div>
             <div>
                <span className="text-[10px] uppercase font-bold text-gray-500 mb-1.5 block">Hasta</span>
                <input 
                  type="date" 
                  value={dateEnd} 
                  onChange={e => setDateEnd(e.target.value)} 
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white outline-none focus:border-indigo-500" 
                />
             </div>
             
             <div className="flex justify-end pt-2 border-t border-white/5">
                <button 
                  onClick={() => { setDateStart(''); setDateEnd(''); setIsOpen(false); }}
                  className="text-[10px] text-red-400 hover:text-red-300 mr-auto flex items-center gap-1"
                >
                  <X size={10} /> Borrar
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                >
                  <Check size={12} /> Listo
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- CUSTOM OPERATION MENU COMPONENT ---
const OperationFilterMenu = ({ value, onChange }: { value: string, onChange: (val: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const options = ['all', ...Object.values(LeadIntent)];
  const label = value === 'all' ? 'Todas' : value;

  return (
    <div className="space-y-1 relative" ref={menuRef}>
      <label className="text-[10px] uppercase font-bold text-gray-500 flex items-center gap-1">
        <Layers size={10}/> Operación
      </label>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-black/20 border rounded-lg px-3 py-2 text-xs text-left flex items-center justify-between transition-colors outline-none relative z-10
          ${isOpen ? 'border-indigo-500 ring-1 ring-indigo-500/50' : 'border-white/10 hover:bg-white/5'}
          ${value !== 'all' ? 'text-white' : 'text-gray-500'}
        `}
      >
        <span className="truncate">{label}</span>
        <ChevronDown size={14} className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* DROPDOWN MENU - Z-Index 100 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full left-0 w-full mt-2 bg-[#181b25] border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] p-1 z-[100] flex flex-col gap-1 max-h-[250px] overflow-y-auto custom-scrollbar ring-1 ring-white/5"
          >
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => { onChange(opt); setIsOpen(false); }}
                className={`text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between
                  ${value === opt ? 'bg-indigo-500/20 text-indigo-300' : 'text-gray-400 hover:bg-white/5 hover:text-white'}
                `}
              >
                {opt === 'all' ? 'Todas' : opt}
                {value === opt && <Check size={12} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


export const LeadTable: React.FC<LeadTableProps> = ({ leads, onSelectLead, colorTheme, compact = false }) => {
  // Sorting State
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  // Filter State
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [operationFilter, setOperationFilter] = useState<string>('all');

  // Map sort keys to actual Lead object keys
  const fieldMap: Record<SortField, keyof Lead> = {
    date: 'date',
    budget: 'budget',
    quality: 'quality',
    name: 'name',
    phone: 'phone'
  };

  // --- FILTERING LOGIC ---
  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      // 1. Text Search (Includes Smart Phone Search)
      const query = searchQuery.toLowerCase();
      const queryClean = query.replace(/[\s\-\(\)\+]/g, ''); // aggressive clean for phone matching
      
      const nameMatch = lead.name.toLowerCase().includes(query);
      const emailMatch = lead.email.toLowerCase().includes(query);
      const zoneMatch = lead.zone.toLowerCase().includes(query);
      
      // Smart phone check: checks clean version (digits only) and raw version
      const leadPhoneRaw = lead.phone ? lead.phone.toLowerCase() : '';
      const leadPhoneClean = lead.phone ? lead.phone.replace(/[\s\-\(\)\+]/g, '') : '';
      
      const phoneMatch = 
        leadPhoneRaw.includes(query) || 
        (queryClean.length > 2 && leadPhoneClean.includes(queryClean));

      const matchesText = nameMatch || emailMatch || zoneMatch || phoneMatch;

      if (!matchesText) return false;

      // 2. Budget Range
      if (minBudget && lead.budget < parseFloat(minBudget)) return false;
      if (maxBudget && lead.budget > parseFloat(maxBudget)) return false;

      // 3. Date Range
      if (dateStart && lead.date < dateStart) return false;
      if (dateEnd && lead.date > dateEnd) return false;

      // 4. Operation
      if (operationFilter !== 'all' && lead.operation !== operationFilter) return false;

      return true;
    });
  }, [leads, searchQuery, minBudget, maxBudget, dateStart, dateEnd, operationFilter]);

  // --- SORTING LOGIC ---
  const sortedLeads = useMemo(() => {
    return [...filteredLeads].sort((a, b) => {
      let valA: any = a[fieldMap[sortField] as keyof Lead];
      let valB: any = b[fieldMap[sortField] as keyof Lead];

      // Handle undefined
      if (!valA) valA = '';
      if (!valB) valB = '';

      // Handle strings
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredLeads, sortField, sortDirection, fieldMap]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setMinBudget('');
    setMaxBudget('');
    setDateStart('');
    setDateEnd('');
    setOperationFilter('all');
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown size={12} className="opacity-30 group-hover:opacity-100 transition-opacity" />;
    return sortDirection === 'asc' ? <ArrowUp size={12} className="text-white" /> : <ArrowDown size={12} className="text-white" />;
  };

  const headerClass = `text-${colorTheme}-400`;
  const activeFilterCount = [searchQuery, minBudget, maxBudget, dateStart, dateEnd, operationFilter !== 'all'].filter(Boolean).length;

  // --- COMPACT MODE (DASHBOARD) ---
  if (compact) {
    return (
      <div className="w-full glass-panel rounded-2xl overflow-hidden border border-white/5">
         <table className="w-full text-left border-collapse">
            <thead>
               <tr className="border-b border-white/5 bg-white/[0.02] text-gray-500 text-[10px] uppercase tracking-wider">
                  <th className="py-3 pl-4 font-semibold">Cliente</th>
                  <th className="py-3 text-right font-semibold">Presupuesto</th>
                  <th className="py-3 text-center pr-4 font-semibold">Calidad</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
               {leads.slice(0, 5).map((lead) => (
                  <tr 
                    key={lead.id} 
                    onClick={() => onSelectLead(lead)}
                    className="group hover:bg-white/5 cursor-pointer transition-colors text-xs"
                  >
                     <td className="py-3 pl-4 truncate max-w-[150px] font-medium transition-colors">
                        <div className="text-gray-200 group-hover:text-white">{lead.name}</div>
                        <div className="text-[10px] text-gray-500 truncate">{lead.email}</div>
                     </td>
                     <td className="py-3 text-right font-mono text-gray-400 group-hover:text-emerald-400 transition-colors">
                       <AnimatedCell>{formatCompactNumber(lead.budget)}€</AnimatedCell>
                     </td>
                     <td className="py-3 text-center pr-4">
                        <span className={`inline-block px-1.5 py-0.5 rounded ${getQualityColor(lead.quality)} text-[10px] border border-transparent group-hover:border-white/10`}>{lead.quality}</span>
                     </td>
                  </tr>
               ))}
               {leads.length === 0 && (
                 <tr><td colSpan={3} className="py-4 text-center text-gray-600 text-xs">Sin datos recientes</td></tr>
               )}
            </tbody>
         </table>
      </div>
    );
  }

  // --- FULL TABLE MODE ---
  return (
    <div className="flex flex-col gap-4 relative">
      {/* FILTER TOOLBAR */}
      <div className="flex items-center justify-between relative z-50">
         <div className="flex items-center gap-2">
           <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Buscar cliente, tlf, email..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#181b25] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white w-64 focus:outline-none focus:border-indigo-500/50 transition-all shadow-lg"
              />
           </div>
           
           <button 
             onClick={() => setShowFilters(!showFilters)}
             className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-sm font-medium ${showFilters || activeFilterCount > 0 ? `bg-${colorTheme}-500/10 border-${colorTheme}-500/30 text-${colorTheme}-400` : 'bg-[#181b25] border-white/10 text-gray-400 hover:bg-white/5'}`}
           >
              <Filter size={16} />
              Filtros
              {activeFilterCount > 0 && (
                <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-${colorTheme}-500 text-white`}>{activeFilterCount}</span>
              )}
           </button>
           
           {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="text-xs text-gray-500 hover:text-white flex items-center gap-1 transition-colors">
                 <X size={12} /> Limpiar
              </button>
           )}
         </div>
         <div className="text-xs text-gray-500">
            Mostrando <strong>{sortedLeads.length}</strong> de {leads.length} leads
         </div>
      </div>

      {/* EXPANDABLE FILTER PANEL */}
      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ height: 0, opacity: 0, overflow: 'hidden' }}
            animate={{ height: 'auto', opacity: 1, transitionEnd: { overflow: 'visible' } }}
            exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
            className="relative z-40"
          >
            <div className="bg-[#181b25] border border-white/10 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-6 mb-2 shadow-2xl">
               {/* 1. Date Range Menu */}
               <DateFilterMenu 
                 dateStart={dateStart} 
                 dateEnd={dateEnd} 
                 setDateStart={setDateStart} 
                 setDateEnd={setDateEnd} 
               />
               
               {/* 2. Budget Range */}
               <div className="space-y-1 relative z-0">
                  <label className="text-[10px] uppercase font-bold text-gray-500 flex items-center gap-1"><DollarSign size={10}/> Presupuesto</label>
                  <div className="flex gap-2 items-center">
                     <div className="relative w-full min-w-0">
                       <input 
                         type="number" 
                         placeholder="Min" 
                         value={minBudget} 
                         onChange={e => setMinBudget(e.target.value)} 
                         className="w-full bg-black/20 border border-white/10 rounded-lg pl-3 pr-2 py-2 text-xs text-white outline-none focus:border-indigo-500" 
                       />
                     </div>
                     <span className="text-gray-500 font-bold shrink-0">-</span>
                     <div className="relative w-full min-w-0">
                       <input 
                         type="number" 
                         placeholder="Max" 
                         value={maxBudget} 
                         onChange={e => setMaxBudget(e.target.value)} 
                         className="w-full bg-black/20 border border-white/10 rounded-lg pl-3 pr-2 py-2 text-xs text-white outline-none focus:border-indigo-500" 
                       />
                     </div>
                  </div>
               </div>

               {/* 3. Operation (Custom Dropdown) */}
               <OperationFilterMenu value={operationFilter} onChange={setOperationFilter} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TABLE */}
      <div 
        className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl min-h-[500px] flex flex-col bg-[#0f111a] relative z-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#181b25] border-b border-white/10">
                <th 
                  className={`p-5 text-xs font-bold uppercase tracking-wider ${headerClass} cursor-pointer group hover:bg-white/5 transition-colors select-none`}
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center gap-2">Cliente <SortIcon field="name"/></div>
                </th>
                <th 
                  className="p-5 text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer group hover:bg-white/5 transition-colors select-none"
                  onClick={() => handleSort('phone')}
                >
                   <div className="flex items-center gap-2">Teléfono <SortIcon field="phone"/></div>
                </th>
                <th className="p-5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Operación</th>
                <th className="p-5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Zona</th>
                <th 
                  className="p-5 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right cursor-pointer group hover:bg-white/5 transition-colors select-none"
                  onClick={() => handleSort('budget')}
                >
                   <div className="flex items-center justify-end gap-2">Presupuesto <SortIcon field="budget"/></div>
                </th>
                <th 
                  className="p-5 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center cursor-pointer group hover:bg-white/5 transition-colors select-none"
                  onClick={() => handleSort('quality')}
                >
                   <div className="flex items-center justify-center gap-2">Calidad <SortIcon field="quality"/></div>
                </th>
                <th 
                  className="p-5 text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer group hover:bg-white/5 transition-colors select-none"
                  onClick={() => handleSort('date')}
                >
                   <div className="flex items-center gap-2">Fecha <SortIcon field="date"/></div>
                </th>
                <th className="p-5 text-xs font-semibold text-gray-400 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {/* Removed AnimatePresence to prevent list freezing/jumping. We use `layout` for reordering and AnimatedCell for updates */}
              {sortedLeads.map((lead, index) => (
                <motion.tr 
                  key={lead.id}
                  layout="position"
                  onClick={() => onSelectLead(lead)}
                  className="group hover:bg-white/[0.03] transition-colors cursor-pointer relative"
                >
                  <td className="p-5">
                    <div className="font-bold text-sm text-gray-200 group-hover:text-white transition-colors">
                      <AnimatedCell>{lead.name}</AnimatedCell>
                    </div>
                    <div className="text-xs text-gray-500 font-normal">{lead.email}</div>
                  </td>
                  <td className="p-5 text-sm text-gray-400 font-mono">
                     {lead.phone || '-'}
                  </td>
                  <td className="p-5">
                    <span className="text-xs font-bold text-gray-400 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 group-hover:border-white/20 transition-all">
                      {lead.operation}
                    </span>
                  </td>
                  <td className="p-5 text-sm text-gray-400">
                    <AnimatedCell>{lead.zone}</AnimatedCell>
                  </td>
                  <td className="p-5 text-right">
                    <span className="font-mono text-sm text-white font-medium">
                      <AnimatedCell>{formatCurrency(lead.budget)}</AnimatedCell>
                    </span>
                  </td>
                  <td className="p-5 text-center">
                    <div className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold border ${getQualityColor(lead.quality)} shadow-sm`}>
                      <AnimatedCell>{lead.quality}</AnimatedCell>
                    </div>
                  </td>
                  <td className="p-5 text-xs text-gray-500 font-mono">
                    {new Date(lead.date).toLocaleDateString('es-ES', { year: 'numeric', month: '2-digit', day: '2-digit' })}
                  </td>
                  <td className="p-5 text-right">
                    <button className={`p-2 rounded-full text-gray-500 hover:text-white hover:bg-${colorTheme}-500/20 transition-all opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0`}>
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
              
              {sortedLeads.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-20 text-center flex flex-col items-center justify-center text-gray-500 gap-2">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-2">
                       <Filter size={20} className="text-gray-600" />
                    </div>
                    <span className="text-sm font-medium">No se encontraron leads con estos filtros.</span>
                    <button onClick={clearFilters} className="text-xs text-indigo-400 hover:underline mt-2">Limpiar filtros</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};