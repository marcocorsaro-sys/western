"use client";

import { useState } from "react";
import {
  MapPin,
  Star,
  Mountain,
  Users,
  Calendar,
  Award,
  Phone,
  Globe,
  ChevronDown,
  Check,
} from "lucide-react";
import { ranches } from "@/lib/data/ranches";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */
const allRegions = Array.from(new Set(ranches.map((r) => r.region))).sort();

const allDisciplines = Array.from(
  new Set(ranches.flatMap((r) => r.disciplines))
).sort();

const levelLabels: Record<string, string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzato: "Avanzato",
};

const levelColors: Record<string, string> = {
  principiante: "bg-brand-sage/20 text-brand-sage",
  intermedio: "bg-brand-gold/20 text-brand-gold",
  avanzato: "bg-brand-terra/20 text-brand-terra",
};

const disciplineColors = [
  "bg-brand-terra/15 text-brand-terra",
  "bg-brand-gold/15 text-brand-gold",
  "bg-brand-sage/15 text-brand-sage",
  "bg-brand-cuoio/15 text-brand-cuoio",
  "bg-brand-denim/15 text-brand-denim-light",
];

const serviceIcons: Record<string, React.ReactNode> = {
  Pensione: <Mountain className="w-3.5 h-3.5" />,
  Lezioni: <Users className="w-3.5 h-3.5" />,
  Addestramento: <Award className="w-3.5 h-3.5" />,
  Clinic: <Calendar className="w-3.5 h-3.5" />,
  Alloggio: <Globe className="w-3.5 h-3.5" />,
  default: <Check className="w-3.5 h-3.5" />,
};

function getServiceIcon(service: string) {
  for (const key of Object.keys(serviceIcons)) {
    if (key !== "default" && service.toLowerCase().includes(key.toLowerCase())) {
      return serviceIcons[key];
    }
  }
  return serviceIcons.default;
}

