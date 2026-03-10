"use client";

import type { Horse } from "@/lib/types";
import {
  Award,
  Calendar,
  MapPin,
  Trophy,
  User,
  Dna,
  Star,
  TrendingUp,
} from "lucide-react";

interface HorseCardProps {
  horse: Horse;
  variant?: "compact" | "full";
}

const sexLabels: Record<Horse["sex"], string> = {
  stallone: "Stallone",
  castrone: "Castrone",
  giumenta: "Giumenta",
};

const sexColors: Record<Horse["sex"], string> = {
  stallone:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  castrone:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  giumenta:
    "bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300",
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function HorseCard({ horse, variant = "compact" }: HorseCardProps) {
  const currentYear = new Date().getFullYear();
  const age = currentYear - horse.birthYear;

  /* ------------------------------------------------------------------ */
  /*  COMPACT VARIANT                                                     */
  /* ------------------------------------------------------------------ */
  if (variant === "compact") {
    return (
      <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        {/* Image placeholder */}
        <div className="relative h-44 bg-gradient-to-br from-brand-cuoio-light/30 via-brand-panna-dark to-brand-terra/10 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <span className="text-6xl opacity-30 select-none">🐴</span>
          {/* Badge overlay */}
          {horse.badges.length > 0 && (
            <div className="absolute top-2 right-2 flex gap-1">
              {horse.badges.slice(0, 2).map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 bg-brand-gold/90 text-brand-denim text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm"
                >
                  <Star className="w-2.5 h-2.5 fill-current" />
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-serif font-semibold text-lg text-card-foreground group-hover:text-brand-terra dark:group-hover:text-brand-terra-light transition-colors mb-2 truncate">
            {horse.name}
          </h3>

          {/* Sex & year chips */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${sexColors[horse.sex]}`}
            >
              {sexLabels[horse.sex]}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {horse.birthYear} ({age} anni)
            </span>
          </div>

          {/* Discipline tags */}
          {horse.disciplines.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {horse.disciplines.map((disc) => (
                <span
                  key={disc}
                  className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-brand-terra/10 text-brand-terra dark:bg-brand-terra-light/10 dark:text-brand-terra-light"
                >
                  {disc}
                </span>
              ))}
            </div>
          )}

          {/* Value range */}
          {horse.estimatedValue && (
            <div className="flex items-center gap-1.5 text-sm font-semibold text-brand-terra dark:text-brand-terra-light">
              <TrendingUp className="w-4 h-4" />
              <span>
                {formatCurrency(horse.estimatedValue.min)} &ndash;{" "}
                {formatCurrency(horse.estimatedValue.max)}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  FULL VARIANT                                                        */
  /* ------------------------------------------------------------------ */
  const bestResult =
    horse.results.length > 0
      ? horse.results.reduce((best, r) =>
          r.placement < best.placement ? r : best
        )
      : null;

  return (
    <div className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* Image placeholder — taller */}
      <div className="relative h-56 sm:h-64 bg-gradient-to-br from-brand-cuoio-light/30 via-brand-panna-dark to-brand-terra/10 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className="text-7xl opacity-25 select-none">🐴</span>

        {/* Badges overlay */}
        {horse.badges.length > 0 && (
          <div className="absolute top-3 right-3 flex flex-wrap gap-1.5 max-w-[60%] justify-end">
            {horse.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1 bg-brand-gold/90 text-brand-denim text-xs font-bold px-2.5 py-1 rounded-full shadow"
              >
                <Star className="w-3 h-3 fill-current" />
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* Name overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 pt-10 bg-gradient-to-t from-black/60 to-transparent">
          <h3 className="font-serif text-2xl font-bold text-white leading-tight">
            {horse.name}
          </h3>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Chips row */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${sexColors[horse.sex]}`}
          >
            {sexLabels[horse.sex]}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
            <Calendar className="w-3 h-3" />
            {horse.birthYear} ({age} anni)
          </span>
          {horse.color && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-cuoio/10 text-brand-cuoio dark:bg-brand-cuoio-light/15 dark:text-brand-cuoio-light">
              {horse.color}
            </span>
          )}
        </div>

        {/* Disciplines */}
        {horse.disciplines.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Discipline
            </p>
            <div className="flex flex-wrap gap-1.5">
              {horse.disciplines.map((disc) => (
                <span
                  key={disc}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-brand-terra/10 text-brand-terra dark:bg-brand-terra-light/10 dark:text-brand-terra-light"
                >
                  {disc}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Pedigree summary */}
        {(horse.sire || horse.dam) && (
          <div className="grid grid-cols-2 gap-3">
            {horse.sire && (
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  Padre
                </p>
                <p className="font-serif text-sm font-semibold text-card-foreground truncate">
                  {horse.sire}
                </p>
              </div>
            )}
            {horse.dam && (
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  Madre
                </p>
                <p className="font-serif text-sm font-semibold text-card-foreground truncate">
                  {horse.dam}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {horse.owner && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-3.5 h-3.5 shrink-0 text-brand-terra dark:text-brand-terra-light" />
              <span className="truncate">{horse.owner}</span>
            </div>
          )}
          {horse.breeder && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Dna className="w-3.5 h-3.5 shrink-0 text-brand-terra dark:text-brand-terra-light" />
              <span className="truncate">{horse.breeder}</span>
            </div>
          )}
          {horse.trainer && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Award className="w-3.5 h-3.5 shrink-0 text-brand-terra dark:text-brand-terra-light" />
              <span className="truncate">{horse.trainer}</span>
            </div>
          )}
          {horse.microchip && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded">
                {horse.microchip}
              </span>
            </div>
          )}
        </div>

        {/* Best result */}
        {bestResult && (
          <div className="flex items-center gap-3 bg-brand-gold/10 rounded-lg px-4 py-3">
            <Trophy className="w-5 h-5 text-brand-gold shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-brand-gold">
                Miglior Risultato
              </p>
              <p className="text-sm text-card-foreground truncate">
                {bestResult.placement}&deg; &mdash; {bestResult.eventName}
              </p>
              <p className="text-xs text-muted-foreground">
                {bestResult.discipline} &middot; {bestResult.location}
              </p>
            </div>
          </div>
        )}

        {/* Competition results summary */}
        {horse.results.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Risultati ({horse.results.length})
            </p>
            <div className="space-y-1.5 max-h-40 overflow-y-auto">
              {horse.results.map((result, i) => (
                <div
                  key={`${result.eventName}-${i}`}
                  className="flex items-center justify-between text-sm py-1 border-b border-border/50 last:border-0"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-semibold text-card-foreground w-6 text-center shrink-0">
                      {result.placement}&deg;
                    </span>
                    <span className="text-muted-foreground truncate">
                      {result.eventName}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0 ml-2">
                    <MapPin className="w-3 h-3" />
                    {result.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Value range */}
        {horse.estimatedValue && (
          <div className="flex items-center justify-between bg-brand-terra/5 dark:bg-brand-terra-light/5 rounded-lg px-4 py-3">
            <span className="text-sm font-medium text-muted-foreground">
              Valore stimato
            </span>
            <span className="text-base font-bold text-brand-terra dark:text-brand-terra-light">
              {formatCurrency(horse.estimatedValue.min)} &ndash;{" "}
              {formatCurrency(horse.estimatedValue.max)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
