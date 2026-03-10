"use client";

import { useState, useMemo } from "react";
import { horses } from "@/lib/data/horses";
import { disciplines } from "@/lib/data/disciplines";
import type { Horse } from "@/lib/types";
import { Crown, Award, Star, Medal, TrendingUp, Users } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const CURRENT_YEAR = new Date().getFullYear();
const FUTURITY_MIN_YEAR = CURRENT_YEAR - 4;

const adultHorses = horses.filter((h) => h.birthYear < FUTURITY_MIN_YEAR);

const allDisciplines = Array.from(
  new Set(adultHorses.flatMap((h) => h.disciplines))
).sort();

type SortMode = "discipline" | "results" | "value";

function disciplineName(slug: string): string {
  return disciplines.find((d) => d.slug === slug)?.name ?? slug;
}

function formatEuro(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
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

function placementIcon(placement: number) {
  if (placement === 1) return "🥇";
  if (placement === 2) return "🥈";
  if (placement === 3) return "🥉";
  return `${placement}\u00B0`;
}

function sexLabel(sex: Horse["sex"]): string {
  const labels: Record<Horse["sex"], string> = {
    stallone: "Stallone",
    giumenta: "Giumenta",
    castrone: "Castrone",
  };
  return labels[sex];
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function HallOfFamePage() {
  const [sortMode, setSortMode] = useState<SortMode>("results");
  const [filterDiscipline, setFilterDiscipline] = useState<string>("tutti");

  const sorted = useMemo(() => {
    let list = [...adultHorses];

    if (filterDiscipline !== "tutti") {
      list = list.filter((h) => h.disciplines.includes(filterDiscipline));
    }

    switch (sortMode) {
      case "results":
        list.sort((a, b) => b.results.length - a.results.length);
        break;
      case "value":
        list.sort(
          (a, b) =>
            (b.estimatedValue?.max ?? 0) - (a.estimatedValue?.max ?? 0)
        );
        break;
      case "discipline":
        list.sort((a, b) =>
          a.disciplines[0].localeCompare(b.disciplines[0])
        );
        break;
    }
    return list;
  }, [sortMode, filterDiscipline]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  HEADER                                                      */}
      {/* ============================================================ */}
      <section className="relative py-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-denim via-brand-terra-dark to-brand-denim" />
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_50%_30%,rgba(218,165,32,0.5),transparent_60%)]" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-gold/20 text-brand-gold px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-brand-gold/30">
            <Crown className="w-4 h-4" />
            Eccellenza Western
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-panna leading-tight mb-4">
            Hall of{" "}
            <span className="text-brand-gold">Fame</span>
          </h1>
          <p className="text-xl sm:text-2xl font-serif text-brand-gold-light mb-4">
            I Migliori Quarter Horse d&apos;Italia
          </p>
          <p className="max-w-2xl mx-auto text-brand-panna/80 text-lg leading-relaxed">
            I campioni che hanno scritto la storia dell&apos;equitazione western
            italiana. Pedigree completi, carriere straordinarie e il valore dei
            migliori soggetti del panorama nazionale.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  SORTING OPTIONS                                             */}
      {/* ============================================================ */}
      <section className="sticky top-0 z-30 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="text-sm font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-gold" />
              Ordina per
            </span>

            <div className="flex flex-wrap gap-2">
              {([
                { key: "results", label: "Risultati" },
                { key: "value", label: "Valore stimato" },
                { key: "discipline", label: "Disciplina" },
              ] as { key: SortMode; label: string }[]).map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setSortMode(opt.key)}
                  className={`text-sm font-medium px-4 py-1.5 rounded-full border transition-colors ${
                    sortMode === opt.key
                      ? "bg-brand-gold text-brand-denim border-brand-gold"
                      : "bg-muted text-muted-foreground border-border hover:border-brand-gold/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <select
              value={filterDiscipline}
              onChange={(e) => setFilterDiscipline(e.target.value)}
              className="bg-muted border border-border text-foreground text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 sm:ml-auto"
            >
              <option value="tutti">Tutte le discipline</option>
              {allDisciplines.map((d) => (
                <option key={d} value={d}>
                  {disciplineName(d)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  HORSE CARDS                                                 */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {sorted.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                Nessun cavallo trovato con i filtri selezionati.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {sorted.map((horse, idx) => (
                <HallOfFameCard key={horse.id} horse={horse} rank={idx + 1} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hall of Fame Card Component                                        */
/* ------------------------------------------------------------------ */
function HallOfFameCard({ horse, rank }: { horse: Horse; rank: number }) {
  const [expanded, setExpanded] = useState(false);
  const victories = horse.results.filter((r) => r.placement === 1).length;
  const podiums = horse.results.filter((r) => r.placement <= 3).length;

  const valuePercent =
    horse.estimatedValue
      ? Math.round(
          ((horse.estimatedValue.max - horse.estimatedValue.min) /
            horse.estimatedValue.max) *
            100
        )
      : 0;

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group">
      {/* Large gradient header */}
      <div className="relative h-56 bg-gradient-to-br from-brand-denim via-brand-terra-dark to-brand-denim flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(218,165,32,0.6),transparent_70%)]" />
        <span className="text-8xl opacity-30 group-hover:scale-110 transition-transform duration-500">
          🐴
        </span>

        {/* Rank */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-brand-gold/90 text-brand-denim flex items-center justify-center font-bold text-lg font-serif shadow-lg">
            {rank}
          </div>
        </div>

        {/* Badges overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
          {horse.badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-gold/90 text-brand-denim shadow-md"
            >
              <Award className="w-3 h-3" />
              {badge}
            </span>
          ))}
        </div>

        {/* Age & Sex */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5 items-end">
          <span className="bg-brand-panna/20 text-brand-panna text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
            {CURRENT_YEAR - horse.birthYear} anni
          </span>
          <span className="bg-brand-panna/20 text-brand-panna text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
            {sexLabel(horse.sex)}
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Horse name */}
        <h2 className="font-serif text-2xl font-bold text-brand-gold mb-1 group-hover:text-brand-gold-light transition-colors">
          {horse.name}
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          {horse.color} &middot; Nato nel {horse.birthYear}
        </p>

        {/* Pedigree Family Tree */}
        <div className="bg-muted/50 rounded-xl p-4 mb-4 border border-border">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-3 flex items-center gap-1.5">
            <Crown className="w-3.5 h-3.5" />
            Pedigree
          </h4>
          <div className="space-y-2">
            {/* Sire line */}
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 flex-shrink-0" />
              <div>
                <span className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">
                  Padre
                </span>
                <p className="text-sm font-semibold text-foreground">
                  {horse.sire ?? "N/D"}
                </p>
              </div>
            </div>
            {/* Dam line */}
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-terra mt-1.5 flex-shrink-0" />
              <div>
                <span className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">
                  Madre
                </span>
                <p className="text-sm font-semibold text-foreground">
                  {horse.dam ?? "N/D"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Career stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-muted/50 rounded-lg p-3 text-center border border-border">
            <span className="block text-xl font-bold text-foreground">
              {horse.results.length}
            </span>
            <span className="text-xs text-muted-foreground font-medium">
              Competizioni
            </span>
          </div>
          <div className="bg-brand-gold/10 rounded-lg p-3 text-center border border-brand-gold/20">
            <span className="block text-xl font-bold text-brand-gold">
              {victories}
            </span>
            <span className="text-xs text-muted-foreground font-medium">
              Vittorie
            </span>
          </div>
          <div className="bg-brand-terra/10 rounded-lg p-3 text-center border border-brand-terra/20">
            <span className="block text-xl font-bold text-brand-terra">
              {podiums}
            </span>
            <span className="text-xs text-muted-foreground font-medium">
              Podi
            </span>
          </div>
        </div>

        {/* Discipline specializations */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {horse.disciplines.map((d) => (
            <span
              key={d}
              className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-terra/10 text-brand-terra border border-brand-terra/20"
            >
              {disciplineName(d)}
            </span>
          ))}
        </div>

        {/* Owner, Breeder, Trainer */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4 text-sm">
          {horse.owner && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Users className="w-3.5 h-3.5 flex-shrink-0 text-brand-terra" />
              <span>
                <span className="font-medium text-foreground/70">Prop.:</span>{" "}
                {horse.owner}
              </span>
            </div>
          )}
          {horse.breeder && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Star className="w-3.5 h-3.5 flex-shrink-0 text-brand-gold" />
              <span>
                <span className="font-medium text-foreground/70">Allev.:</span>{" "}
                {horse.breeder}
              </span>
            </div>
          )}
          {horse.trainer && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Medal className="w-3.5 h-3.5 flex-shrink-0 text-brand-terra" />
              <span>
                <span className="font-medium text-foreground/70">
                  Trainer:
                </span>{" "}
                {horse.trainer}
              </span>
            </div>
          )}
        </div>

        {/* Value estimate with range bar */}
        {horse.estimatedValue && (
          <div className="bg-muted/50 rounded-lg p-4 mb-4 border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                Valore Stimato
              </span>
              <span className="text-sm font-bold text-brand-gold">
                {formatEuro(horse.estimatedValue.min)} —{" "}
                {formatEuro(horse.estimatedValue.max)}
              </span>
            </div>
            <div className="w-full h-2.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-light rounded-full transition-all duration-500"
                style={{ width: `${100 - valuePercent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{formatEuro(horse.estimatedValue.min)}</span>
              <span>{formatEuro(horse.estimatedValue.max)}</span>
            </div>
          </div>
        )}

        {/* Toggle full results */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full text-center text-sm font-semibold text-brand-terra hover:text-brand-terra-dark transition-colors py-2 border border-brand-terra/20 rounded-lg hover:bg-brand-terra/5"
        >
          {expanded ? "Nascondi risultati completi" : "Mostra risultati completi"}
        </button>

        {/* Full results table */}
        {expanded && (
          <div className="mt-4 overflow-x-auto animate-fade-in">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Evento
                  </th>
                  <th className="text-left py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Data
                  </th>
                  <th className="text-center py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Pos.
                  </th>
                  <th className="text-right py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {horse.results.map((r, i) => (
                  <tr
                    key={i}
                    className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <td className="py-2 px-2 font-medium text-foreground">
                      {r.eventName}
                    </td>
                    <td className="py-2 px-2 text-muted-foreground">
                      {new Date(r.date).toLocaleDateString("it-IT", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-2 px-2 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${placementBadge(r.placement)}`}
                      >
                        {placementIcon(r.placement)}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-right font-semibold text-foreground">
                      {r.score ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
