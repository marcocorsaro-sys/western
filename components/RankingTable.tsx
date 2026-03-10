"use client";

import { useState } from "react";
import type { Rider } from "@/lib/types";
import {
  ChevronDown,
  ChevronUp,
  Medal,
  MapPin,
  Trophy,
  Users,
  ExternalLink,
} from "lucide-react";

interface RankingTableProps {
  riders: Rider[];
  discipline?: string;
  limit?: number;
}

interface RiderWithStats extends Rider {
  totalPoints: number;
  eventCount: number;
  bestResult: number;
}

function computeStats(
  rider: Rider,
  discipline?: string
): RiderWithStats {
  const filtered = discipline
    ? rider.results.filter(
        (r) => r.discipline.toLowerCase() === discipline.toLowerCase()
      )
    : rider.results;

  // Simple points: 1st=10, 2nd=8, 3rd=6, 4th=5, 5th=4, etc.
  const pointsMap = [0, 10, 8, 6, 5, 4, 3, 2, 1];
  const totalPoints = filtered.reduce((sum, r) => {
    return sum + (pointsMap[r.placement] ?? 1);
  }, 0);

  const bestResult =
    filtered.length > 0
      ? Math.min(...filtered.map((r) => r.placement))
      : 999;

  return {
    ...rider,
    totalPoints,
    eventCount: filtered.length,
    bestResult,
  };
}

const medalColors: Record<number, string> = {
  0: "text-yellow-500",
  1: "text-gray-400",
  2: "text-amber-700 dark:text-amber-600",
};

