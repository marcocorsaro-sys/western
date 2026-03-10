"use client";

import Link from "next/link";
import { riders } from "@/lib/data/riders";
import { disciplines } from "@/lib/data/disciplines";
import type { Rider, Discipline } from "@/lib/types";
import { Trophy, ChevronRight, MapPin, Crown } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
function computePoints(rider: Rider, disc: string): number {
  const relevantResults = rider.results.filter((r) => r.discipline === disc);
  return relevantResults.reduce((sum, r) => {
    const pts = Math.max(11 - r.placement, 1);
    return sum + pts;
  }, 0);
}

function getTop3(disc: Discipline): { rider: Rider; points: number }[] {
  const ridersInDisc = riders.filter((r) =>
    r.results.some((res) => res.discipline === disc.slug)
  );

  const ranked = ridersInDisc
    .map((r) => ({ rider: r, points: computePoints(r, disc.slug) }))
    .sort((a, b) => b.points - a.points)
    .slice(0, 3);

  return ranked;
}

function positionStyle(pos: number): string {
  if (pos === 0)
    return "bg-brand-gold text-brand-denim border-brand-gold shadow-lg shadow-brand-gold/20";
  if (pos === 1)
    return "bg-gray-300 text-gray-800 border-gray-400 dark:bg-gray-600 dark:text-gray-100 dark:border-gray-500";
  if (pos === 2)
    return "bg-amber-600 text-white border-amber-700";
  return "bg-muted text-muted-foreground border-border";
}

function podiumHeight(pos: number): string {
  if (pos === 0) return "h-20";
  if (pos === 1) return "h-14";
  return "h-10";
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function RankingIndexPage() {
  // Filter disciplines that actually have riders with results
  const activeDisciplines = disciplines.filter((d) =>
    riders.some((r) => r.results.some((res) => res.discipline === d.slug))
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  HEADER                                                      */}
      {/* ============================================================ */}
      <section className="relative py-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_40%_50%,rgba(218,165,32,0.4),transparent_50%)]" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Trophy className="w-4 h-4" />
            Classifiche Ufficiali
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-panna leading-tight mb-4">
            Ranking Cavalieri
          </h1>
          <p className="text-xl sm:text-2xl font-serif text-brand-gold mb-4">
            Le Classifiche per Disciplina
          </p>
          <p className="max-w-2xl mx-auto text-brand-panna/80 text-lg leading-relaxed">
            Scopri i migliori cavalieri western d&apos;Italia, disciplina per
            disciplina. Classifiche basate sui risultati in competizione,
            aggiornate con gli ultimi eventi del circuito nazionale.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  OVERALL RANKING LINK                                        */}
      {/* ============================================================ */}
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/ranking/tutti"
            className="group flex items-center justify-between bg-gradient-to-r from-brand-terra to-brand-terra-dark rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-brand-panna/20 flex items-center justify-center">
                <Crown className="w-7 h-7 text-brand-gold" />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-panna">
                  Classifica Generale
                </h2>
                <p className="text-brand-panna/70 text-sm">
                  Tutti i cavalieri, tutte le discipline — il ranking complessivo
                </p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-brand-panna/60 group-hover:translate-x-1 group-hover:text-brand-panna transition-all" />
          </Link>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  DISCIPLINE CARDS WITH MINI PODIUMS                          */}
      {/* ============================================================ */}
      <section className="py-8 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeDisciplines.map((disc) => {
              const top3 = getTop3(disc);
              return (
                <DisciplineCard key={disc.slug} discipline={disc} top3={top3} />
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Discipline Card with Mini Podium                                   */
/* ------------------------------------------------------------------ */
function DisciplineCard({
  discipline,
  top3,
}: {
  discipline: Discipline;
  top3: { rider: Rider; points: number }[];
}) {
  return (
    <Link
      href={`/ranking/${discipline.slug}`}
      className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      {/* Card header */}
      <div className="bg-gradient-to-r from-brand-terra/10 to-brand-gold/10 border-b border-border px-5 py-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold text-card-foreground group-hover:text-brand-terra transition-colors">
            {discipline.name}
          </h3>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-brand-terra group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>

      {/* Mini podium */}
      <div className="px-5 py-5">
        {top3.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Nessun risultato disponibile
          </p>
        ) : (
          <div className="space-y-3">
            {/* Visual podium bars */}
            <div className="flex items-end justify-center gap-3 mb-4 h-24">
              {/* Reorder for visual podium: 2nd, 1st, 3rd */}
              {[1, 0, 2].map((podiumIdx) => {
                const entry = top3[podiumIdx];
                if (!entry) return <div key={podiumIdx} className="w-16" />;
                return (
                  <div
                    key={podiumIdx}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${positionStyle(podiumIdx)}`}
                    >
                      {podiumIdx + 1}
                    </div>
                    <div
                      className={`w-16 ${podiumHeight(podiumIdx)} rounded-t-lg bg-gradient-to-t ${
                        podiumIdx === 0
                          ? "from-brand-gold/30 to-brand-gold/10"
                          : podiumIdx === 1
                            ? "from-gray-300/30 to-gray-200/10 dark:from-gray-600/30 dark:to-gray-700/10"
                            : "from-amber-500/20 to-amber-300/10"
                      } border border-b-0 border-border/50 flex items-end justify-center pb-1`}
                    >
                      <span className="text-[10px] font-bold text-muted-foreground">
                        {entry.points}pt
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rider list */}
            <div className="space-y-2">
              {top3.map((entry, idx) => (
                <div
                  key={entry.rider.id}
                  className="flex items-center gap-3 text-sm"
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 flex-shrink-0 ${positionStyle(idx)}`}
                  >
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">
                      {entry.rider.name}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {entry.rider.region ?? "Italia"}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-brand-terra flex-shrink-0">
                    {entry.points} pt
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View full ranking link */}
        <div className="mt-4 pt-3 border-t border-border text-center">
          <span className="text-sm font-semibold text-brand-terra group-hover:text-brand-terra-dark transition-colors flex items-center justify-center gap-1">
            Vedi classifica completa
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}
