import type { Rider } from '../types';

export const riders: Rider[] = [
  {
    id: 'rider-001',
    name: 'Luca Ferretti',
    bio: 'Trainer professionista NRHA con base a Cremona. Specializzato in reining, ha formato oltre 50 cavalli da futurity negli ultimi 15 anni. Ha trascorso due anni in Oklahoma per perfezionare la sua tecnica con alcuni dei migliori trainer americani. Attualmente allena presso il Centro Ippico Le Siepi di Bologna.',
    region: 'Emilia-Romagna',
    sponsors: ['Cactus Saddlery', 'Classic Equine', 'Platinum Performance'],
    horses: ['horse-001', 'horse-007'],
    results: [
      { eventName: 'IRHA Futurity', date: '2022-10-10', discipline: 'reining', placement: 1, score: 221.5, location: 'Cremona' },
      { eventName: 'NRHA Italian Derby', date: '2023-04-16', discipline: 'reining', placement: 3, score: 218.0, location: 'Cremona' },
      { eventName: 'NRHA European Championship', date: '2024-06-22', discipline: 'reining', placement: 5, score: 217.0, location: 'Givrins' },
      { eventName: 'Fieracavalli Verona', date: '2024-11-07', discipline: 'reining', placement: 1, score: 222.0, location: 'Verona' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/lucaferretti_reining' },
      { platform: 'Facebook', url: 'https://facebook.com/lucaferrettireining' },
    ],
  },
  {
    id: 'rider-002',
    name: 'Giulia Rossi',
    bio: 'Amazzone Non-Pro appassionata di cutting e cow horse. Allevatrice di Quarter Horse nella Maremma toscana, seleziona linee di sangue con forte istinto bovino. Ha vinto il titolo regionale di Cutting in Toscana per tre anni consecutivi e rappresenta l\'Italia nelle competizioni europee.',
    region: 'Toscana',
    sponsors: ['Martin Saddlery', 'Boral Hats'],
    horses: ['horse-002'],
    results: [
      { eventName: 'Umbria Cutting Championship', date: '2022-08-22', discipline: 'cutting', placement: 1, score: 74.0, location: 'Terni' },
      { eventName: 'Campionati Nazionali FISE', date: '2023-09-19', discipline: 'cutting', placement: 2, score: 73.5, location: 'Arezzo' },
      { eventName: 'NCHA Italy Open', date: '2024-05-11', discipline: 'cutting', placement: 4, score: 72.0, location: 'Cremona' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/giuliarossi_cutting' },
    ],
  },
  {
    id: 'rider-003',
    name: 'Andrea Moretti',
    bio: 'Cavaliere versatile del Veneto, compete sia in reining che in ranch riding. Gestisce il proprio centro di addestramento vicino a Padova dove forma giovani binomi. Crede nell\'approccio "ranch first" e allena i suoi cavalli con una solida base di lavoro pratico prima di avviarli alla competizione.',
    region: 'Veneto',
    sponsors: ['Equibrand', 'Weaver Leather'],
    horses: ['horse-003'],
    results: [
      { eventName: 'NRHA Italian Derby', date: '2021-04-17', discipline: 'reining', placement: 5, score: 215.0, location: 'Cremona' },
      { eventName: 'Coppa Italia Ranch Riding', date: '2023-06-10', discipline: 'ranch-riding', placement: 1, score: 76.0, location: 'Bologna' },
      { eventName: 'Coppa Veneta Ranch Sorting', date: '2024-06-20', discipline: 'ranch-sorting', placement: 3, location: 'Padova' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/andreamoretti_qh' },
      { platform: 'YouTube', url: 'https://youtube.com/@morettihorsemanship' },
    ],
  },
  {
    id: 'rider-004',
    name: 'Chiara De Luca',
    bio: 'Specialista di speed event dal Lazio, Chiara e tra le migliori barrel racer d\'Italia. Allena e compete dal suo ranch nella campagna pontina, dove ha sviluppato un programma di preparazione atletica specifico per cavalli da velocita. Insegna anche in clinic dedicati a giovani amazzoni.',
    region: 'Lazio',
    sponsors: ['Professional\'s Choice', 'Ariat'],
    horses: ['horse-005'],
    results: [
      { eventName: 'Speed Event Lazio', date: '2023-05-20', discipline: 'barrel-racing', placement: 1, score: 16.82, location: 'Latina' },
      { eventName: 'Campionati Nazionali FISE', date: '2023-09-20', discipline: 'barrel-racing', placement: 3, score: 17.01, location: 'Arezzo' },
      { eventName: 'Pole Bending Italia Open', date: '2024-06-08', discipline: 'pole-bending', placement: 2, score: 20.45, location: 'Roma' },
      { eventName: 'Roma Western Festival', date: '2024-05-23', discipline: 'barrel-racing', placement: 1, score: 16.55, location: 'Roma' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/chiaradeluca_barrels' },
      { platform: 'TikTok', url: 'https://tiktok.com/@chiaradeluca_barrels' },
    ],
  },
  {
    id: 'rider-005',
    name: 'Francesco Esposito',
    bio: 'Cavaliere campano con una passione profonda per il lavoro con i bovini. Gestisce un ranch nel salernitano dove alleva sia Quarter Horse che bovini Maremmani. Compete in working cow horse, ranch sorting e team penning, e organizza clinic per diffondere la cultura del ranch work nel Sud Italia.',
    region: 'Campania',
    sponsors: ['Circle Y Saddles', 'STS Ranchwear'],
    horses: ['horse-008'],
    results: [
      { eventName: 'Working Cow Horse Italia', date: '2021-09-11', discipline: 'working-cow-horse', placement: 1, score: 148.0, location: 'Arezzo' },
      { eventName: 'Trofeo Toscano Ranch Sorting', date: '2023-04-05', discipline: 'ranch-sorting', placement: 2, location: 'Grosseto' },
      { eventName: 'Sardinia Team Penning Challenge', date: '2024-05-10', discipline: 'team-penning', placement: 1, location: 'Alghero' },
      { eventName: 'Salento Team Penning Cup', date: '2024-07-12', discipline: 'team-penning', placement: 3, location: 'Lecce' },
    ],
    socialLinks: [
      { platform: 'Facebook', url: 'https://facebook.com/espositocowhorses' },
    ],
  },
  {
    id: 'rider-006',
    name: 'Paolo Santini',
    bio: 'Cavaliere umbro specializzato nelle discipline all-around: western pleasure, horsemanship e trail. Giudice federale FISE e formatore di nuovi giudici western. Paolo rappresenta l\'eleganza e la precisione dell\'equitazione western classica e compete regolarmente ai campionati nazionali.',
    region: 'Umbria',
    sponsors: ['Dale Chavez', 'Wrangler'],
    horses: ['horse-006'],
    results: [
      { eventName: 'AIQH National Show', date: '2022-07-14', discipline: 'western-pleasure', placement: 1, location: 'Cremona' },
      { eventName: 'Campionati Nazionali FISE', date: '2023-09-18', discipline: 'trail', placement: 2, score: 73.0, location: 'Arezzo' },
      { eventName: 'AIQH National Show', date: '2024-07-12', discipline: 'horsemanship', placement: 1, score: 74.5, location: 'Cremona' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/paolosantini_western' },
    ],
  },
  {
    id: 'rider-007',
    name: 'Giovanni Trentini',
    bio: 'Trainer professionista con base in Trentino-Alto Adige. Dopo aver lavorato per cinque anni in un ranch nel Montana, e tornato in Italia per fondare l\'Allevamento Stella del Nord. Specializzato in reining e nella preparazione di giovani stalloni, Giovanni combina la tradizione americana con la sensibilita europea.',
    region: 'Trentino-Alto Adige',
    sponsors: ['Bob\'s Custom Saddles', 'Purina'],
    horses: ['horse-009'],
    results: [
      { eventName: 'IRHA Futurity', date: '2023-10-08', discipline: 'reining', placement: 6, score: 215.0, location: 'Cremona' },
      { eventName: 'NRHA Italian Derby', date: '2024-04-18', discipline: 'reining', placement: 2, score: 220.0, location: 'Cremona' },
      { eventName: 'NRHA European Championship', date: '2025-06-21', discipline: 'reining', placement: 3, score: 219.5, location: 'Givrins' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/trentini_reining' },
      { platform: 'YouTube', url: 'https://youtube.com/@stelladelnordranch' },
    ],
  },
  {
    id: 'rider-008',
    name: 'Valentina Ferrara',
    bio: 'Amazzone pugliese e allevatrice di Paint Horse, Valentina e un punto di riferimento per le discipline all-around nel Sud Italia. Compete in trail, ranch riding e horsemanship con risultati eccellenti a livello nazionale. Organizza stage per principianti nella sua struttura a Lecce e promuove l\'equitazione western femminile.',
    region: 'Puglia',
    sponsors: ['Teskey\'s Saddle Shop', 'Cinch'],
    horses: ['horse-010'],
    results: [
      { eventName: 'AIQH National Show', date: '2023-07-13', discipline: 'trail', placement: 3, score: 72.5, location: 'Cremona' },
      { eventName: 'Campionati Nazionali FISE', date: '2024-09-19', discipline: 'ranch-riding', placement: 1, score: 75.5, location: 'Arezzo' },
      { eventName: 'Coppa Italia Horsemanship', date: '2025-03-08', discipline: 'horsemanship', placement: 2, score: 73.0, location: 'Bologna' },
    ],
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/valentinaferrara_ph' },
      { platform: 'Facebook', url: 'https://facebook.com/ferrarapainthorses' },
    ],
  },
];
