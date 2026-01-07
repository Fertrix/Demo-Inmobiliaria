import { Lead, LeadStatus, LeadUrgency, LeadIntent, Property, LeadCategory } from './types';

// Helper to generate random leads around Madrid Center (40.4168, -3.7038)
const generateMockLeads = (count: number): Lead[] => {
  const leads: Lead[] = [];
  const intents = Object.values(LeadIntent);
  const statuses = Object.values(LeadStatus);
  const urgencies = Object.values(LeadUrgency);
  const sentiments = ['Ansioso', 'Cauteloso', 'Decidido', 'Neutral'] as const;
  const categories = Object.values(LeadCategory);

  const names = ["Juan", "Maria", "Carlos", "Sofia", "Luis", "Elena", "Pedro", "Ana", "Diego", "Lucia"];
  const surnames = ["Garcia", "Rodriguez", "Lopez", "Martinez", "Sanchez", "Perez", "Gomez", "Martin", "Jimenez", "Ruiz"];

  for (let i = 0; i < count; i++) {
    const isHighValue = Math.random() > 0.7;
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const intent = intents[Math.floor(Math.random() * intents.length)];
    
    // Madrid Bounds approximation
    const lat = 40.38 + Math.random() * (40.50 - 40.38);
    const lng = -3.75 + Math.random() * (-3.60 - -3.75);

    const fullName = `${names[Math.floor(Math.random() * names.length)]} ${surnames[Math.floor(Math.random() * surnames.length)]}`;

    leads.push({
      id: `L-2024-${1000 + i}`,
      name: fullName,
      email: `client${i}@example.com`,
      phone: `+34 6${Math.floor(Math.random() * 90000000 + 10000000)}`,
      status: status,
      urgency: urgencies[Math.floor(Math.random() * urgencies.length)],
      budget: isHighValue ? Math.floor(Math.random() * 2000000 + 500000) : Math.floor(Math.random() * 400000 + 100000),
      intent: intent,
      operation: intent,
      zone: Math.random() > 0.5 ? 'Madrid Norte' : 'Madrid Centro',
      quality: Math.floor(Math.random() * 10) + 1,
      profile: 'Perfil generado automáticamente por mock.',
      aiSummary: `Cliente interesado en zona ${Math.random() > 0.5 ? 'Norte' : 'Centro'}. Busca ${intent.toLowerCase()}.`,
      originalMessage: 'Mensaje de prueba generado automáticamente.',
      category: categories[Math.floor(Math.random() * categories.length)],
      summary: `Cliente interesado en zona ${Math.random() > 0.5 ? 'Norte' : 'Centro'}. Busca ${intent.toLowerCase()}.`,
      date: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString().split('T')[0],
      aiProbability: Math.floor(Math.random() * 100),
      aiSentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
      aiNextAction: 'Realizar seguimiento semanal.',
      leadScore: Math.floor(Math.random() * 100),
      leadScoreReason: 'Calculado automáticamente por IA.',
      location: { lat, lng, name: 'Madrid', city: 'Madrid' },
      daysSinceContact: Math.floor(Math.random() * 14)
    });
  }
  return leads;
};

export const MOCK_LEADS = generateMockLeads(40);

export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'P-9901',
    title: 'Ático Lujo Salamanca',
    price: 1200000,
    location: 'Madrid, Barrio Salamanca',
    matchScore: 98,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=300&q=80',
    features: ['3 Hab', 'Terraza 50m2', 'Domótica']
  },
  {
    id: 'P-9902',
    title: 'Loft Industrial Centro',
    price: 450000,
    location: 'Madrid, Malasaña',
    matchScore: 85,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=300&q=80',
    features: ['Diseño', 'Techos altos', 'Rentabilidad 6%']
  },
  {
    id: 'P-9903',
    title: 'Edificio Explotación',
    price: 2800000,
    location: 'Madrid, Chamberí',
    matchScore: 92,
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=300&q=80',
    features: ['12 Unidades', 'Licencia Turística', 'A Reformar']
  }
];