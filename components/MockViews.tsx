import React from 'react';
import { FileText, Download, Globe, Search, ArrowRight, BarChart3 } from 'lucide-react';

export const PropertiesView = () => (
  <div className="p-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="glass-panel rounded-2xl overflow-hidden group border border-white/5 hover:border-indigo-500/30 transition-all">
          <div className="h-48 bg-gray-800 relative overflow-hidden">
             <img src={`https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80&ixid=${i}`} alt="House" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
             <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded text-xs font-bold text-white">€1.2M</div>
          </div>
          <div className="p-4">
             <h3 className="text-white font-bold mb-1">Villa Exclusiva La Moraleja</h3>
             <p className="text-gray-400 text-sm mb-4">5 Hab • 4 Baños • 450m²</p>
             <button className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white hover:bg-indigo-600 hover:border-indigo-600 transition-colors">Ver Detalles</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const LegalView = () => (
  <div className="p-6 max-w-4xl mx-auto">
    <h2 className="text-2xl font-bold text-white mb-6">Gestión Documental</h2>
    <div className="space-y-4">
       {['Contrato de Arras - L-1024', 'Reserva Compra - L-1029', 'KYC Inversor - Grupo Alpha', 'Nota Simple - Propiedad #9901'].map((doc, i) => (
         <div key={i} className="glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400"><FileText size={20}/></div>
               <div>
                  <div className="text-white font-medium">{doc}</div>
                  <div className="text-xs text-gray-500">Actualizado hace {i + 1} horas</div>
               </div>
            </div>
            <button className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white"><Download size={18}/></button>
         </div>
       ))}
    </div>
  </div>
);

export const ScraperView = () => (
  <div className="flex flex-col items-center justify-center h-[500px] text-center px-4">
    <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 mb-6 animate-pulse">
       <Globe size={40} />
    </div>
    <h2 className="text-2xl font-bold text-white mb-2">Web Scraper Engine</h2>
    <p className="text-gray-400 mb-8 max-w-md">Introduce la URL de un portal inmobiliario para extraer datos de propiedades automáticamente.</p>
    
    <div className="flex w-full max-w-md gap-2">
       <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 flex items-center gap-2">
          <Search size={18} className="text-gray-500"/>
          <input type="text" placeholder="https://idealista.com/..." className="bg-transparent border-none outline-none text-white w-full py-3"/>
       </div>
       <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors flex items-center gap-2">
         Scrapear <ArrowRight size={16}/>
       </button>
    </div>
  </div>
);

export const AnalyticsView = () => (
  <div className="p-6 h-full flex flex-col">
    <div className="flex items-center justify-between mb-8">
       <h2 className="text-2xl font-bold text-white">Rendimiento Q4</h2>
       <select className="bg-black/20 border border-white/10 rounded-lg text-white px-3 py-1 text-sm"><option>Últimos 30 días</option></select>
    </div>
    <div className="flex-1 glass-panel rounded-2xl border border-white/5 p-8 flex items-end justify-between gap-4 relative overflow-hidden">
       {/* Fake Chart Bars */}
       {[30, 45, 35, 60, 50, 75, 65, 80, 70, 90, 85, 95].map((h, i) => (
         <div key={i} className="flex-1 bg-indigo-500/20 rounded-t-lg relative group hover:bg-indigo-500/40 transition-colors" style={{ height: `${h}%` }}>
            <div className="absolute bottom-0 w-full h-1 bg-indigo-500 shadow-[0_0_10px_#6366f1]"></div>
         </div>
       ))}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <BarChart3 size={48} className="text-white/10 mx-auto mb-2"/>
          <div className="text-white/20 text-sm font-bold">Datos en tiempo real</div>
       </div>
    </div>
  </div>
);