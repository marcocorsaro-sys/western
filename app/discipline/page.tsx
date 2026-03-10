import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { disciplines } from "@/lib/data/disciplines";
import type { Metadata } from "next";

/* ------------------------------------------------------------------ */
/*  Metadata                                                           */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: "Discipline Western — WesternItalia",
  description:
    "Scopri tutte le discipline dell'equitazione western: reining, cutting, barrel racing, trail, ranch sorting e molto altro. Regolamenti, glossari e gare in Italia.",
};

/* ------------------------------------------------------------------ */
/*  Card accent colors — rotating palette                              */
/* ------------------------------------------------------------------ */

const CARD_ACCENTS = [
  {
    bg: "bg-brand-terra/10",
    border: "hover:border-brand-terra/40",
    icon: "text-brand-terra",
    emoji: "bg-brand-terra/15",
  },
  {
    bg: "bg-brand-gold/10",
    border: "hover:border-brand-gold/40",
    icon: "text-brand-gold",
    emoji: "bg-brand-gold/15",
  },
  {
    bg: "bg-brand-denim/10",
    border: "hover:border-brand-denim/40",
    icon: "text-brand-denim",
    emoji: "bg-brand-denim/15",
  },
  {
    bg: "bg-brand-sage/10",
    border: "hover:border-brand-sage/40",
    icon: "text-brand-sage",
    emoji: "bg-brand-sage/15",
  },
  {
    bg: "bg-brand-cuoio/10",
    border: "hover:border-brand-cuoio/40",
    icon: "text-brand-cuoio",
    emoji: "bg-brand-cuoio/15",
  },
  {
    bg: "bg-purple-500/10",
    border: "hover:border-purple-500/40",
    icon: "text-purple-500",
    emoji: "bg-purple-500/15",
  },
];

/* ------------------------------------------------------------------ */
/*  Discipline emoji / icon map                                        */
/* ------------------------------------------------------------------ */

const DISCIPLINE_EMOJIS: Record<string, string> = {
  "ranch-sorting": "🤠",
  "team-penning": "🐄",
  reining: "🐴",
  "barrel-racing": "🏇",
  "pole-bending": "⚡",
  trail: "🌲",
  "western-pleasure": "🎠",
  cutting: "✂️",
  "working-cow-horse": "🐂",
  "ranch-riding": "🏜️",
  "versatility-ranch-horse": "⭐",
  horsemanship: "🎯",
};

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default function DisciplinePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* ============================================================ */}
      {/*  PAGE HEADER                                                 */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark py-16 sm:py-20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(210,105,30,0.3),transparent_50%)]" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-panna mb-4">
            Discipline Western
          </h1>
          <p className="text-brand-panna/80 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Dall&apos;adrenalina del Barrel Racing alla precisione del Reining:
            scopri tutte le specialita dell&apos;equitazione western praticate in
            Italia
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  DISCIPLINE GRID                                             */}
      {/* ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {disciplines.map((discipline, index) => {
              const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
              const emoji =
                DISCIPLINE_EMOJIS[discipline.slug] || "🐎";

              return (
                <Link
                  key={discipline.slug}
                  href={`/discipline/${discipline.slug}`}
                  className={`group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${accent.border}`}
                >
                  {/* Colored emoji / icon area */}
                  <div
                    className={`${accent.emoji} px-6 py-8 flex items-center justify-center`}
                  >
                    <span
                      className="text-5xl group-hover:scale-110 transition-transform duration-300"
                      role="img"
                      aria-label={discipline.name}
                    >
                      {emoji}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-bold text-card-foreground group-hover:text-brand-terra transition-colors mb-2">
                      {discipline.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                      {discipline.description}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${accent.icon} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    >
                      Scopri di piu
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA SECTION                                                 */}
      {/* ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Non sai da dove iniziare?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Il Reining e la disciplina western piu praticata in Italia ed e un
            ottimo punto di partenza. Se preferisci l&apos;adrenalina, prova il
            Barrel Racing. Per chi ama il lavoro di squadra, il Ranch Sorting e
            perfetto.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/discipline/reining"
              className="inline-flex items-center gap-2 bg-brand-terra hover:bg-brand-terra-dark text-brand-panna font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Inizia dal Reining
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/calendario"
              className="inline-flex items-center gap-2 border-2 border-border hover:border-brand-terra/40 text-foreground hover:text-brand-terra font-semibold px-8 py-3.5 rounded-xl transition-all duration-300"
            >
              Vedi gli Eventi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
