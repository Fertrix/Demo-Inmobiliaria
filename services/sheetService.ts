import { Lead, LeadCategory, LeadIntent } from '../types';

// ID de la hoja de cálculo (Sacado de tu link)
const SHEET_ID = "1ll1W4vnu8FGlUMe5RnBmHqNYrBLDgCgZP374gx_vPIc";

// GIDs de las pestañas. 
const TABS = {
  [LeadCategory.APPROVED]: "375260742", 
  [LeadCategory.SUSPENDED]: "2085496165",        
  [LeadCategory.SPAM]: "395712457"         
};

// Usamos 'gviz/tq' endpoint porque tiene mejores cabeceras CORS que 'export' para fetch desde navegador
const getSheetUrl = (gid: string) => 
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${gid}`;

// Helper CSV Parser
const parseCSVLine = (text: string) => {
  const result = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(cell.trim());
      cell = '';
    } else {
      cell += char;
    }
  }
  result.push(cell.trim());
  return result;
};

const parseBudget = (value: string): number => {
  if (!value) return 0;
  const cleanStr = value.replace(/[^0-9,.-]/g, '');
  const normalized = cleanStr.replace(/\./g, '').replace(',', '.');
  return parseFloat(normalized) || 0;
};

// Helper para generar fechas pasadas aleatorias (para demo o fallback)
const getRandomPastDate = (maxDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * maxDays));
  return d.toISOString().split('T')[0];
};

// Helper para generar un ID estable basado en el contenido
// Esto evita que la UI parpadee en cada recarga
const generateStableId = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return 'L-' + Math.abs(hash).toString(36);
};

// Helper para parsear fechas (soporta ISO y DD/MM/YYYY común en Sheets ES)
const parseDate = (dateStr: string): string => {
  if (!dateStr) return getRandomPastDate(60); // Si no hay fecha, simular antigüedad 2 meses

  // Intentar parseo estándar (ISO / MM/DD/YYYY)
  const timestamp = Date.parse(dateStr);
  if (!isNaN(timestamp)) {
    return new Date(timestamp).toISOString().split('T')[0];
  }

  // Intentar parseo formato español DD/MM/YYYY
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Meses en JS son 0-11
    const year = parseInt(parts[2], 10);
    
    // Validar año completo (ej. 2024) o corto (24)
    const fullYear = year < 100 ? 2000 + year : year;
    
    const d = new Date(fullYear, month, day);
    if (!isNaN(d.getTime())) {
       return d.toISOString().split('T')[0];
    }
  }

  // Fallback final
  return getRandomPastDate(60);
};

const generateMadridLocation = (zoneName: string) => {
  // Simple hash to place pins consistently but somewhat randomly based on name
  const hash = zoneName.split('').reduce((a,b)=>a+b.charCodeAt(0),0);
  const lat = 40.4168 + Math.sin(hash) * 0.05;
  const lng = -3.7038 + Math.cos(hash) * 0.08;
  return { lat, lng, name: zoneName || 'Madrid' };
};

export const fetchLeadsFromSheet = async (): Promise<Lead[]> => {
  let allLeads: Lead[] = [];

  // Fetch all 3 categories
  for (const category of Object.values(LeadCategory)) {
    try {
      const gid = TABS[category];
      const response = await fetch(getSheetUrl(gid), { cache: 'no-store' });
      
      if (!response.ok) {
        console.warn(`Could not fetch tab for ${category} (GID: ${gid}). check permissions.`);
        continue; 
      }
      
      const text = await response.text();
      // gviz response might be wrapped in quotes if strictly JSON, but ?tqx=out:csv returns raw CSV usually.
      // However, sometimes it returns HTML if not authorized.
      if (text.trim().toLowerCase().startsWith('<!doctype html>')) {
        console.warn(`Got HTML response for ${category}. Sheet might not be public.`);
        continue;
      }

      const rows = text.split('\n').slice(1).filter(r => r.trim().length > 0);

      const categoryLeads = rows.map((line, index) => {
        // gviz CSV sometimes wraps fields in quotes more often. parseCSVLine handles this.
        const cols = parseCSVLine(line);
        
        // --- MAPEO DE COLUMNAS SEGÚN LAS IMÁGENES PROPORCIONADAS ---
        
        let name, email, operation, zone, budget, quality, profile, aiSummary, originalMessage, date, phone;

        if (category === LeadCategory.SPAM) {
            // ESTRUCTURA IMAGEN 2 (SPAM)
            // 0: Nombre, 1: Email, 2: Operación, 3: Zona, 4: Presupuesto, 5: Mensaje Original, 6: Fecha, 7: Numero
            name = cols[0] || 'Cliente Desconocido';
            email = cols[1] || 'no-email@example.com';
            operation = (cols[2] as LeadIntent) || LeadIntent.UNKNOWN;
            zone = cols[3] || 'Desconocida';
            budget = parseBudget(cols[4]);
            originalMessage = cols[5] || '';
            date = parseDate(cols[6]);
            phone = cols[7] || ''; // Columna "Numero" al final

            // Valores por defecto para Spam
            quality = 0;
            profile = 'Detectado como Spam';
            aiSummary = 'Bloqueado por filtros de seguridad.';

        } else {
            // ESTRUCTURA IMAGEN 1 (APROBADOS / SUSPENDIDOS)
            // 0: Nombre, 1: Email, 2: Operación, 3: Zona, 4: Presupuesto, 5: Calidad, 
            // 6: Perfil, 7: Resumen IA, 8: Mensaje Original, 9: Fecha, 10: Numero
            name = cols[0] || 'Cliente Desconocido';
            email = cols[1] || 'no-email@example.com';
            operation = (cols[2] as LeadIntent) || LeadIntent.UNKNOWN;
            zone = cols[3] || 'Madrid';
            budget = parseBudget(cols[4]);
            quality = parseInt(cols[5]) || 5;
            profile = cols[6] || 'Sin perfil';
            aiSummary = cols[7] || '';
            originalMessage = cols[8] || '';
            date = parseDate(cols[9]);
            phone = cols[10] || ''; // Columna "Numero" al final
        }

        // Generate stable ID based on category and unique user data to prevent UI flickering on refresh
        const uniqueString = `${category}-${email}-${name}-${phone}`;
        const stableId = generateStableId(uniqueString);

        return {
          id: stableId,
          name: name.replace(/^"|"$/g, ''), // Remove extra quotes if present from gviz
          phone: phone ? phone.replace(/^"|"$/g, '') : '', 
          email: email ? email.replace(/^"|"$/g, '') : '',
          operation: operation,
          zone: zone ? zone.replace(/^"|"$/g, '') : '',
          budget: budget,
          quality: quality,
          profile: profile ? profile.replace(/^"|"$/g, '') : '',
          aiSummary: aiSummary ? aiSummary.replace(/^"|"$/g, '') : '',
          originalMessage: originalMessage ? originalMessage.replace(/^"|"$/g, '') : '',
          
          category: category,
          date: date,
          location: generateMadridLocation(zone)
        };
      });

      allLeads = [...allLeads, ...categoryLeads];

    } catch (error) {
      console.error(`Error fetching ${category}:`, error);
    }
  }

  if (allLeads.length === 0) {
    console.log("No leads fetched. Generating Fallback Data for UI Demo");
    return generateMockData(); 
  }

  return allLeads;
};

// Generador de datos falsos SOLO si falla la conexión
const generateMockData = (): Lead[] => {
  const categories = Object.values(LeadCategory);
  const leads: Lead[] = [];
  const names = ["Juan Pérez", "Maria Garcia", "Carlos Lopez", "Sofia Rodriguez", "Luis Martinez"];

  for (let i = 0; i < 30; i++) {
    const cat = categories[i % 3]; 
    leads.push({
      id: `DEMO-${i}`,
      name: names[i % names.length],
      phone: `+34 6${Math.floor(Math.random() * 90000000 + 10000000)}`,
      email: `usuario${i}@gmail.com`,
      operation: i % 2 === 0 ? LeadIntent.BUY : LeadIntent.RENT,
      zone: i % 2 === 0 ? 'La Moraleja, Madrid' : 'Barrio Salamanca',
      budget: 450000 + (i * 10000),
      quality: Math.floor(Math.random() * 10) + 1,
      profile: 'Comprador solvente buscando ático.',
      aiSummary: 'Cliente interesado en zonas verdes. Urgencia media.',
      originalMessage: 'Hola, vi el anuncio en idealista y me interesa...',
      category: cat,
      date: getRandomPastDate(45),
      location: generateMadridLocation('Demo')
    });
  }
  return leads;
};