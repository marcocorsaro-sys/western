// =============================================================================
// WesternItalia — Tipi e interfacce TypeScript
// =============================================================================

/** Risultato di una competizione equestre western */
export interface CompetitionResult {
  eventName: string;
  date: string;
  discipline: string;
  placement: number;
  score?: number;
  location: string;
}

/** Evento del calendario western italiano */
export interface Event {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  region: string;
  type: 'competizione' | 'fiera' | 'clinic' | 'spettacolo';
  discipline?: string;
  description?: string;
  imageUrl?: string;
  link?: string;
  lat?: number;
  lng?: number;
}

/** Disciplina western */
export interface Discipline {
  slug: string;
  name: string;
  description: string;
  rules?: string;
  videoUrl?: string;
  glossary?: { term: string; definition: string }[];
}

/** Cavallo registrato */
export interface Horse {
  id: string;
  name: string;
  sex: 'stallone' | 'castrone' | 'giumenta';
  birthYear: number;
  color: string;
  microchip?: string;
  sire?: string;
  dam?: string;
  owner?: string;
  breeder?: string;
  trainer?: string;
  disciplines: string[];
  results: CompetitionResult[];
  imageUrl?: string;
  badges: string[];
  estimatedValue?: { min: number; max: number };
}

/** Cavaliere / Rider */
export interface Rider {
  id: string;
  name: string;
  bio?: string;
  imageUrl?: string;
  region?: string;
  sponsors: string[];
  horses: string[];
  results: CompetitionResult[];
  socialLinks?: { platform: string; url: string }[];
}

/** Brand / Marchio */
export interface Brand {
  id: string;
  name: string;
  category: string;
  description: string;
  priceRange: string;
  whereToBy: string[];
  rating?: number;
  imageUrl?: string;
}

/** Ranch / Centro ippico western */
export interface Ranch {
  id: string;
  name: string;
  region: string;
  description: string;
  disciplines: string[];
  level: ('principiante' | 'intermedio' | 'avanzato')[];
  services: string[];
  priceRange?: string;
  imageUrl?: string;
  lat?: number;
  lng?: number;
  rating?: number;
  badges: string[];
}

/** Annuncio marketplace */
export interface MarketplaceListing {
  id: string;
  type: 'cavallo' | 'sella' | 'attrezzatura' | 'stallone';
  title: string;
  description: string;
  price?: number;
  location: string;
  region: string;
  discipline?: string;
  contact?: string;
  imageUrl?: string;
  createdAt: string;
}

/** Ristorante a tema western */
export interface Restaurant {
  id: string;
  name: string;
  type: string;
  region: string;
  description: string;
  priceRange: string;
  lat?: number;
  lng?: number;
  rating?: number;
}

/** Destinazione di viaggio */
export interface TravelDestination {
  id: string;
  name: string;
  country: string;
  description: string;
  highlights: string[];
  budget?: string;
  bestSeason?: string;
  imageUrl?: string;
}
