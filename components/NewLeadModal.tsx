import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { LeadIntent, LeadStatus, LeadUrgency } from '../types';
import { useLeads } from '../context/LeadsContext';

interface NewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewLeadModal: React.FC<NewLeadModalProps> = ({ isOpen, onClose }) => {
  const { addLead } = useLeads();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    intent: LeadIntent.BUY,
    urgency: LeadUrgency.MEDIUM
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      ...formData,
      budget: Number(formData.budget),
      status: LeadStatus.NEW,
      summary: 'Nuevo lead ingresado manualmente.',
      date: new Date().toISOString().split('T')[0],
      aiProbability: 50,
      aiSentiment: 'Neutral',
      aiNextAction: 'Contactar para primera evaluación',
      leadScore: 50,
      leadScoreReason: 'Ingreso manual',
      location: { lat: 40.4168, lng: -3.7038, city: 'Madrid' }, // Default to Madrid center
      daysSinceContact: 0
    });
    onClose();
    // Reset form
    setFormData({ name: '', email: '', phone: '', budget: '', intent: LeadIntent.BUY, urgency: LeadUrgency.MEDIUM });
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#181b25] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="p-5 border-b border-white/10 flex justify-between items-center">
          <h3 className="text-white font-bold text-lg">Nuevo Lead</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20}/></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Nombre Completo</label>
            <input required type="text" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500"
              value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Email</label>
              <input required type="email" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
               <label className="block text-xs text-gray-400 mb-1">Teléfono</label>
               <input required type="tel" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500"
                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs text-gray-400 mb-1">Intención</label>
                <select className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500"
                   value={formData.intent} onChange={e => setFormData({...formData, intent: e.target.value as LeadIntent})}>
                   {Object.values(LeadIntent).map(i => <option key={i} value={i}>{i}</option>)}
                </select>
             </div>
             <div>
                <label className="block text-xs text-gray-400 mb-1">Presupuesto (€)</label>
                <input required type="number" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-indigo-500"
                  value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} />
             </div>
          </div>

          <button type="submit" className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
            <Save size={18} />
            Guardar Lead
          </button>
        </form>
      </div>
    </div>
  );
};