/* ------------------------------------------------------------------ */
/*  Mock vacation packages                                             */
/* ------------------------------------------------------------------ */
const vacationPackages = [
  {
    id: 1,
    name: "Ranch Experience Weekend",
    duration: "3 giorni / 2 notti",
    price: "da 450",
    activities: [
      "Lezione di monta western",
      "Passeggiata a cavallo al tramonto",
      "Esperienza di ranch sorting con i bovini",
      "Cena BBQ sotto le stelle",
      "Alloggio in agriturismo",
    ],
  },
  {
    id: 2,
    name: "Settimana Western Immersiva",
    duration: "7 giorni / 6 notti",
    price: "da 1.200",
    activities: [
      "6 lezioni di equitazione western",
      "Clinic di reining con trainer professionista",
      "Escursione a cavallo di mezza giornata",
      "Visita a un allevamento Quarter Horse",
      "Pensione completa e alloggio",
    ],
  },
  {
    id: 3,
    name: "Cowboy Camp Famiglia",
    duration: "5 giorni / 4 notti",
    price: "da 890",
    activities: [
      "Lezioni western per adulti e bambini",
      "Esperienza fattoria didattica",
      "Passeggiata a cavallo per tutta la famiglia",
      "Laboratorio di selleria base",
      "Mezza pensione e alloggio in ranch",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function RanchPage() {
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("all");

  const filtered = ranches.filter((ranch) => {
    if (selectedRegion !== "all" && ranch.region !== selectedRegion) return false;
    if (
      selectedLevel !== "all" &&
      !ranch.level.includes(selectedLevel as "principiante" | "intermedio" | "avanzato")
    )
      return false;
    if (
      selectedDiscipline !== "all" &&
      !ranch.disciplines.includes(selectedDiscipline)
    )
      return false;
    return true;
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  HERO / PAGE HEADER                                          */}
      {/* ============================================================ */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-sage/20 via-brand-panna-dark to-brand-terra/10" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(135,169,107,0.5),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(160,82,45,0.3),transparent_50%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-sage/15 text-brand-sage px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Mountain className="w-4 h-4" />
            {ranches.length} ranch in tutta Italia
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-4">
            Ranch &{" "}
            <span className="text-brand-terra">Hospitality</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed">
            I migliori ranch italiani per esperienze western autentiche
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  MAP PLACEHOLDER                                             */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 -mt-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-denim via-brand-denim to-brand-terra-dark rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-[0.07]">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(250,240,230,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(250,240,230,0.3) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
            </div>
            {/* Decorative dots for "cities" */}
            <div className="absolute inset-0 overflow-hidden">
              {[
                { top: "30%", left: "35%", size: "w-3 h-3" },
                { top: "25%", left: "55%", size: "w-2.5 h-2.5" },
                { top: "45%", left: "42%", size: "w-2 h-2" },
                { top: "55%", left: "50%", size: "w-3 h-3" },
                { top: "65%", left: "55%", size: "w-2 h-2" },
                { top: "20%", left: "45%", size: "w-2.5 h-2.5" },
                { top: "40%", left: "30%", size: "w-2 h-2" },
                { top: "75%", left: "48%", size: "w-2.5 h-2.5" },
              ].map((dot, i) => (
                <div
                  key={i}
                  className={`absolute ${dot.size} bg-brand-gold/40 rounded-full`}
                  style={{ top: dot.top, left: dot.left }}
                />
              ))}
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center py-20 sm:py-28 px-6">
              <div className="bg-brand-panna/10 backdrop-blur-sm rounded-full p-4 mb-4">
                <MapPin className="w-8 h-8 text-brand-gold" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-panna mb-2 text-center">
                Mappa interattiva dei ranch
              </h3>
              <p className="text-brand-panna/60 text-base">
                Mapbox in arrivo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FILTER BAR                                                  */}
      {/* ============================================================ */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center">
              {/* Region dropdown */}
              <div className="relative w-full sm:w-auto">
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Regione
                </label>
                <div className="relative">
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="appearance-none w-full sm:w-52 bg-muted border border-border rounded-lg px-4 py-2.5 pr-10 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/40 cursor-pointer"
                  >
                    <option value="all">Tutte le regioni</option>
                    {allRegions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Level pills */}
              <div className="w-full sm:w-auto">
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Livello
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedLevel("all")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedLevel === "all"
                        ? "bg-brand-terra text-brand-panna shadow-md"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    Tutti
                  </button>
                  {Object.entries(levelLabels).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() =>
                        setSelectedLevel(selectedLevel === key ? "all" : key)
                      }
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedLevel === key
                          ? "bg-brand-terra text-brand-panna shadow-md"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Discipline dropdown */}
              <div className="relative w-full sm:w-auto">
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Disciplina
                </label>
                <div className="relative">
                  <select
                    value={selectedDiscipline}
                    onChange={(e) => setSelectedDiscipline(e.target.value)}
                    className="appearance-none w-full sm:w-52 bg-muted border border-border rounded-lg px-4 py-2.5 pr-10 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/40 cursor-pointer"
                  >
                    <option value="all">Tutte le discipline</option>
                    {allDisciplines.map((d) => (
                      <option key={d} value={d}>
                        {d
                          .replace(/-/g, " ")
                          .replace(/\b\w/g, (c) => c.toUpperCase())}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Active filter count */}
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                ranch trovati
              </p>
              {(selectedRegion !== "all" ||
                selectedLevel !== "all" ||
                selectedDiscipline !== "all") && (
                <button
                  onClick={() => {
                    setSelectedRegion("all");
                    setSelectedLevel("all");
                    setSelectedDiscipline("all");
                  }}
                  className="text-sm text-brand-terra hover:text-brand-terra-dark font-medium transition-colors"
                >
                  Rimuovi filtri
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  RANCH CARDS                                                 */}
      {/* ============================================================ */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filtered.map((ranch) => (
              <div
                key={ranch.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image placeholder */}
                <div className="relative h-56 bg-gradient-to-br from-brand-sage/20 via-brand-panna-dark to-brand-cuoio-light/30 flex items-center justify-center">
                  <Mountain className="w-16 h-16 text-brand-sage/30" />
                  {/* Region badge on image */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-brand-denim/80 backdrop-blur-sm text-brand-panna px-3 py-1.5 rounded-full text-xs font-semibold">
                      <MapPin className="w-3 h-3" />
                      {ranch.region}
                    </span>
                  </div>
                  {/* Rating on image */}
                  {ranch.rating && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 bg-brand-gold/90 backdrop-blur-sm text-brand-denim px-3 py-1.5 rounded-full text-xs font-bold">
                        <Star className="w-3 h-3 fill-brand-denim" />
                        {ranch.rating}
                      </span>
                    </div>
                  )}
                  {/* Price range badge */}
                  {ranch.priceRange && (
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-card/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-bold">
                        {ranch.priceRange}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Name & rating row */}
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-card-foreground mb-2">
                    {ranch.name}
                  </h3>

                  {/* Star rating display */}
                  {ranch.rating && (
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(ranch.rating!)
                              ? "fill-brand-gold text-brand-gold"
                              : i < ranch.rating!
                              ? "fill-brand-gold/50 text-brand-gold/50"
                              : "text-border"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-sm text-muted-foreground">
                        ({ranch.rating})
                      </span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {ranch.description}
                  </p>

                  {/* Discipline tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {ranch.disciplines.map((disc, i) => (
                      <span
                        key={disc}
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                          disciplineColors[i % disciplineColors.length]
                        }`}
                      >
                        {disc
                          .replace(/-/g, " ")
                          .replace(/\b\w/g, (c) => c.toUpperCase())}
                      </span>
                    ))}
                  </div>

                  {/* Level indicators */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {ranch.level.map((lvl) => (
                      <span
                        key={lvl}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${levelColors[lvl]}`}
                      >
                        {levelLabels[lvl]}
                      </span>
                    ))}
                  </div>

                  {/* Services list */}
                  <div className="border-t border-border pt-4 mb-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Servizi
                    </h4>
                    <div className="grid grid-cols-2 gap-1.5">
                      {ranch.services.slice(0, 6).map((svc) => (
                        <div
                          key={svc}
                          className="flex items-center gap-1.5 text-xs text-muted-foreground"
                        >
                          <span className="text-brand-sage flex-shrink-0">
                            {getServiceIcon(svc)}
                          </span>
                          {svc}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Badge row */}
                  {ranch.badges.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {ranch.badges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-gold text-xs font-semibold px-2.5 py-1 rounded-full border border-brand-gold/20"
                        >
                          <Award className="w-3 h-3" />
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <button className="flex-1 bg-brand-terra hover:bg-brand-terra-dark text-brand-panna font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm">
                      Prenota
                    </button>
                    <button className="flex-1 border-2 border-brand-terra text-brand-terra hover:bg-brand-terra/10 font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 text-sm">
                      Dettagli
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Mountain className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                Nessun ranch trovato
              </h3>
              <p className="text-muted-foreground">
                Prova a modificare i filtri per trovare il ranch perfetto per te.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  RANCH VACATION PACKAGES                                     */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-terra/10 text-brand-terra px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Calendar className="w-4 h-4" />
              Pacchetti vacanza
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
              Ranch Vacation
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Pacchetti vacanza western all-inclusive nei migliori ranch d&apos;Italia.
              Vivi l&apos;esperienza cowboy completa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {vacationPackages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`relative bg-card border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  idx === 1
                    ? "border-brand-gold shadow-lg md:scale-105"
                    : "border-border"
                }`}
              >
                {idx === 1 && (
                  <div className="bg-brand-gold text-brand-denim text-center text-xs font-bold py-1.5 uppercase tracking-wider">
                    Piu popolare
                  </div>
                )}

                {/* Package header */}
                <div
                  className={`p-6 ${
                    idx === 1
                      ? "bg-gradient-to-br from-brand-gold/10 to-brand-terra/5"
                      : "bg-gradient-to-br from-brand-sage/5 to-brand-panna-dark/50"
                  }`}
                >
                  <h3 className="font-serif text-xl font-bold text-card-foreground mb-1">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {pkg.duration}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-brand-terra font-serif">
                      &euro; {pkg.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      / persona
                    </span>
                  </div>
                </div>

                {/* Activities */}
                <div className="p-6">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Include
                  </h4>
                  <ul className="space-y-2.5">
                    {pkg.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2 text-sm text-card-foreground"
                      >
                        <Check className="w-4 h-4 text-brand-sage flex-shrink-0 mt-0.5" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="px-6 pb-6">
                  <button
                    className={`w-full font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm ${
                      idx === 1
                        ? "bg-brand-gold hover:bg-brand-gold-light text-brand-denim"
                        : "bg-brand-terra hover:bg-brand-terra-dark text-brand-panna"
                    }`}
                  >
                    Prenota ora
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CONTACT CTA                                                 */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-sage/90 to-brand-denim rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-panna/5 rounded-full blur-2xl" />

            <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-panna mb-4">
                Non trovi il ranch giusto?
              </h2>
              <p className="text-brand-panna/80 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Contattaci e ti aiuteremo a trovare la struttura western
                perfetta per le tue esigenze.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base">
                  <Phone className="w-5 h-5" />
                  Contattaci
                </button>
                <button className="inline-flex items-center gap-2 border-2 border-brand-panna/60 hover:border-brand-panna text-brand-panna hover:bg-brand-panna/10 font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 text-base">
                  <Globe className="w-5 h-5" />
                  Suggerisci un Ranch
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
