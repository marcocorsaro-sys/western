"use client";

import { useState, useMemo } from "react";
import { horses } from "@/lib/data/horses";
import { disciplines } from "@/lib/data/disciplines";
import type { Horse } from "@/lib/types";
import { Award, Star, Trophy, Filter, User, MapPin } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const CURRENT_YEAR = new Date().getFullYear();
const FUTURITY_MIN_YEAR = CURRENT_YEAR - 4; // horses 2-4 years old

const futurityHorses = horses.filter((h) => h.birthYear >= FUTURITY_MIN_YEAR);

const allDisciplines = Array.from(
  new Set(futurityHorses.flatMap((h) => h.disciplines))
).sort();

const allSexes: Horse["sex"][] = ["stallone", "giumenta", "castrone"];
const sexLabel: Record<Horse["sex"], string> = {
  stallone: "Stallone",
  giumenta: "Giumenta",
  castrone: "Castrone",
};

const allBirthYears = Array.from(
  new Set(futurityHorses.map((h) => h.birthYear))
).sort((a, b) => b - a);

function disciplineName(slug: string): string {
  return disciplines.find((d) => d.slug === slug)?.name ?? slug;
}

function placementBadge(placement: number) {
  if (placement === 1)
    return "bg-brand-gold/20 text-brand-gold border border-brand-gold/40";
  if (placement === 2)
    return "bg-gray-200 text-gray-600 border border-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600";
  if (placement === 3)
    return "bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-900/40 dark:text-amber-400 dark:border-amber-700";
  return "bg-muted text-muted-foreground border border-border";
}

