"use client";

import { useState } from "react";
import {
  Plane,
  MapPin,
  Calendar,
  DollarSign,
  Compass,
  Globe,
  Sun,
  ChevronRight,
  ArrowRight,
  Users,
  Check,
} from "lucide-react";
import { destinations } from "@/lib/data/travel";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */
const countryFlags: Record<string, string> = {
  Italia: "🇮🇹",
  USA: "🇺🇸",
  Austria: "🇦🇹",
  Spagna: "🇪🇸",
  Argentina: "🇦🇷",
};

const regionTabs = [
  { key: "all", label: "Tutte", icon: <Globe className="w-4 h-4" /> },
  { key: "Italia", label: "Italia", flag: "🇮🇹" },
  { key: "USA", label: "USA", flag: "🇺🇸" },
  {
    key: "Europa",
    label: "Europa",
    icon: <Compass className="w-4 h-4" />,
  },
  {
    key: "Sud America",
    label: "Sud America",
    icon: <Plane className="w-4 h-4" />,
  },
];

function matchRegion(country: string, tab: string): boolean {
  if (tab === "all") return true;
  if (tab === "Italia") return country === "Italia";
  if (tab === "USA") return country === "USA";
  if (tab === "Europa")
    return ["Austria", "Spagna"].includes(country);
  if (tab === "Sud America") return country === "Argentina";
  return true;
}

const budgetColors: Record<string, string> = {
  "€": "bg-brand-sage/15 text-brand-sage",
  "€-€€": "bg-brand-sage/15 text-brand-sage",
  "€€": "bg-brand-gold/15 text-brand-gold",
  "€€-€€€": "bg-brand-gold/15 text-brand-gold",
  "€€€": "bg-brand-terra/15 text-brand-terra",
  "€€€-€€€€": "bg-brand-terra/15 text-brand-terra",
  "€€€€": "bg-brand-terra/20 text-brand-terra-dark",
};

const countryGradients: Record<string, string> = {
  Italia: "from-brand-sage/30 via-brand-panna-dark to-brand-terra/20",
  USA: "from-brand-denim/30 via-brand-terra/15 to-brand-gold/20",
  Austria: "from-brand-terra/20 via-brand-panna-dark to-brand-sage/20",
  Spagna: "from-brand-gold/25 via-brand-terra/15 to-brand-cuoio/20",
  Argentina: "from-brand-denim/20 via-brand-panna-dark to-brand-gold/25",
};

