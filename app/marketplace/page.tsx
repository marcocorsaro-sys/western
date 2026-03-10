"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  MapPin,
  Calendar,
  Phone,
  Plus,
  SlidersHorizontal,
  X,
  ChevronDown,
  Euro,
} from "lucide-react";
import type { MarketplaceListing } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Mock data — 12 listings                                            */
/* ------------------------------------------------------------------ */
const mockListings: MarketplaceListing[] = [
  // 6 cavalli
  {
    id: "ml-001",
    type: "cavallo",
    title: "Smart Chic Olena — Quarter Horse Reining",
    description:
      "Castrone di 7 anni, figlio di Smart Chic Olena. Training avanzato in reining, punteggi oltre 70 in NRHA. Carattere docile, adatto anche a cavalieri intermedi. Visibile su appuntamento.",
    price: 25000,
    location: "Cremona",
    region: "Lombardia",
    discipline: "Reining",
    contact: "+39 333 1234567",
    createdAt: "2026-03-01",
  },
  {
    id: "ml-002",
    type: "cavallo",
    title: "Miss Dual Peppy — Giumenta Cutting",
    description:
      "Giumenta di 6 anni con record in gara di cutting regionale. Linea di sangue Dual Pep x Peptoboonsmal. AQHA registrata. Eccellente predisposizione al lavoro con il bestiame.",
    price: 18000,
    location: "Arezzo",
    region: "Toscana",
    discipline: "Cutting",
    contact: "+39 347 9876543",
    createdAt: "2026-02-25",
  },
  {
    id: "ml-003",
    type: "cavallo",
    title: "Whizard Jac — Stallone Prospect",
    description:
      "Puledro di 3 anni da Topsail Whiz. Inizio doma, mostra grande talento e atletismo. Ideale per chi cerca un progetto futurity. Radiografato, tutto in regola.",
    price: 12000,
    location: "Padova",
    region: "Veneto",
    discipline: "Reining",
    contact: "+39 340 5551234",
    createdAt: "2026-03-05",
  },
  {
    id: "ml-004",
    type: "cavallo",
    title: "Spark N Whiz — Quarter Horse Barrel",
    description:
      "Giumenta di 8 anni, esperta di barrel racing. Tempi competitivi a livello regionale. Molto veloce e reattiva. Perfetta per cavaliere esperto in speed event.",
    price: 15000,
    location: "Grosseto",
    region: "Toscana",
    discipline: "Barrel Racing",
    contact: "+39 320 6789012",
    createdAt: "2026-02-18",
  },
  {
    id: "ml-005",
    type: "cavallo",
    title: "Colonel Freckles Son — Trail Horse",
    description:
      "Castrone di 12 anni, perfetto cavallo da trail e passeggiata. Tranquillissimo, adatto a principianti e famiglie. AQHA registrato. Ferrato e vaccinato.",
    price: 8000,
    location: "Perugia",
    region: "Umbria",
    discipline: "Trail",
    contact: "+39 338 4443322",
    createdAt: "2026-02-10",
  },
  {
    id: "ml-006",
    type: "cavallo",
    title: "Lenas Sugarman — Working Cow Horse",
    description:
      "Castrone di 9 anni con esperienza in working cow horse e ranch sorting. Versatile e affidabile. Ottima bocca, collo morbido. Ideale per un cavaliere all-around.",
    price: 20000,
    location: "Brescia",
    region: "Lombardia",
    discipline: "Working Cow Horse",
    contact: "+39 335 7778899",
    createdAt: "2026-03-07",
  },
  // 3 selle/attrezzatura
  {
    id: "ml-007",
    type: "sella",
    title: "Cactus Saddlery Reining Pro — Come Nuova",
    description:
      "Sella Cactus Saddlery da reining, taglia 16\". Usata pochissimo, condizioni eccellenti. Albero in legno ricoperto, sedile in pelle scamosciata. Include cinghia e sottosella.",
    price: 3200,
    location: "Bologna",
    region: "Emilia-Romagna",
    contact: "+39 348 1112233",
    createdAt: "2026-02-28",
  },
  {
    id: "ml-008",
    type: "attrezzatura",
    title: "Set Completo Protezioni Classic Equine",
    description:
      "Set di 4 protezioni Classic Equine Legacy taglia media: due anteriori e due posteriori. Colore cioccolato. Usate una stagione, ottimo stato. Vendo per cambio taglia.",
    price: 180,
    location: "Verona",
    region: "Veneto",
    contact: "+39 342 5556677",
    createdAt: "2026-03-02",
  },
  {
    id: "ml-009",
    type: "sella",
    title: "Circle Y Trail — Flex2 Tree 17\"",
    description:
      "Sella Circle Y da trail con sistema Flex2 Tree. Molto comoda per lunghe passeggiate. Pelle lavorata con motivo floreale. Buone condizioni generali.",
    price: 1800,
    location: "Torino",
    region: "Piemonte",
    contact: "+39 331 8889900",
    createdAt: "2026-02-15",
  },
  // 3 stalloni
  {
    id: "ml-010",
    type: "stallone",
    title: "Gunners Special Nite — Monta 2026",
    description:
      "Stallone NRHA Money Earner, figlio di Gunner. Disponibile per la stagione di monta 2026. LFG garantita. Seme fresco e congelato disponibile. Contattare per informazioni e tariffe.",
    price: 1500,
    location: "Cremona",
    region: "Lombardia",
    discipline: "Reining",
    contact: "+39 333 2223344",
    createdAt: "2026-01-15",
  },
  {
    id: "ml-011",
    type: "stallone",
    title: "Dual Smart Rey — Monta Cutting",
    description:
      "Stallone con record in cutting: NCHA earner oltre $50.000. Linea di sangue Dual Rey x Smart Little Lena. Seme congelato disponibile per spedizione in tutta Italia.",
    price: 2000,
    location: "Arezzo",
    region: "Toscana",
    discipline: "Cutting",
    contact: "+39 347 6665544",
    createdAt: "2026-02-01",
  },
  {
    id: "ml-012",
    type: "stallone",
    title: "French Streaktovegas — Barrel Sire",
    description:
      "Stallone specializzato in speed event con prodotti vincenti in barrel racing. Disponibile per monta naturale e IA. Tariffe agevolate per giumente con record in gara.",
    price: 1200,
    location: "Roma",
    region: "Lazio",
    discipline: "Barrel Racing",
    contact: "+39 339 3334455",
    createdAt: "2026-02-20",
  },
];

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */
const tabs = [
  { key: "tutti", label: "Tutti" },
  { key: "cavallo", label: "Cavalli" },
  { key: "sella-attrezzatura", label: "Selle & Attrezzatura" },
  { key: "stallone", label: "Stalloni" },
] as const;