function formatEuro(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function FuturityPage() {
  const [filterDiscipline, setFilterDiscipline] = useState<string>("tutti");
  const [filterSex, setFilterSex] = useState<string>("tutti");
  const [filterYear, setFilterYear] = useState<string>("tutti");

  const filtered = useMemo(() => {
    return futurityHorses.filter((h) => {
      if (
        filterDiscipline !== "tutti" &&
        !h.disciplines.includes(filterDiscipline)
      )
        return false;
      if (filterSex !== "tutti" && h.sex !== filterSex) return false;
      if (filterYear !== "tutti" && h.birthYear !== Number(filterYear))
        return false;
      return true;
    });
  }, [filterDiscipline, filterSex, filterYear]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  HEADER                                                      */}
      {/* ============================================================ */}
      <section className="relative py-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%)]" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            Giovani Talenti
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-panna leading-tight mb-4">
            Futurity
          </h1>
          <p className="text-xl sm:text-2xl font-serif text-brand-gold mb-4">
            I Migliori Giovani Cavalli
          </p>
          <p className="max-w-2xl mx-auto text-brand-panna/80 text-lg leading-relaxed">
            Segui i migliori giovani Quarter Horse d&apos;Italia: cavalli di 2-4
            anni che rappresentano il futuro delle discipline western nel nostro
            paese. Pedigree, risultati e potenziale dei futuri campioni.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  FILTER BAR                                                  */}
      {/* ============================================================ */}
      <section className="sticky top-0 z-30 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Filter className="w-4 h-4 text-brand-terra" />
              Filtra
            </div>

            <div className="flex flex-wrap gap-3">
              {/* Discipline */}
              <select
                value={filterDiscipline}
                onChange={(e) => setFilterDiscipline(e.target.value)}
                className="bg-muted border border-border text-foreground text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-terra/50"
              >
                <option value="tutti">Tutte le discipline</option>
                {allDisciplines.map((d) => (
                  <option key={d} value={d}>
                    {disciplineName(d)}
                  </option>
                ))}
              </select>

              {/* Sex */}
              <select
                value={filterSex}
                onChange={(e) => setFilterSex(e.target.value)}
                className="bg-muted border border-border text-foreground text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-terra/50"
              >
                <option value="tutti">Tutti i sessi</option>
                {allSexes.map((s) => (
                  <option key={s} value={s}>
                    {sexLabel[s]}
                  </option>
                ))}
              </select>

              {/* Year */}
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="bg-muted border border-border text-foreground text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-terra/50"
              >
                <option value="tutti">Tutti gli anni</option>
                {allBirthYears.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <span className="text-sm text-muted-foreground ml-auto">
              {filtered.length} cavall{filtered.length === 1 ? "o" : "i"}
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  HORSE CARDS GRID                                            */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                Nessun cavallo trovato con i filtri selezionati.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((horse) => (
                <HorseCard key={horse.id} horse={horse} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Horse Card Component                                               */
/* ------------------------------------------------------------------ */
function HorseCard({ horse }: { horse: Horse }) {
  const lastResults = horse.results.slice(-3).reverse();
  const victories = horse.results.filter((r) => r.placement === 1).length;
  const podiums = horse.results.filter((r) => r.placement <= 3).length;

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
      {/* Gradient image placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-brand-terra/20 via-brand-cuoio-light/30 to-brand-gold/20 flex items-center justify-center">
        <span className="text-7xl opacity-40 group-hover:scale-110 transition-transform duration-300">
          🐴
        </span>
        {/* Age badge */}
        <div className="absolute top-3 right-3 bg-brand-denim/80 text-brand-panna text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
          {CURRENT_YEAR - horse.birthYear} anni
        </div>
        {/* Quick stats */}
        {victories > 0 && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-brand-gold/90 text-brand-denim text-xs font-bold px-2.5 py-1 rounded-full">
            <Trophy className="w-3 h-3" />
            {victories} vittori{victories === 1 ? "a" : "e"}
          </div>
        )}
      </div>

      <div className="p-5">
        {/* Horse name */}
        <h3 className="font-serif text-xl font-bold text-card-foreground mb-3 group-hover:text-brand-terra transition-colors">
          {horse.name}
        </h3>

        {/* Info chips */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-flex items-center gap-1 bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full">
            {sexLabel[horse.sex]}
          </span>
          <span className="inline-flex items-center gap-1 bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full">
            {horse.birthYear}
          </span>
          <span className="inline-flex items-center gap-1 bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full">
            {horse.color}
          </span>
        </div>

        {/* Pedigree */}
        <p className="text-sm text-muted-foreground mb-3">
          <span className="font-semibold text-foreground/80">Padre:</span>{" "}
          {horse.sire ?? "N/D"}
          <span className="mx-1.5 text-border">—</span>
          <span className="font-semibold text-foreground/80">Madre:</span>{" "}
          {horse.dam ?? "N/D"}
        </p>

        {/* Owner & Trainer */}
        <div className="flex flex-col gap-1 mb-3 text-sm text-muted-foreground">
          {horse.owner && (
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                <span className="font-medium text-foreground/70">Prop.:</span>{" "}
                {horse.owner}
              </span>
            </div>
          )}
          {horse.trainer && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                <span className="font-medium text-foreground/70">
                  Trainer:
                </span>{" "}
                {horse.trainer}
              </span>
            </div>
          )}
        </div>

        {/* Discipline tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {horse.disciplines.map((d) => (
            <span
              key={d}
              className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-terra/10 text-brand-terra border border-brand-terra/20"
            >
              {disciplineName(d)}
            </span>
          ))}
        </div>

        {/* Results summary - last 3 */}
        {lastResults.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wider mb-2">
              Ultimi Risultati
            </p>
            <div className="space-y-1.5">
              {lastResults.map((r, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-muted-foreground truncate mr-2">
                    {r.eventName}
                  </span>
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold flex-shrink-0 ${placementBadge(r.placement)}`}
                  >
                    {r.placement}&deg;
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Badges */}
        {horse.badges.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {horse.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-gold/15 text-brand-gold border border-brand-gold/30"
              >
                <Award className="w-3 h-3" />
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* Value estimate */}
        {horse.estimatedValue && (
          <div className="pt-3 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Valore stimato
              </span>
              <span className="text-sm font-bold text-brand-terra">
                {formatEuro(horse.estimatedValue.min)} —{" "}
                {formatEuro(horse.estimatedValue.max)}
              </span>
            </div>
          </div>
        )}

        {/* Career summary */}
        <div className="mt-3 pt-3 border-t border-border flex items-center justify-around text-center">
          <div>
            <span className="block text-lg font-bold text-foreground">
              {horse.results.length}
            </span>
            <span className="text-xs text-muted-foreground">Gare</span>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <span className="block text-lg font-bold text-brand-gold">
              {victories}
            </span>
            <span className="text-xs text-muted-foreground">Vittorie</span>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <span className="block text-lg font-bold text-brand-terra">
              {podiums}
            </span>
            <span className="text-xs text-muted-foreground">Podi</span>
          </div>
        </div>
      </div>
    </div>
  );
}
