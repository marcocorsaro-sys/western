import type { Restaurant } from '../types';

export const restaurants: Restaurant[] = [
  {
    id: 'restaurant-001',
    name: 'Old West Saloon',
    type: 'steakhouse & saloon',
    region: 'Lazio',
    description:
      'Steakhouse a tema western nel cuore di Roma. Interni in legno e mattoni con selle appese al soffitto, poster di film western e musica country dal vivo il venerdi sera. Menu incentrato su tagli di carne alla griglia, costine BBQ e hamburger gourmet. Ampia selezione di bourbon e birre artigianali americane.',
    priceRange: '€€-€€€',
    lat: 41.8986,
    lng: 12.4769,
    rating: 4.3,
  },
  {
    id: 'restaurant-002',
    name: 'Texas Roadhouse Verona',
    type: 'ristorante tex-mex',
    region: 'Veneto',
    description:
      'Ristorante tex-mex vicino a Fieracavalli, diventato il punto di ritrovo della comunita western veronese. Fajitas, burritos, chili con carne e nachos preparati con ingredienti freschi. Durante Fieracavalli organizza serate speciali con line dance e musica country.',
    priceRange: '€€',
    lat: 45.4384,
    lng: 10.9916,
    rating: 4.1,
  },
  {
    id: 'restaurant-003',
    name: 'Ranch House Grill',
    type: 'steakhouse',
    region: 'Toscana',
    description:
      'Steakhouse nella campagna grossetana, a pochi chilometri dai principali centri western della Maremma. Carne di Chianina e Maremmana alla griglia, contorni rustici e dolci americani. Ambiente country con terrazza panoramica sulle colline. Organizza cene post-gara per gli eventi di ranch sorting.',
    priceRange: '€€€',
    lat: 42.7563,
    lng: 11.1128,
    rating: 4.6,
  },
  {
    id: 'restaurant-004',
    name: 'Il Rodeo',
    type: 'ristorante country',
    region: 'Emilia-Romagna',
    description:
      'Ristorante e birreria a tema western alla periferia di Bologna. Arredamento con cimeli del West americano, cappelli da cowboy e lasso alle pareti. Menu con piatti americani rivisitati all\'italiana: pulled pork su polenta, smoked brisket con salsa al Lambrusco. Sala per eventi e feste a tema.',
    priceRange: '€€',
    lat: 44.4732,
    lng: 11.3548,
    rating: 4.2,
  },
  {
    id: 'restaurant-005',
    name: 'Coyote Ugly Saloon',
    type: 'pub & grill',
    region: 'Lombardia',
    description:
      'Pub western a Milano con atmosfera da saloon del Far West. Hamburger giganti, onion rings, buffalo wings e una selezione di oltre 50 whiskey americani. Serate di line dance il mercoledi e musica country dal vivo il sabato. Punto di incontro per la comunita western milanese.',
    priceRange: '€€',
    lat: 45.4642,
    lng: 9.1900,
    rating: 4.0,
  },
  {
    id: 'restaurant-006',
    name: 'La Mandria BBQ',
    type: 'barbecue & smokehouse',
    region: 'Piemonte',
    description:
      'Smokehouse piemontese che unisce la tradizione del BBQ americano con i tagli di carne piemontese. Affumicatura lenta con legno di ciliegio e faggio per brisket, ribs e pulled pork dal sapore unico. Spazio esterno con tavoli in legno e falo per le sere d\'estate.',
    priceRange: '€€-€€€',
    lat: 45.0703,
    lng: 7.6869,
    rating: 4.5,
  },
  {
    id: 'restaurant-007',
    name: 'Mustang Sally\'s',
    type: 'diner americano',
    region: 'Campania',
    description:
      'Diner in stile anni \'50 americano sulla costiera sorrentina, nato dalla passione dei proprietari per il mondo western. Pancake e colazione all\'americana la mattina, burger e milkshake a pranzo, steak dinner la sera. Jukebox originale e decorazioni vintage.',
    priceRange: '€-€€',
    lat: 40.6263,
    lng: 14.3758,
    rating: 4.3,
  },
  {
    id: 'restaurant-008',
    name: 'Saloon di Sardegna',
    type: 'agriturismo western',
    region: 'Sardegna',
    description:
      'Agriturismo a tema western nell\'entroterra di Alghero, collegato al Centro Ippico Sa Mandra. Cucina sarda tradizionale servita in un ambiente country: porceddu arrosto, malloreddus, seadas e mirto. Dopo cena si balla country sotto le stelle. Perfetto per chi partecipa agli eventi equestri della zona.',
    priceRange: '€€',
    lat: 40.5577,
    lng: 8.3145,
    rating: 4.7,
  },
];
