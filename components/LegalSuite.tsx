import React from 'react';
import { FileSignature, CreditCard, Landmark, ShieldCheck } from 'lucide-react';
import { Lead } from '../types';

interface LegalSuiteProps {
  lead: Lead;
}

export const LegalSuite: React.FC<LegalSuiteProps> = ({ lead }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Contract Gen */}
      <div className="col-span-2 bg-gradient-to-br from-indigo-900/20 to-transparent p-4 rounded-xl border border-indigo-500/20 relative overflow-hidden group hover:border-indigo-500/40 transition-all cursor-pointer">
        <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
           <FileSignature size={60} />
        </div>
        <div className="relative z-10">
           <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3">
             <FileSignature size={20} />
           </div>
           <h4 className="text-white font-bold mb-1">Contrato de Arras</h4>
           <p className="text-xs text-gray-400 mb-3 max-w-[80%]">Generar borrador automático con los datos de {lead.name} y presupuesto de {lead.budget}€.</p>
           <button className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-500 shadow-lg shadow-indigo-500/20">Generar PDF (1 Click)</button>
        </div>
      </div>

      {/* Crypto Payment */}
      <div className="bg-black/20 p-4 rounded-xl border border-white/5 hover:border-purple-500/30 transition-all cursor-pointer">
         <div className="flex justify-between items-start mb-2">
            <CreditCard className="text-purple-400" size={20} />
            <span className="text-[10px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded">BETA</span>
         </div>
         <h4 className="text-white font-medium text-sm mb-1">Reserva Crypto</h4>
         <p className="text-[10px] text-gray-500 mb-2">Pasarela ETH/USDT</p>
         <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-purple-500"></div>
         </div>
      </div>

      {/* Mortgage */}
      <div className="bg-black/20 p-4 rounded-xl border border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer">
         <div className="flex justify-between items-start mb-2">
            <Landmark className="text-emerald-400" size={20} />
            <ShieldCheck className="text-gray-600" size={14} />
         </div>
         <h4 className="text-white font-medium text-sm mb-1">Scoring Bancario</h4>
         <p className="text-[10px] text-gray-500 mb-2">Pre-aprobación: Alta</p>
         <div className="flex -space-x-2">
            <div className="w-5 h-5 rounded-full bg-gray-700 border border-black"></div>
            <div className="w-5 h-5 rounded-full bg-gray-600 border border-black"></div>
         </div>
      </div>
    </div>
  );
};