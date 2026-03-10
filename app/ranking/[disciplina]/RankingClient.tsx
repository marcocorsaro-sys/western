"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { riders } from "@/lib/data/riders";
import { horses } from "@/lib/data/horses";
import { disciplines } from "@/lib/data/disciplines";
import type { Rider } from "@/lib/types";
import {
  Trophy,
  Medal,
  ChevronDown,
  User,
  MapPin,
  ExternalLink,
  X,
  Star,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
function disciplineName(slug: string): string {
  return disciplines.find((d) => d.slug === slug)?.name ?? slug;
}

function horseName(id: string): string {
  return horses.find((h) => h.id === id)?.name ?? id;
}

function computePoints(rider: Rider, disc: string): number {
  const relevantResults =
    disc === "tutti"
      ? rider.results
      : rider.results.filter((r) => r.discipline === disc);
  return relevantResults.reduce((sum, r) => {
    const pts = Math.max(11 - r.placement, 1);
    return sum + pts;
  }, 0);
}

function bestResult(rider: Rider, disc: string): number {
  const relevantResults =
    disc === "tutti"
      ? rider.results
      : rider.results.filter((r) => r.discipline === disc);
  if (relevantResults.length === 0) return Infinity;
  return Math.min(...relevantResults.map((r) => r.placement));
}

function eventCount(rider: Rider, disc: string): number {
  if (disc === "tutti") return rider.results.length;
  return rider.results.filter((r) => r.discipline === disc).length;
}

function positionStyle(pos: number): string {
  if (pos === 1)
    return "bg-brand-gold text-brand-denim border-brand-gold shadow-lg shadow-brand-gold/20";
  if (pos === 2)
    return "bg-gray-300 text-gray-800 border-gray-400 dark:bg-gray-600 dark:text-gray-100 dark:border-gray-500";
  if (pos === 3)
    return "bg-amber-600 text-white border-amber-700";
  return "bg-muted text-muted-foreground border-border";
}

function socialIcon(platform: string) {
  switch (platform.toLowerCase()) {
    case "instagram":
      return "IG";
    case "facebook":
      return "FB";
    case "youtube":
      return "YT";
    case "tiktok":
      return "TK";
    default:
      return platform.slice(0, 2).toUpperCase();
  }
}

/* ------------------------------------------------------------------ */
/*  Main Client Component                                              */
/* ------------------------------------------------------------------ */
export default function RankingClient({ disciplina }: { disciplina: string }) {
  const [selectedRider, setSelectedRider] = useState<Rider | null>(null);

  const currentDisciplineName =
    disciplina === "tutti"
      ? "Tutte le Discipline"
      : disciplineName(disciplina);

  const ranked = useMemo(() => {
    let list = [...riders];
    if (disciplina !== "tutti") {
      list = list.filter((r) =>
        r.results.some((res) => res.discipline === disciplina)
      );
    }
    list.sort(
      (a, b) =>
        computePoints(b, disciplina) - computePoints(a, disciplina)
    );
    return list;
  }, [disciplina]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <section className="relative py-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_60%_40%,rgba(218,165,32,0.4),transparent_50%)]" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Trophy className="w-4 h-4" />
            Classifiche Ufficiali
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-panna leading-tight mb-4">
            Ranking Cavalieri
          </h1>
          <p className="text-xl sm:text-2xl font-serif text-brand-gold">
            {currentDisciplineName}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* DISCIPLINE TABS */}
      <section className="sticky top-0 z-30 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <Link
              href="/ranking/tutti"
              className={`flex-shrink-0 text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
                disciplina === "tutti"
                  ? "bg-brand-terra text-brand-panna border-brand-terra"
                  : "bg-muted text-muted-foreground border-border hover:border-brand-terra/50 hover:text-brand-terra"
              }`}
            >
              Tutte
            </Link>
            {disciplines.map((d) => (
              <Link
                key={d.slug}
                href={`/ranking/${d.slug}`}
                className={`flex-shrink-0 text-sm font-medium px-4 py-2 rounded-full border transition-colors whitespace-nowrap ${
                  disciplina === d.slug
                    ? "bg-brand-terra text-brand-panna border-brand-terra"
                    : "bg-muted text-muted-foreground border-border hover:border-brand-terra/50 hover:text-brand-terra"
                }`}
              >
                {d.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RANKINGS TABLE */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {ranked.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                Nessun cavaliere trovato per questa disciplina.
              </p>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
              <div className="hidden sm:grid grid-cols-[4rem_1fr_8rem_6rem_5rem_5rem_7rem] gap-2 px-6 py-3 bg-muted/50 border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <span className="text-center">Pos.</span>
                <span>Cavaliere</span>
                <span>Regione</span>
                <span className="text-center">Punti</span>
                <span className="text-center">Gare</span>
                <span className="text-center">Miglior</span>
                <span className="text-center">Azione</span>
              </div>

              {ranked.map((rider, idx) => {
                const pos = idx + 1;
                const pts = computePoints(rider, disciplina);
                const events = eventCount(rider, disciplina);
                const best = bestResult(rider, disciplina);

                return (
                  <div
                    key={rider.id}
                    className={`grid grid-cols-1 sm:grid-cols-[4rem_1fr_8rem_6rem_5rem_5rem_7rem] gap-2 items-center px-6 py-4 border-b border-border/50 hover:bg-muted/30 transition-colors ${
                      pos <= 3 ? "bg-brand-gold/5" : ""
                    }`}
                  >
                    <div className="flex items-center sm:justify-center gap-3 sm:gap-0">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 ${positionStyle(pos)}`}
                      >
                        {pos}
                      </div>
                      <div className="sm:hidden flex-1">
                        <p className="font-serif font-semibold text-foreground">
                          {rider.name}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {rider.region ?? "Italia"}
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-terra/20 to-brand-cuoio-light/30 flex items-center justify-center">
                        <User className="w-5 h-5 text-brand-terra/60" />
                      </div>
                      <div>
                        <p className="font-serif font-semibold text-foreground">
                          {rider.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {rider.horses.length} cavall{rider.horses.length === 1 ? "o" : "i"}
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      {rider.region ?? "Italia"}
                    </div>

                    <div className="flex items-center justify-between sm:hidden text-sm mt-1">
                      <span className="text-muted-foreground">
                        <span className="font-bold text-foreground">{pts}</span> punti
                      </span>
                      <span className="text-muted-foreground">
                        <span className="font-bold text-foreground">{events}</span> gare
                      </span>
                      <span className="text-muted-foreground">
                        Miglior: <span className="font-bold text-brand-gold">{best}&deg;</span>
                      </span>
                    </div>

                    <div className="hidden sm:block text-center">
                      <span className="text-lg font-bold text-foreground">{pts}</span>
                    </div>

                    <div className="hidden sm:block text-center text-sm text-muted-foreground">
                      {events}
                    </div>

                    <div className="hidden sm:flex justify-center">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${positionStyle(best)}`}
                      >
                        {best}&deg;
                      </span>
                    </div>

                    <div className="flex justify-end sm:justify-center mt-2 sm:mt-0">
                      <button
                        onClick={() => setSelectedRider(rider)}
                        className="text-sm font-semibold text-brand-terra hover:text-brand-terra-dark transition-colors flex items-center gap-1 border border-brand-terra/20 rounded-lg px-3 py-1.5 hover:bg-brand-terra/5"
                      >
                        Vedi Profilo
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* RIDER PROFILE MODAL */}
      {selectedRider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedRider(null)}
          />
          <div className="relative z-10 bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in">
            <div className="relative h-40 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark flex items-center justify-center overflow-hidden rounded-t-2xl">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(218,165,32,0.5),transparent_60%)]" />
              <div className="w-20 h-20 rounded-full bg-brand-panna/20 flex items-center justify-center border-2 border-brand-panna/30">
                <User className="w-10 h-10 text-brand-panna/70" />
              </div>
              <button
                onClick={() => setSelectedRider(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-brand-panna/20 text-brand-panna flex items-center justify-center hover:bg-brand-panna/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-1">
                {selectedRider.name}
              </h2>
              {selectedRider.region && (
                <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  {selectedRider.region}
                </div>
              )}

              {selectedRider.bio && (
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 bg-muted/50 rounded-lg p-4 border border-border">
                  {selectedRider.bio}
                </p>
              )}

              {selectedRider.horses.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-terra mb-2 flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5" />
                    Cavalli
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedRider.horses.map((hId) => (
                      <span
                        key={hId}
                        className="text-sm font-medium px-3 py-1.5 rounded-full bg-brand-terra/10 text-brand-terra border border-brand-terra/20"
                      >
                        {horseName(hId)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedRider.results.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-terra mb-3 flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" />
                    Risultati Completi
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Evento</th>
                          <th className="text-left py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Disciplina</th>
                          <th className="text-left py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Data</th>
                          <th className="text-center py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Pos.</th>
                          <th className="text-right py-2 px-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Score</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedRider.results.map((r, i) => (
                          <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                            <td className="py-2 px-2 font-medium text-foreground">{r.eventName}</td>
                            <td className="py-2 px-2 text-muted-foreground">{disciplineName(r.discipline)}</td>
                            <td className="py-2 px-2 text-muted-foreground whitespace-nowrap">
                              {new Date(r.date).toLocaleDateString("it-IT", { day: "2-digit", month: "short", year: "numeric" })}
                            </td>
                            <td className="py-2 px-2 text-center">
                              <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${positionStyle(r.placement)}`}>
                                {r.placement}&deg;
                              </span>
                            </td>
                            <td className="py-2 px-2 text-right font-semibold text-foreground">{r.score ?? "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {selectedRider.sponsors.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-2 flex items-center gap-1.5">
                    <Medal className="w-3.5 h-3.5" />
                    Sponsor
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedRider.sponsors.map((s) => (
                      <span key={s} className="text-xs font-medium px-3 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedRider.socialLinks && selectedRider.socialLinks.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Social</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedRider.socialLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-terra hover:text-brand-terra-dark transition-colors border border-brand-terra/20 rounded-lg px-3 py-1.5 hover:bg-brand-terra/5"
                      >
                        <span className="text-xs font-bold bg-brand-terra/10 rounded px-1.5 py-0.5">
                          {socialIcon(link.platform)}
                        </span>
                        {link.platform}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