/* ------------------------------------------------------------------ */
/*  Mock group trips                                                   */
/* ------------------------------------------------------------------ */
const groupTrips = [
  {
    id: 1,
    title: "Texas Ranch Tour",
    dates: "15-25 ottobre 2026",
    price: "da 3.200",
    spots: 12,
    spotsLeft: 4,
    itinerary: [
      "Volo Roma/Milano - Dallas Fort Worth",
      "3 notti a Fort Worth: Stockyards, Billy Bob's, shopping western",
      "4 notti in ranch nell'Hill Country: lezioni, trail ride, cattle work",
      "1 notte a San Antonio: Alamo e River Walk",
      "Visita a un allevamento Quarter Horse AQHA",
    ],
  },
  {
    id: 2,
    title: "Andalusia a Cavallo",
    dates: "8-14 maggio 2026",
    price: "da 1.850",
    spots: 16,
    spotsLeft: 7,
    itinerary: [
      "Volo diretto per Siviglia",
      "Feria del Caballo a Jerez de la Frontera",
      "Real Escuela Andaluza del Arte Ecuestre",
      "Ranch western nella Sierra de Grazalema",
      "Lezione di doma vaquera e degustazione sherry",
    ],
  },
  {
    id: 3,
    title: "Pampa Argentina Experience",
    dates: "5-16 marzo 2027",
    price: "da 3.800",
    spots: 10,
    spotsLeft: 6,
    itinerary: [
      "Volo Roma - Buenos Aires",
      "2 notti Buenos Aires: San Telmo, Feria de Mataderos",
      "5 notti in estancia nella Pampa: lavoro con i gauchos",
      "Asado tradizionale e partita di polo",
      "Escursione a cavallo nella Pampa infinita",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function ViaggiPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = destinations.filter((d) => matchRegion(d.country, activeTab));

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  HERO / PAGE HEADER                                          */}
      {/* ============================================================ */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-denim/20 via-brand-panna-dark to-brand-gold/10" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_30%,rgba(54,69,79,0.5),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(218,165,32,0.4),transparent_50%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-gold/15 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Plane className="w-4 h-4" />
            {destinations.length} destinazioni selezionate
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-4">
            Viaggi &{" "}
            <span className="text-brand-terra">Vacanze Western</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed">
            Esperienze western nel mondo per cavalieri e appassionati
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  COUNTRY / REGION TABS                                       */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 -mt-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <div className="flex flex-wrap gap-3 justify-center">
              {regionTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.key
                      ? "bg-brand-terra text-brand-panna shadow-md"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {tab.flag ? (
                    <span className="text-base">{tab.flag}</span>
                  ) : (
                    tab.icon
                  )}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  DESTINATION CARDS                                           */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              destinazioni
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((dest) => (
              <div
                key={dest.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Large gradient header */}
                <div
                  className={`relative h-48 sm:h-56 bg-gradient-to-br ${
                    countryGradients[dest.country] ||
                    "from-brand-denim/20 via-brand-panna-dark to-brand-gold/20"
                  } flex flex-col items-center justify-center px-6`}
                >
                  <span className="text-5xl mb-3">
                    {countryFlags[dest.country] || "🌍"}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-card-foreground text-center group-hover:text-brand-terra transition-colors">
                    {dest.name}
                  </h3>

                  {/* Country / region info */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-card/80 backdrop-blur-sm text-foreground px-3 py-1.5 rounded-full text-xs font-semibold">
                      <Globe className="w-3 h-3" />
                      {dest.country}
                    </span>
                  </div>

                  {/* Budget indicator */}
                  {dest.budget && (
                    <div className="absolute top-4 right-4">
                      <span
                        className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                          budgetColors[dest.budget] ||
                          "bg-brand-gold/15 text-brand-gold"
                        }`}
                      >
                        Budget: {dest.budget}
                      </span>
                    </div>
                  )}

                  {/* Best season badge */}
                  {dest.bestSeason && (
                    <div className="absolute bottom-4 right-4">
                      <span className="inline-flex items-center gap-1 bg-card/80 backdrop-blur-sm text-foreground px-2.5 py-1 rounded-full text-xs font-medium">
                        <Sun className="w-3 h-3 text-brand-gold" />
                        {dest.bestSeason.length > 40
                          ? dest.bestSeason.substring(0, 40) + "..."
                          : dest.bestSeason}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {dest.description}
                  </p>

                  {/* Highlights */}
                  {dest.highlights.length > 0 && (
                    <div className="mb-5">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Highlights
                      </h4>
                      <ul className="space-y-2">
                        {dest.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2 text-sm text-card-foreground"
                          >
                            <ChevronRight className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                            {hl}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Season + Budget row */}
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    {dest.bestSeason && (
                      <span className="inline-flex items-center gap-1.5 bg-brand-sage/10 text-brand-sage text-xs font-medium px-3 py-1.5 rounded-full">
                        <Calendar className="w-3 h-3" />
                        {dest.bestSeason.length > 30
                          ? dest.bestSeason.substring(0, 30) + "..."
                          : dest.bestSeason}
                      </span>
                    )}
                    {dest.budget && (
                      <span className="inline-flex items-center gap-1.5 bg-brand-gold/10 text-brand-gold text-xs font-medium px-3 py-1.5 rounded-full">
                        <DollarSign className="w-3 h-3" />
                        {dest.budget}
                      </span>
                    )}
                  </div>

                  {/* CTA button */}
                  <button className="w-full inline-flex items-center justify-center gap-2 bg-brand-terra hover:bg-brand-terra-dark text-brand-panna font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm group/btn">
                    <Compass className="w-4 h-4" />
                    Scopri di piu
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Plane className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                Nessuna destinazione trovata
              </h3>
              <p className="text-muted-foreground">
                Prova a selezionare un&apos;altra regione.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PROSSIMI VIAGGI ORGANIZZATI                                 */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-gold/15 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Users className="w-4 h-4" />
              Viaggi di gruppo
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
              Prossimi Viaggi Organizzati
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Viaggi di gruppo accompagnati, organizzati per cavalieri e
              appassionati western italiani.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {groupTrips.map((trip) => (
              <div
                key={trip.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Trip header */}
                <div className="bg-gradient-to-br from-brand-denim to-brand-terra-dark p-6">
                  <h3 className="font-serif text-xl font-bold text-brand-panna mb-2">
                    {trip.title}
                  </h3>
                  <div className="flex items-center gap-2 text-brand-panna/70 text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    {trip.dates}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-brand-gold font-serif">
                      &euro; {trip.price}
                    </span>
                    <span className="text-sm text-brand-panna/60">
                      / persona
                    </span>
                  </div>
                </div>

                {/* Spots left */}
                <div className="px-6 py-3 bg-muted/50 border-b border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Posti disponibili
                    </span>
                    <span className="font-bold text-brand-terra">
                      {trip.spotsLeft} / {trip.spots}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2 h-1.5 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-terra rounded-full transition-all duration-500"
                      style={{
                        width: `${
                          ((trip.spots - trip.spotsLeft) / trip.spots) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                {/* Itinerary */}
                <div className="p-6">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Itinerario
                  </h4>
                  <ul className="space-y-2.5">
                    {trip.itinerary.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-card-foreground"
                      >
                        <Check className="w-4 h-4 text-brand-sage flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="px-6 pb-6">
                  <button className="w-full bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm">
                    Richiedi informazioni
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA BANNER                                                  */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-terra to-brand-denim rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-panna/5 rounded-full blur-2xl" />

            <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-panna mb-4">
                Vuoi organizzare un viaggio western?
              </h2>
              <p className="text-brand-panna/80 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Contattaci per un preventivo personalizzato. Organizziamo viaggi
                su misura per gruppi e individuali in tutto il mondo.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base">
                  <Plane className="w-5 h-5" />
                  Richiedi Preventivo
                </button>
                <button className="inline-flex items-center gap-2 border-2 border-brand-panna/60 hover:border-brand-panna text-brand-panna hover:bg-brand-panna/10 font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 text-base">
                  <MapPin className="w-5 h-5" />
                  Suggerisci Destinazione
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
