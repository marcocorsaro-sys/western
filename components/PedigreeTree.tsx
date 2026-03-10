"use client";

import type { Horse } from "@/lib/types";
import { GitFork } from "lucide-react";

interface PedigreeTreeProps {
  horse: Horse;
  depth?: number;
}

/**
 * A single node in the pedigree tree.
 * Since the Horse type only stores sire/dam as strings (not nested Horse objects),
 * we display the names with placeholder "Sconosciuto" for missing ancestors.
 * Deeper generations (grandparents) are shown as unknown placeholders when
 * no deeper data is available.
 */
interface PedigreeNode {
  name: string;
  role: "soggetto" | "padre" | "madre" | "nonno_p" | "nonna_p" | "nonno_m" | "nonna_m" | "bisnonno" | "bisnonna";
  known: boolean;
}

function buildTree(horse: Horse, depth: number): PedigreeNode[][] {
  const generations: PedigreeNode[][] = [];

  // Generation 0: the horse itself
  generations.push([
    { name: horse.name, role: "soggetto", known: true },
  ]);

  if (depth >= 1) {
    // Generation 1: Sire & Dam
    generations.push([
      { name: horse.sire || "Sconosciuto", role: "padre", known: !!horse.sire },
      { name: horse.dam || "Sconosciuto", role: "madre", known: !!horse.dam },
    ]);
  }

  if (depth >= 2) {
    // Generation 2: Grandparents (placeholders since type only has strings)
    generations.push([
      { name: "Sconosciuto", role: "nonno_p", known: false },
      { name: "Sconosciuto", role: "nonna_p", known: false },
      { name: "Sconosciuto", role: "nonno_m", known: false },
      { name: "Sconosciuto", role: "nonna_m", known: false },
    ]);
  }

  if (depth >= 3) {
    // Generation 3: Great-grandparents
    generations.push(
      Array.from({ length: 8 }, () => ({
        name: "Sconosciuto",
        role: "bisnonno" as const,
        known: false,
      }))
    );
  }

  return generations;
}

const roleLabels: Record<string, string> = {
  soggetto: "Soggetto",
  padre: "Padre (Sire)",
  madre: "Madre (Dam)",
  nonno_p: "Nonno pat.",
  nonna_p: "Nonna pat.",
  nonno_m: "Nonno mat.",
  nonna_m: "Nonna mat.",
  bisnonno: "",
  bisnonna: "",
};

export default function PedigreeTree({
  horse,
  depth = 2,
}: PedigreeTreeProps) {
  const clampedDepth = Math.min(Math.max(depth, 1), 3);
  const generations = buildTree(horse, clampedDepth);

  return (
    <div className="w-full overflow-x-auto">
      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <GitFork className="w-5 h-5 text-brand-terra dark:text-brand-terra-light" />
        <h3 className="font-serif font-semibold text-lg text-foreground">
          Pedigree
        </h3>
      </div>

      {/* Desktop: horizontal tree using CSS grid */}
      <div className="hidden sm:block">
        <div
          className="grid gap-0 items-stretch"
          style={{
            gridTemplateColumns: `repeat(${generations.length}, minmax(120px, 1fr))`,
          }}
        >
          {generations.map((gen, genIdx) => (
            <div
              key={genIdx}
              className="flex flex-col justify-around gap-1 px-1"
            >
              {gen.map((node, nodeIdx) => (
                <div key={nodeIdx} className="relative flex items-center">
                  {/* Connector line from left */}
                  {genIdx > 0 && (
                    <div className="absolute -left-1 top-1/2 w-2 h-px bg-border" />
                  )}
                  {/* Connector line to right */}
                  {genIdx < generations.length - 1 && (
                    <div className="absolute -right-1 top-1/2 w-2 h-px bg-border" />
                  )}
                  {/* Vertical connector */}
                  {genIdx > 0 && gen.length > 1 && (
                    <div
                      className="absolute -left-1 w-px bg-border"
                      style={{
                        top: nodeIdx % 2 === 0 ? "50%" : "0",
                        bottom: nodeIdx % 2 === 0 ? "0" : "50%",
                      }}
                    />
                  )}

                  <div
                    className={`flex-1 rounded-lg border px-3 py-2 text-center transition-colors
                      ${
                        genIdx === 0
                          ? "bg-brand-terra/10 border-brand-terra/30 dark:bg-brand-terra-light/10 dark:border-brand-terra-light/30"
                          : node.known
                          ? "bg-card border-border hover:border-brand-terra/40 dark:hover:border-brand-terra-light/40"
                          : "bg-muted/50 border-border/50"
                      }`}
                  >
                    {roleLabels[node.role] && (
                      <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
                        {roleLabels[node.role]}
                      </p>
                    )}
                    <p
                      className={`font-serif text-xs font-semibold leading-tight truncate ${
                        node.known
                          ? "text-card-foreground"
                          : "text-muted-foreground/50 italic"
                      }`}
                    >
                      {node.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: vertical stacked layout */}
      <div className="sm:hidden space-y-2">
        {generations.map((gen, genIdx) => (
          <div key={genIdx}>
            {genIdx > 0 && (
              <div className="flex justify-center py-1">
                <div className="w-px h-4 bg-border" />
              </div>
            )}
            <div
              className={`grid gap-2 ${
                gen.length === 1
                  ? "grid-cols-1"
                  : gen.length === 2
                  ? "grid-cols-2"
                  : "grid-cols-2 sm:grid-cols-4"
              }`}
            >
              {gen.map((node, nodeIdx) => (
                <div
                  key={nodeIdx}
                  className={`rounded-lg border px-3 py-2 text-center transition-colors
                    ${
                      genIdx === 0
                        ? "bg-brand-terra/10 border-brand-terra/30 dark:bg-brand-terra-light/10 dark:border-brand-terra-light/30 col-span-full"
                        : node.known
                        ? "bg-card border-border"
                        : "bg-muted/50 border-border/50"
                    }`}
                >
                  {roleLabels[node.role] && (
                    <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
                      {roleLabels[node.role]}
                    </p>
                  )}
                  <p
                    className={`font-serif text-xs font-semibold leading-tight truncate ${
                      node.known
                        ? "text-card-foreground"
                        : "text-muted-foreground/50 italic"
                    }`}
                  >
                    {node.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Legend note */}
      <p className="text-[10px] text-muted-foreground italic mt-3">
        I dati genealogici oltre la prima generazione richiedono integrazione con il registro di razza.
      </p>
    </div>
  );
}
