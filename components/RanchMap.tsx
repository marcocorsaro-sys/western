"use client";

import { useState } from "react";
import type { Ranch } from "@/lib/types";
import { MapPin, Map } from "lucide-react";

interface RanchMapProps {
  ranches?: Ranch[];
  className?: string;
}

/**
 * Approximate x/y percentages on an Italy-shaped bounding box for each region.
 * This is a rough visual placement for the decorative placeholder map.
 */
const regionPositions: Record<string, { x: number; y: number }> = {
  "Valle d'Aosta": { x: 14, y: 12 },
  Piemonte: { x: 18, y: 18 },
  Liguria: { x: 22, y: 28 },
  Lombardia: { x: 34, y: 14 },
  "Trentino-Alto Adige": { x: 45, y: 6 },
  Veneto: { x: 52, y: 16 },
  "Friuli Venezia Giulia": { x: 62, y: 12 },
  "Emilia-Romagna": { x: 40, y: 28 },
  Toscana: { x: 36, y: 40 },
  Umbria: { x: 44, y: 46 },
  Marche: { x: 54, y: 42 },
  Lazio: { x: 42, y: 56 },
  Abruzzo: { x: 54, y: 52 },
  Molise: { x: 58, y: 58 },
  Campania: { x: 52, y: 66 },
  Puglia: { x: 68, y: 62 },
  Basilicata: { x: 62, y: 70 },
  Calabria: { x: 58, y: 82 },
  Sicilia: { x: 46, y: 94 },
  Sardegna: { x: 18, y: 72 },
};

function getRanchPosition(ranch: Ranch): { x: number; y: number } | null {
  // Prefer lat/lng if available (normalize to approximate %)
  if (ranch.lat != null && ranch.lng != null) {
    // Italy bounding box: lat ~36-47, lng ~6.5-18.5
    const x = ((ranch.lng - 6.5) / 12) * 80 + 10;
    const y = ((47 - ranch.lat) / 11) * 85 + 5;
    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  }
  // Fallback to region lookup
  return regionPositions[ranch.region] ?? null;
}

export default function RanchMap({ ranches = [], className = "" }: RanchMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const positioned = ranches
    .map((ranch) => ({
      ranch,
      pos: getRanchPosition(ranch),
    }))
    .filter((r): r is { ranch: Ranch; pos: { x: number; y: number } } => r.pos !== null);

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border border-border ${className}`}
      style={{ minHeight: 320 }}
    >
      {/* Gradient background imitating a map */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-sage/15 via-brand-panna-dark to-brand-cuoio-light/20 dark:from-brand-sage/5 dark:via-background dark:to-brand-cuoio/5" />

      {/* Decorative "topographic" lines */}
      <div
        className="absolute inset-0 opacity-[0.06] dark:opacity-[0.04]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 30px, currentColor 30px, currentColor 31px),
            repeating-linear-gradient(90deg, transparent, transparent 30px, currentColor 31px, currentColor 31px)
          `,
        }}
      />

      {/* Decorative Italy silhouette hint */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-40 h-64 border-2 border-brand-terra/10 dark:border-brand-terra-light/10 rounded-[40%_60%_55%_45%/30%_25%_75%_70%] rotate-[15deg] opacity-40" />
      </div>

      {/* Ranch dots */}
      {positioned.map(({ ranch, pos }) => (
        <div
          key={ranch.id}
          className="absolute z-10"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
        >
          <button
            onMouseEnter={() => setHoveredId(ranch.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => setHoveredId(hoveredId === ranch.id ? null : ranch.id)}
            className="relative group"
            aria-label={ranch.name}
          >
            {/* Ping animation */}
            <span className="absolute -inset-1 rounded-full bg-brand-terra/30 dark:bg-brand-terra-light/30 animate-ping opacity-50" />
            {/* Dot */}
            <span className="relative block w-3 h-3 rounded-full bg-brand-terra dark:bg-brand-terra-light border-2 border-white dark:border-background shadow-md transition-transform group-hover:scale-150" />
          </button>

          {/* Tooltip */}
          {hoveredId === ranch.id && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 whitespace-nowrap animate-fade-in">
              <div className="bg-card border border-border rounded-lg shadow-lg px-3 py-2 text-center">
                <p className="font-serif text-sm font-semibold text-card-foreground">
                  {ranch.name}
                </p>
                <p className="text-[10px] text-muted-foreground flex items-center justify-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5" />
                  {ranch.region}
                </p>
                {ranch.rating != null && (
                  <p className="text-[10px] text-brand-gold font-semibold mt-0.5">
                    &#9733; {ranch.rating}
                  </p>
                )}
                {/* Arrow */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-card border-b border-r border-border rotate-45 -mt-1" />
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Overlay text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0">
        <Map className="w-10 h-10 text-brand-terra/20 dark:text-brand-terra-light/20 mb-3" />
        <p className="font-serif text-lg font-semibold text-foreground/30 text-center px-4">
          Mappa interattiva &mdash; Mapbox in arrivo
        </p>
        {ranches.length > 0 && (
          <p className="text-xs text-muted-foreground/50 mt-1">
            {ranches.length} ranch visualizzati
          </p>
        )}
      </div>
    </div>
  );
}