const regions = [
  "Tutte le regioni",
  "Lombardia",
  "Toscana",
  "Veneto",
  "Emilia-Romagna",
  "Umbria",
  "Piemonte",
  "Lazio",
  "Sicilia",
  "Campania",
  "Puglia",
  "Sardegna",
];

const disciplines = [
  "Tutte le discipline",
  "Reining",
  "Cutting",
  "Barrel Racing",
  "Trail",
  "Working Cow Horse",
  "Ranch Sorting",
  "Halter",
];

type SortOption = "recenti" | "prezzo-asc" | "prezzo-desc";

const typeColors: Record<string, string> = {
  cavallo: "bg-brand-terra/15 text-brand-terra",
  sella: "bg-brand-cuoio/15 text-brand-cuoio",
  attrezzatura: "bg-brand-denim/15 text-brand-denim dark:bg-brand-denim-light/15 dark:text-brand-denim-light",
  stallone: "bg-brand-gold/15 text-brand-gold",
};

const typeLabels: Record<string, string> = {
  cavallo: "Cavallo",
  sella: "Sella",
  attrezzatura: "Attrezzatura",
  stallone: "Stallone",
};

/* ------------------------------------------------------------------ */
/*  Helper: format price                                               */
/* ------------------------------------------------------------------ */
function formatPrice(price?: number) {
  if (!price) return "Trattativa riservata";
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/* ------------------------------------------------------------------ */
/*  Helper: format date                                                */
/* ------------------------------------------------------------------ */
function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function MarketplacePage() {
  // State
  const [activeTab, setActiveTab] = useState<string>("tutti");
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("Tutte le regioni");
  const [selectedDiscipline, setSelectedDiscipline] = useState("Tutte le discipline");
  const [sortBy, setSortBy] = useState<SortOption>("recenti");
  const [showPublishMessage, setShowPublishMessage] = useState(false);

  // Filtering & sorting
  const filteredListings = useMemo(() => {
    let result = [...mockListings];

    // Tab filter
    if (activeTab === "cavallo") {
      result = result.filter((l) => l.type === "cavallo");
    } else if (activeTab === "sella-attrezzatura") {
      result = result.filter(
        (l) => l.type === "sella" || l.type === "attrezzatura"
      );
    } else if (activeTab === "stallone") {
      result = result.filter((l) => l.type === "stallone");
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q)
      );
    }

    // Price range
    if (minPrice) {
      result = result.filter((l) => (l.price ?? 0) >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter((l) => (l.price ?? Infinity) <= Number(maxPrice));
    }

    // Region
    if (selectedRegion !== "Tutte le regioni") {
      result = result.filter((l) => l.region === selectedRegion);
    }

    // Discipline
    if (selectedDiscipline !== "Tutte le discipline") {
      result = result.filter((l) => l.discipline === selectedDiscipline);
    }

    // Sort
    if (sortBy === "recenti") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sortBy === "prezzo-asc") {
      result.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    } else if (sortBy === "prezzo-desc") {
      result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }

    return result;
  }, [
    activeTab,
    searchQuery,
    minPrice,
    maxPrice,
    selectedRegion,
    selectedDiscipline,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  Page header                                                  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-panna mb-4 animate-fade-in">
            Marketplace
          </h1>
          <p className="text-brand-panna/80 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Cavalli, selle e attrezzatura western in vendita. Trova il tuo
            prossimo partner o l&apos;equipaggiamento perfetto.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  Tabs + search                                                */}
      {/* ============================================================ */}
      <section className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          {/* Tab row */}
          <div className="flex items-center gap-2 mb-3 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.key
                    ? "bg-brand-terra text-brand-panna shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-brand-terra/10 hover:text-brand-terra"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search + filter toggle */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cerca annunci..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/50 text-sm"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-200 ${
                showFilters
                  ? "bg-brand-terra text-brand-panna border-brand-terra"
                  : "bg-card border-border text-foreground hover:border-brand-terra/50"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filtri</span>
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  Content area                                                 */}
      {/* ============================================================ */}
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* ---- Filter sidebar ---- */}
            {showFilters && (
              <aside className="lg:w-72 flex-shrink-0">
                <div className="bg-card border border-border rounded-xl p-5 sticky top-36">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-serif font-semibold text-foreground">
                      Filtri
                    </h3>
                    <button
                      onClick={() => setShowFilters(false)}
                      className="lg:hidden text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Price range */}
                  <div className="mb-5">
                    <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-2">
                      <Euro className="w-3.5 h-3.5" />
                      Fascia di prezzo
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        placeholder="Min"
                        className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/50"
                      />
                      <span className="text-muted-foreground text-sm">—</span>
                      <input
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        placeholder="Max"
                        className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/50"
                      />
                    </div>
                  </div>

                  {/* Region */}
                  <div className="mb-5">
                    <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      Regione
                    </label>
                    <div className="relative">
                      <select
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                        className="w-full px-3 py-2 pr-8 rounded-lg bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/50 appearance-none"
                      >
                        {regions.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Discipline */}
                  <div className="mb-5">
                    <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-2">
                      <Filter className="w-3.5 h-3.5" />
                      Disciplina
                    </label>
                    <div className="relative">
                      <select
                        value={selectedDiscipline}
                        onChange={(e) => setSelectedDiscipline(e.target.value)}
                        className="w-full px-3 py-2 pr-8 rounded-lg bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/50 appearance-none"
                      >
                        {disciplines.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Sort */}
                  <div className="mb-5">
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Ordina per
                    </label>
                    <div className="space-y-1.5">
                      {[
                        {
                          value: "recenti" as SortOption,
                          label: "Piu recenti",
                        },
                        {
                          value: "prezzo-asc" as SortOption,
                          label: "Prezzo crescente",
                        },
                        {
                          value: "prezzo-desc" as SortOption,
                          label: "Prezzo decrescente",
                        },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setSortBy(option.value)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                            sortBy === option.value
                              ? "bg-brand-terra/10 text-brand-terra font-medium"
                              : "text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reset */}
                  <button
                    onClick={() => {
                      setMinPrice("");
                      setMaxPrice("");
                      setSelectedRegion("Tutte le regioni");
                      setSelectedDiscipline("Tutte le discipline");
                      setSortBy("recenti");
                      setSearchQuery("");
                    }}
                    className="w-full text-center text-sm text-brand-terra hover:text-brand-terra-dark font-medium py-2 border border-brand-terra/30 rounded-lg hover:bg-brand-terra/5 transition-colors"
                  >
                    Resetta filtri
                  </button>
                </div>
              </aside>
            )}

            {/* ---- Main content ---- */}
            <div className="flex-1">
              {/* Results count */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground text-sm">
                  <span className="font-semibold text-foreground">
                    {filteredListings.length}
                  </span>{" "}
                  {filteredListings.length === 1
                    ? "annuncio trovato"
                    : "annunci trovati"}
                </p>
                <button
                  onClick={() => setShowPublishMessage(true)}
                  className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-5 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Pubblica Annuncio
                </button>
              </div>

              {/* Publish message banner */}
              {showPublishMessage && (
                <div className="mb-6 bg-brand-gold/10 border border-brand-gold/30 rounded-xl p-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      Registrati per pubblicare annunci
                    </p>
                    <p className="text-muted-foreground text-sm mt-1">
                      La funzionalita di pubblicazione annunci e in fase di
                      sviluppo e sara disponibile a breve. Registrati per
                      ricevere una notifica quando sara attiva.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowPublishMessage(false)}
                    className="text-muted-foreground hover:text-foreground flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Listing cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <div
                    key={listing.id}
                    className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Image placeholder */}
                    <div className="relative h-44 bg-gradient-to-br from-brand-cuoio-light/30 via-brand-panna-dark to-brand-sage/20 flex items-center justify-center">
                      <span className="text-5xl opacity-30">
                        {listing.type === "cavallo"
                          ? "🐎"
                          : listing.type === "stallone"
                          ? "🐴"
                          : listing.type === "sella"
                          ? "🪑"
                          : "🏷️"}
                      </span>
                      {/* Type badge */}
                      <span
                        className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
                          typeColors[listing.type] || "bg-muted text-muted-foreground"
                        }`}
                      >
                        {typeLabels[listing.type] || listing.type}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-serif font-semibold text-base text-card-foreground mb-2 line-clamp-2 group-hover:text-brand-terra transition-colors leading-snug">
                        {listing.title}
                      </h3>

                      {/* Price */}
                      <p className="text-xl font-bold text-brand-terra mb-3">
                        {formatPrice(listing.price)}
                      </p>

                      {/* Location */}
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-2">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        {listing.location}, {listing.region}
                      </div>

                      {/* Discipline tag */}
                      {listing.discipline && (
                        <span className="inline-block text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-md mb-3">
                          {listing.discipline}
                        </span>
                      )}

                      {/* Date */}
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                        <Calendar className="w-3 h-3 flex-shrink-0" />
                        {formatDate(listing.createdAt)}
                      </div>

                      {/* Contact button */}
                      <button className="w-full inline-flex items-center justify-center gap-2 bg-brand-terra/10 hover:bg-brand-terra hover:text-brand-panna text-brand-terra font-medium px-4 py-2.5 rounded-lg transition-all duration-200 text-sm">
                        <Phone className="w-4 h-4" />
                        Contatta
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Empty state */}
              {filteredListings.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-4xl mb-4">🔍</p>
                  <p className="text-lg text-muted-foreground mb-2">
                    Nessun annuncio trovato con i filtri selezionati.
                  </p>
                  <button
                    onClick={() => {
                      setMinPrice("");
                      setMaxPrice("");
                      setSelectedRegion("Tutte le regioni");
                      setSelectedDiscipline("Tutte le discipline");
                      setSearchQuery("");
                      setActiveTab("tutti");
                    }}
                    className="text-brand-terra hover:text-brand-terra-dark font-semibold text-sm"
                  >
                    Resetta tutti i filtri
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
