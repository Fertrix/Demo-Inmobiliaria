import React, { useMemo, useState } from 'react';
import { Lead, LeadStatus } from '../types';
import { formatCurrency } from '../utils/formatters';
import { MapPin, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GeoMapProps {
  leads: Lead[];
}

export const GeoMap: React.FC<GeoMapProps> = ({ leads }) => {
  const [hoveredLead, setHoveredLead] = useState<string | null>(null);

  // Map Bounds (Approximating Madrid Center view)
  // This logic projects Lat/Lng to Percentage (0-100%) for CSS positioning
  const MAP_BOUNDS = {
    minLat: 40.38,
    maxLat: 40.50,
    minLng: -3.78,
    maxLng: -3.60
  };

  const project = (lat: number, lng: number) => {
    const y = ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * 100;
    const x = ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * 100;
    return { top: y, left: x };
  };

  const getPinColor = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.SIGNED: return 'text-emerald-500';
      case LeadStatus.IMMINENT: return 'text-indigo-500';
      case LeadStatus.LOST: return 'text-red-500';
      default: return 'text-amber-500';
    }
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 h-[600px] relative bg-[#0a0c10] group">
      {/* 1. Map Background (Styled Dark Map) */}
      <div className="absolute inset-0 opacity-40 grayscale contrast-125" 
           style={{ 
             backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Madrid_location_map.svg/1709px-Madrid_location_map.svg.png")', 
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             filter: 'invert(1) hue-rotate(180deg) brightness(0.7)'
           }}>
      </div>
      
      {/* 2. Grid Overlay for Tech feel */}
      <div className="absolute inset-0 opacity-10" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', 
             backgroundSize: '50px 50px' 
           }}>
      </div>

      {/* 3. Controls UI */}
      <div className="absolute top-6 left-6 z-10">
         <div className="bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl">
            <h3 className="text-white font-bold mb-1 flex items-center gap-2">
              <Navigation size={14} className="text-indigo-400" />
              Madrid Live View
            </h3>
            <p className="text-xs text-gray-400 mb-3">{leads.length} Leads filtrados en zona</p>
            <div className="flex gap-2">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div><span className="text-[10px] text-gray-400">Firmado</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-500"></div><span className="text-[10px] text-gray-400">Hot</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500"></div><span className="text-[10px] text-gray-400">Negociando</span></div>
            </div>
         </div>
      </div>

      {/* 4. Interactive Markers */}
      <AnimatePresence>
      {leads.map((lead) => {
        const { top, left } = project(lead.location.lat, lead.location.lng);
        
        // Filter out points outside current map view bounds
        if (top < 0 || top > 100 || left < 0 || left > 100) return null;

        const isHovered = hoveredLead === lead.id;

        return (
          <motion.div 
            key={lead.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute z-20 cursor-pointer"
            style={{ top: `${top}%`, left: `${left}%` }}
            onMouseEnter={() => setHoveredLead(lead.id)}
            onMouseLeave={() => setHoveredLead(null)}
          >
            <div className={`relative -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isHovered ? 'scale-125 z-50' : 'scale-100 z-20'}`}>
              <MapPin size={isHovered ? 32 : 24} className={`${getPinColor(lead.status)} drop-shadow-[0_0_8px_rgba(0,0,0,0.8)] fill-black/50`} />
              
              {/* Radar Pulse Effect for Imminent Deals */}
              {lead.status === LeadStatus.IMMINENT && (
                <div className="absolute inset-0 bg-indigo-500 rounded-full animate-ping opacity-20"></div>
              )}
            </div>
            
            {/* Hover Card */}
            {isHovered && (
               <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-[#181b25] p-3 rounded-lg border border-white/10 shadow-2xl z-50 pointer-events-none">
                 <div className="text-white font-bold text-sm truncate">{lead.name}</div>
                 <div className="text-indigo-400 font-mono text-xs font-bold mb-1">{formatCurrency(lead.budget)}</div>
                 <div className="text-[10px] text-gray-400 line-clamp-2">{lead.summary}</div>
                 <div className="mt-2 text-[10px] bg-white/5 inline-block px-1.5 py-0.5 rounded text-gray-300">{lead.intent}</div>
               </div>
            )}
          </motion.div>
        );
      })}
      </AnimatePresence>
    </div>
  );
};