export default function RankingTable({
  riders,
  discipline,
  limit,
}: RankingTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const ranked = riders
    .map((r) => computeStats(r, discipline))
    .sort((a, b) => b.totalPoints - a.totalPoints || a.bestResult - b.bestResult)
    .slice(0, limit ?? riders.length);

  function toggleExpand(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="w-full">
      {/* ================================================================ */}
      {/* DESKTOP TABLE                                                     */}
      {/* ================================================================ */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-brand-terra/20 dark:border-brand-terra-light/20">
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider w-12">
                Pos.
              </th>
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider">
                Cavaliere
              </th>
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider">
                Regione
              </th>
              <th className="text-right py-3 px-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider">
                Punti
              </th>
              <th className="text-right py-3 px-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider">
                Gare
              </th>
              <th className="text-right py-3 px-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider">
                Miglior Ris.
              </th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {ranked.map((rider, index) => {
              const isExpanded = expandedId === rider.id;
              return (
                <>
                  <tr
                    key={rider.id}
                    className={`border-b border-border/50 transition-colors cursor-pointer hover:bg-muted/50 ${
                      isExpanded ? "bg-muted/30" : ""
                    }`}
                    onClick={() => toggleExpand(rider.id)}
                  >
                    {/* Position */}
                    <td className="py-3 px-3">
                      {index < 3 ? (
                        <Medal
                          className={`w-5 h-5 ${medalColors[index]}`}
                        />
                      ) : (
                        <span className="font-semibold text-card-foreground">
                          {index + 1}
                        </span>
                      )}
                    </td>
                    {/* Name */}
                    <td className="py-3 px-3">
                      <span className="font-serif font-semibold text-card-foreground">
                        {rider.name}
                      </span>
                    </td>
                    {/* Region */}
                    <td className="py-3 px-3 text-muted-foreground">
                      {rider.region || "—"}
                    </td>
                    {/* Points */}
                    <td className="py-3 px-3 text-right font-bold text-brand-terra dark:text-brand-terra-light">
                      {rider.totalPoints}
                    </td>
                    {/* Events */}
                    <td className="py-3 px-3 text-right text-muted-foreground">
                      {rider.eventCount}
                    </td>
                    {/* Best Result */}
                    <td className="py-3 px-3 text-right">
                      {rider.bestResult < 999 ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-brand-gold">
                          {rider.bestResult}&deg;
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    {/* Expand icon */}
                    <td className="py-3 px-2">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </td>
                  </tr>

                  {/* Expanded detail row */}
                  {isExpanded && (
                    <tr key={`${rider.id}-details`}>
                      <td colSpan={7} className="bg-muted/20 px-6 py-4">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                          {/* Bio */}
                          <div>
                            {rider.bio && (
                              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                                {rider.bio}
                              </p>
                            )}
                            {rider.socialLinks &&
                              rider.socialLinks.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                  {rider.socialLinks.map((link) => (
                                    <a
                                      key={link.url}
                                      href={link.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs text-brand-terra hover:text-brand-terra-dark dark:text-brand-terra-light dark:hover:text-brand-gold-light transition-colors"
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                      {link.platform}
                                    </a>
                                  ))}
                                </div>
                              )}
                          </div>

                          {/* Horses */}
                          {rider.horses.length > 0 && (
                            <div>
                              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                Cavalli
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {rider.horses.map((h) => (
                                  <span
                                    key={h}
                                    className="text-xs font-medium px-2 py-0.5 rounded-md bg-brand-terra/10 text-brand-terra dark:bg-brand-terra-light/10 dark:text-brand-terra-light"
                                  >
                                    {h}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Sponsors */}
                          {rider.sponsors.length > 0 && (
                            <div>
                              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                Sponsor
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {rider.sponsors.map((s) => (
                                  <span
                                    key={s}
                                    className="text-xs font-medium px-2 py-0.5 rounded-md bg-brand-gold/10 text-brand-gold"
                                  >
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ================================================================ */}
      {/* MOBILE CARDS                                                      */}
      {/* ================================================================ */}
      <div className="md:hidden space-y-3">
        {ranked.map((rider, index) => {
          const isExpanded = expandedId === rider.id;
          return (
            <div
              key={rider.id}
              className={`bg-card border border-border rounded-xl overflow-hidden transition-all ${
                isExpanded ? "shadow-md" : ""
              }`}
            >
              {/* Main row */}
              <button
                onClick={() => toggleExpand(rider.id)}
                className="w-full flex items-center gap-3 p-4 text-left"
              >
                {/* Position badge */}
                <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-muted">
                  {index < 3 ? (
                    <Medal className={`w-5 h-5 ${medalColors[index]}`} />
                  ) : (
                    <span className="text-sm font-bold text-card-foreground">
                      {index + 1}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-serif font-semibold text-card-foreground truncate">
                    {rider.name}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                    {rider.region && (
                      <span className="inline-flex items-center gap-0.5">
                        <MapPin className="w-3 h-3" />
                        {rider.region}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-0.5">
                      <Trophy className="w-3 h-3" />
                      {rider.eventCount} gare
                    </span>
                  </div>
                </div>

                {/* Points */}
                <div className="shrink-0 text-right">
                  <p className="text-lg font-bold text-brand-terra dark:text-brand-terra-light">
                    {rider.totalPoints}
                  </p>
                  <p className="text-[10px] text-muted-foreground uppercase">
                    punti
                  </p>
                </div>

                {/* Chevron */}
                <div className="shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              {/* Expanded details */}
              {isExpanded && (
                <div className="border-t border-border px-4 py-3 space-y-3 bg-muted/20">
                  {/* Stats row */}
                  <div className="flex gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">
                        Miglior risultato:{" "}
                      </span>
                      <span className="font-semibold text-brand-gold">
                        {rider.bestResult < 999
                          ? `${rider.bestResult}\u00B0`
                          : "—"}
                      </span>
                    </div>
                  </div>

                  {rider.bio && (
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {rider.bio}
                    </p>
                  )}

                  {rider.horses.length > 0 && (
                    <div>
                      <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                        Cavalli
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {rider.horses.map((h) => (
                          <span
                            key={h}
                            className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-brand-terra/10 text-brand-terra dark:bg-brand-terra-light/10 dark:text-brand-terra-light"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {rider.sponsors.length > 0 && (
                    <div>
                      <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                        Sponsor
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {rider.sponsors.map((s) => (
                          <span
                            key={s}
                            className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-brand-gold/10 text-brand-gold"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {rider.socialLinks && rider.socialLinks.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {rider.socialLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-brand-terra hover:text-brand-terra-dark dark:text-brand-terra-light transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {link.platform}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {ranked.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-10 h-10 mx-auto text-muted-foreground/40 mb-3" />
          <p className="text-sm text-muted-foreground">
            Nessun cavaliere trovato per questa classifica.
          </p>
        </div>
      )}
    </div>
  );
}
