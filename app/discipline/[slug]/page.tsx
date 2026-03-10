import { notFound } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Trophy,
  Play,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { disciplines } from "@/lib/data/disciplines";
import { events } from "@/lib/data/events";
import GlossaryAccordion from "./GlossaryAccordion";

/* ------------------------------------------------------------------ */
/*  Static params                                                      */
/* ------------------------------------------------------------------ */

export function generateStaticParams() {
  return disciplines.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const discipline = disciplines.find((d) => d.slug === params.slug);
  if (!discipline) return { title: "Disciplina non trovata" };
  return {
    title: `${discipline.name} — WesternItalia`,
    description: discipline.description.substring(0, 160),
  };
}

/* ------------------------------------------------------------------ */
/*  Type badge helper                                                  */
/* ------------------------------------------------------------------ */

function getTypeBadgeClasses(type: string): string {
  switch (type) {
    case "competizione":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
    case "fiera":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
    case "clinic":
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
    case "spettacolo":
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

/* ------------------------------------------------------------------ */
/*  Page component (server component)                                  */
/* ------------------------------------------------------------------ */

export default function DisciplinaDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const discipline = disciplines.find((d) => d.slug === params.slug);
  if (!discipline) notFound();

  // Filter upcoming events for this discipline
  const now = new Date();
  const disciplineEvents = events
    .filter(
      (e) =>
        e.discipline === discipline.slug &&
        new Date(e.date + "T00:00:00") >= now
    )
    .sort(
      (a, b) =>
        new Date(a.date + "T00:00:00").getTime() -
        new Date(b.date + "T00:00:00").getTime()
    );

  const MONTHS_SHORT = [
    "GEN", "FEB", "MAR", "APR", "MAG", "GIU",
    "LUG", "AGO", "SET", "OTT", "NOV", "DIC",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ============================================================ */}
      {/*  HERO SECTION                                                */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark py-20 sm:py-28">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(210,105,30,0.3),transparent_50%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Trophy className="w-4 h-4" />
            Disciplina Western
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-panna mb-6">
            {discipline.name}
          </h1>
          <p className="text-brand-panna/80 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            {discipline.description}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  REGOLAMENTO                                                 */}
      {/* ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-brand-terra/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-brand-terra" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Regolamento
            </h2>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
            {discipline.rules ? (
              <p className="text-foreground leading-relaxed text-lg">
                {discipline.rules}
              </p>
            ) : (
              <div className="text-center py-8">
                <BookOpen className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-muted-foreground italic">
                  Regolamento in fase di aggiornamento
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  GLOSSARIO                                                   */}
      {/* ============================================================ */}
      {discipline.glossary && discipline.glossary.length > 0 && (
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-muted/50">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-brand-gold" />
              </div>
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  Glossario
                </h2>
                <p className="text-muted-foreground text-sm mt-0.5">
                  I termini tecnici della disciplina
                </p>
              </div>
            </div>

            <GlossaryAccordion glossary={discipline.glossary} />
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/*  PROSSIME GARE                                               */}
      {/* ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-brand-terra/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-brand-terra" />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Prossime Gare
              </h2>
              <p className="text-muted-foreground text-sm mt-0.5">
                I prossimi appuntamenti di {discipline.name}
              </p>
            </div>
          </div>

          {disciplineEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {disciplineEvents.map((event) => {
                const d = new Date(event.date + "T00:00:00");
                const day = d.getDate().toString().padStart(2, "0");
                const month = MONTHS_SHORT[d.getMonth()];

                return (
                  <div
                    key={event.id}
                    className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex">
                      <div className="flex-shrink-0 w-20 bg-brand-terra flex flex-col items-center justify-center py-4">
                        <span className="text-2xl font-bold text-brand-panna leading-none">
                          {day}
                        </span>
                        <span className="text-xs font-semibold text-brand-panna/80 uppercase tracking-wider mt-1">
                          {month}
                        </span>
                      </div>
                      <div className="flex-1 p-4 min-w-0">
                        <h3 className="font-serif font-semibold text-card-foreground group-hover:text-brand-terra transition-colors mb-1 line-clamp-1">
                          {event.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-2">
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTypeBadgeClasses(event.type)}`}
                        >
                          {event.type.charAt(0).toUpperCase() +
                            event.type.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl p-8 text-center">
              <Calendar className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">
                Nessuna gara in programma al momento. Controlla il{" "}
                <Link
                  href="/calendario"
                  className="text-brand-terra hover:text-brand-terra-dark font-medium"
                >
                  calendario completo
                </Link>{" "}
                per tutti gli eventi.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  VIDEO                                                       */}
      {/* ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Play className="w-6 h-6 text-purple-500" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Video
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-2xl overflow-hidden"
              >
                <div className="aspect-video bg-gradient-to-br from-brand-denim/20 to-brand-terra/10 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-brand-panna/20 flex items-center justify-center mb-4">
                    <Play className="w-8 h-8 text-brand-terra/60" />
                  </div>
                  <p className="text-sm text-muted-foreground font-medium px-4 text-center">
                    Video delle migliori performance — in arrivo
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  RANKING CTA                                                 */}
      {/* ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-terra to-brand-denim rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-cuoio/10 rounded-full blur-2xl" />

            <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 flex flex-col sm:flex-row items-center gap-8">
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                  <Trophy className="w-4 h-4" />
                  Classifiche Ufficiali
                </div>
                <h2 className="font-serif text-3xl font-bold text-brand-panna mb-3">
                  Ranking {discipline.name}
                </h2>
                <p className="text-brand-panna/80 leading-relaxed">
                  Consulta le classifiche aggiornate dei migliori binomi
                  italiani nella disciplina {discipline.name}.
                </p>
              </div>

              <Link
                href={`/ranking/${discipline.slug}`}
                className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap text-lg"
              >
                Vedi Ranking
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
