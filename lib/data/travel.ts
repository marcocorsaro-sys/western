import type { TravelDestination } from '../types';

export const destinations: TravelDestination[] = [
  // ---- ITALIA ----
  {
    id: 'travel-001',
    name: 'Maremma Toscana',
    country: 'Italia',
    description:
      'La Maremma e il cuore del western italiano. Terra di butteri e cavalli Maremmani, offre paesaggi selvaggi tra colline, macchia mediterranea e spiagge incontaminate. Qui si trovano alcuni dei migliori ranch western d\'Italia, dove e possibile vivere un\'esperienza autentica di lavoro con i bovini, passeggiare a cavallo tra le vigne e partecipare a gare di ranch sorting immersi nella natura.',
    highlights: [
      'Ranch western con esperienza di lavoro bovini',
      'Parco della Maremma: passeggiate a cavallo sulla spiaggia',
      'Terme di Saturnia dopo una giornata in sella',
      'Degustazione Morellino di Scansano a cavallo',
      'Visita ai butteri e alla tradizione equestre locale',
    ],
    budget: '€€',
    bestSeason: 'Primavera (aprile-maggio) e autunno (settembre-ottobre)',
  },
  {
    id: 'travel-002',
    name: 'Sardegna — Nord Ovest',
    country: 'Italia',
    description:
      'Il nord-ovest della Sardegna offre un mix unico di mare cristallino e tradizione equestre. La zona di Alghero e Sassari ospita centri western e agriturismi dove si praticano team penning e ranch sorting con un contesto paesaggistico unico al mondo. Dopo gli allenamenti in arena, il mare della Riviera del Corallo e a pochi minuti.',
    highlights: [
      'Team penning e ranch sorting al Centro Sa Mandra',
      'Passeggiate a cavallo nella campagna sarda',
      'Spiagge della Riviera del Corallo',
      'Grotte di Nettuno in barca da Alghero',
      'Cucina sarda tradizionale: porceddu e seadas',
    ],
    budget: '€€',
    bestSeason: 'Maggio-giugno e settembre',
  },
  {
    id: 'travel-003',
    name: 'Umbria — Valle del Nera',
    country: 'Italia',
    description:
      'L\'Umbria, cuore verde d\'Italia, nasconde una scena western sorprendente. La Valnerina, tra Terni e Norcia, ospita centri equestri specializzati in cutting e cow horse. I paesaggi collinari, i borghi medievali e la gastronomia locale rendono ogni viaggio equestre un\'esperienza indimenticabile tra cultura, natura e cavalli.',
    highlights: [
      'Gare di cutting nella Valnerina',
      'Cascata delle Marmore: la piu alta d\'Europa',
      'Norcia: capitale del tartufo nero e dei salumi',
      'Sentieri a cavallo tra i Monti Sibillini',
      'Borghi medievali di Spoleto e Bevagna',
    ],
    budget: '€-€€',
    bestSeason: 'Aprile-giugno e settembre-ottobre',
  },
  {
    id: 'travel-004',
    name: 'Dolomiti — Trentino',
    country: 'Italia',
    description:
      'Montare western con lo sfondo delle Dolomiti e un\'esperienza che toglie il fiato. Il Trentino ospita allevamenti di Quarter Horse di altissimo livello in scenari alpini mozzafiato. I ranch della zona offrono escursioni estive in alta quota e programmi di addestramento invernali nelle arene coperte riscaldate.',
    highlights: [
      'Escursioni a cavallo con panorama dolomitico',
      'Visita all\'Allevamento Stella del Nord',
      'Sci invernale e arena coperta: vacanza sport mix',
      'Malghe alpine con cucina tirolese',
      'Lago di Garda a un\'ora per relax e vela',
    ],
    budget: '€€-€€€',
    bestSeason: 'Estate (giugno-agosto) per le escursioni, inverno per arena coperta',
  },

  // ---- USA ----
  {
    id: 'travel-005',
    name: 'Texas — Fort Worth e Hill Country',
    country: 'USA',
    description:
      'Il Texas e la patria dell\'equitazione western. Fort Worth, la "Cowtown" per eccellenza, ospita gli storici Stockyards dove ogni giorno si svolge una cattle drive lungo le strade della citta. Il Will Rogers Memorial Center e sede di alcune delle competizioni western piu importanti al mondo. L\'Hill Country texano offre ranch dove vivere la vita da cowboy autentica.',
    highlights: [
      'Fort Worth Stockyards e la cattle drive quotidiana',
      'NRHA Futurity a Oklahoma City (dicembre)',
      'Ranch guest experience nell\'Hill Country',
      'Billy Bob\'s Texas: il saloon piu grande del mondo',
      'Shopping western a Cavender\'s e Boot Barn',
    ],
    budget: '€€€',
    bestSeason: 'Ottobre-aprile (si evita il caldo estremo estivo)',
  },
  {
    id: 'travel-006',
    name: 'Montana e Wyoming',
    country: 'USA',
    description:
      'Il "Big Sky Country" e il paradiso per chi sogna la vita da ranch autentica. Montana e Wyoming offrono dude ranch dove si cavalca per giorni interi tra praterie infinite, montagne e fiumi cristallini. Qui il western non e uno sport: e uno stile di vita. Roundup di bovini, campfire sotto le stelle e la sensazione di essere in un film con John Wayne.',
    highlights: [
      'Dude ranch con roundup di bovini autentici',
      'Yellowstone National Park a cavallo',
      'Ranch rodeo locali e county fair',
      'Pesca a mosca nei fiumi incontaminati',
      'Cody, Wyoming: la citta di Buffalo Bill',
    ],
    budget: '€€€-€€€€',
    bestSeason: 'Giugno-settembre',
  },

  // ---- AUSTRIA ----
  {
    id: 'travel-007',
    name: 'Austria — Tirolo e Stiria',
    country: 'Austria',
    description:
      'L\'Austria e una destinazione western europea sottovalutata. Il Tirolo e la Stiria ospitano ranch e allevamenti di Quarter Horse di altissimo livello, con strutture moderne e panorami alpini. La scena reining austriaca e tra le piu forti d\'Europa, e la vicinanza all\'Italia rende questa meta perfetta per un weekend lungo a cavallo.',
    highlights: [
      'NRHA Austria Events e competizioni europee',
      'Ranch e allevamenti Quarter Horse tirolesi',
      'Escursioni a cavallo nelle Alpi austriache',
      'Vienna: Scuola Spagnola e cultura equestre',
      'Cucina tirolese e birrerie tradizionali',
    ],
    budget: '€€-€€€',
    bestSeason: 'Maggio-settembre per le attivita outdoor',
  },

  // ---- SPAGNA ----
  {
    id: 'travel-008',
    name: 'Andalusia',
    country: 'Spagna',
    description:
      'L\'Andalusia e la culla della cultura equestre spagnola, che ha influenzato profondamente il western americano. La Feria del Caballo di Jerez e uno spettacolo imperdibile. Anche se la tradizione locale e la doma vaquera (antenata del reining), la scena western sta crescendo con ranch che offrono esperienze di monta americana tra gli ulivi e i pueblos blancos.',
    highlights: [
      'Feria del Caballo a Jerez de la Frontera (maggio)',
      'Real Escuela Andaluza del Arte Ecuestre',
      'Ranch western nella Sierra de Grazalema',
      'Doma vaquera: le radici spagnole del reining',
      'Tapas, flamenco e sherry a Siviglia e Jerez',
    ],
    budget: '€€',
    bestSeason: 'Marzo-maggio e settembre-novembre',
  },

  // ---- ARGENTINA ----
  {
    id: 'travel-009',
    name: 'Pampa Argentina — Buenos Aires e Estancias',
    country: 'Argentina',
    description:
      'L\'Argentina offre un\'esperienza equestre unica: le estancias della Pampa sono l\'equivalente sudamericano dei ranch texani. I gauchos, i cowboy argentini, lavorano ancora a cavallo con i bovini in immense distese di pianura. Un viaggio in Argentina e un\'immersione totale nella cultura del cavallo, dell\'asado e della vita all\'aria aperta che ogni appassionato western dovrebbe vivere almeno una volta.',
    highlights: [
      'Soggiorno in estancia con lavoro di campo',
      'Partita di polo in una estancia privata',
      'Asado argentino cotto dai gauchos',
      'Feria de Mataderos a Buenos Aires: folklore gaucho',
      'Escursione nella Pampa infinita a cavallo criollo',
    ],
    budget: '€€',
    bestSeason: 'Ottobre-aprile (primavera-estate australe)',
  },
];
