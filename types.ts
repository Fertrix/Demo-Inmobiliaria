
export enum LeadCategory {
  APPROVED = 'Aprobado',
  SUSPENDED = 'Suspendido',
  SPAM = 'Spam'
}

export enum LeadIntent {
  BUY = 'Comprar',
  SELL = 'Vender',
  RENT = 'Alquilar',
  INVEST = 'Invertir',
  UNKNOWN = 'Desconocido'
}

export enum LeadStatus {
  NEW = 'Nuevo',
  SIGNED = 'Firmado',
  IMMINENT = 'Inminente',
  PROPOSAL = 'Propuesta',
  UPS_ELLING = 'Upselling',
  LOST = 'Perdido'
}

export enum LeadUrgency {
  CRITICAL = 'Crítica',
  MEDIUM = 'Media',
  LOW = 'Baja'
}

export interface Location {
  lat: number;
  lng: number;
  name: string;
  city?: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  matchScore: number;
  image: string;
  features: string[];
}

export interface Lead {
  id: string;
  name: string;          // Col A: Nombre (REQUIRED NOW)
  email: string;         // Col B: Email
  operation: LeadIntent; // Col C: Operación
  zone: string;          // Col D: Zona
  budget: number;        // Col E: Presupuesto
  quality: number;       // Col F: Calidad (1-10)
  profile: string;       // Col G: Perfil
  aiSummary: string;     // Col H: Resumen IA
  originalMessage: string; // Col I: Mensaje Original
  
  // Internal App State
  category: LeadCategory;
  date: string;
  location: Location; // For the map

  // Extended properties used in app/mock
  phone?: string;
  status?: LeadStatus;
  urgency?: LeadUrgency;
  intent?: LeadIntent;
  summary?: string;
  aiProbability?: number;
  aiSentiment?: string;
  aiNextAction?: string;
  leadScore?: number;
  leadScoreReason?: string;
  daysSinceContact?: number;
}
