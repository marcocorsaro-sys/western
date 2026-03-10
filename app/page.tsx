"use client";

import Link from "next/link";
import {
  Calendar,
  Trophy,
  MapPin,
  ChevronRight,
  Star,
  Users,
  Mail,
  ArrowRight,
  DollarSign,
  Mountain,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  Animated counter hook                                              */
/* ------------------------------------------------------------------ */
function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out quad
            const eased = 1 - (1 - progress) * (1 - progress);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { count, ref };
}

/* ------------------------------------------------------------------ */
/*  Mock data                                                          */
/* ------------------------------------------------------------------ */
const upcomingEvents = [
  {
    id: 1,
    name: "Fieracavalli Verona",
    date: "2026-04-18",
    day: "18",
    month: "APR",
    location: "Verona, Veneto",
    discipline: "Multi-disciplina",
  },
  {
    id: 2,
    name: "NRHA Italian Derby",
    date: "2026-05-10",
    day: "10",
    month: "MAG",
    location: "Cremona, Lombardia",
    discipline: "Reining",
  },
  {
    id: 3,
    name: "AIQH National Championship",
    date: "2026-06-05",
    day: "05",
    month: "GIU",
    location: "Arezzo, Toscana",
    discipline: "All-Around",
  },
  {
    id: 4,
    name: "Toscana Barrel Race Open",
    date: "2026-06-22",
    day: "22",
    month: "GIU",
    location: "Grosseto, Toscana",
    discipline: "Barrel Racing",
  },
];

const disciplines = [
  {
    slug: "reining",
    name: "Reining",
    emoji: "🐴",
    description:
      "Lo spettacolare dressage western: spin, sliding stop e cambi di galoppo.",
  },
  {
    slug: "barrel-racing",
    name: "Barrel Racing",
    emoji: "🏇",
    description:
      "Velocita e agilita: corsa contro il tempo tra i barili nel pattern a trifoglio.",
  },
  {
    slug: "cutting",
    name: "Cutting",
    emoji: "🐄",
    description:
      "L'arte di separare il vitello dalla mandria, giudicata su stile e controllo.",
  },
  {
    slug: "trail",
    name: "Trail",
    emoji: "🌲",
    description:
      "Percorso a ostacoli che simula situazioni reali di lavoro in campagna.",
  },
  {
    slug: "ranch-sorting",
    name: "Ranch Sorting",
    emoji: "🤠",
    description:
      "Lavoro di squadra per separare e smistare i bovini nel minor tempo possibile.",
  },
  {
    slug: "working-cow-horse",
    name: "Working Cow Horse",
    emoji: "🐂",
    description:
      "Combinazione di reining e lavoro con il bovino: versatilita al massimo.",
  },
];

const marketplaceHorses = [
  {
    id: 1,
    name: "Sparkle Whiz Gun",
    breed: "Quarter Horse",
    price: "15.000 - 20.000",
    location: "Cremona, Lombardia",
  },
  {
    id: 2,
    name: "Smart Little Peppy",
    breed: "Quarter Horse",
    price: "25.000 - 35.000",
    location: "Arezzo, Toscana",
  },
  {
    id: 3,
    name: "Miss Dual Pep",
    breed: "Quarter Horse",
    price: "10.000 - 15.000",
    location: "Padova, Veneto",
  },
];

const featuredRanches = [
  {
    id: 1,
    name: "Ranch delle Querce",
    region: "Toscana",
    description:
      "Allevamento e addestramento Quarter Horse specializzato in reining dal 1998.",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Valle Western Ranch",
    region: "Lombardia",
    description:
      "Centro di formazione western con istruttori certificati NRHA e strutture moderne.",
    rating: 4.6,
  },
  {
    id: 3,
    name: "Podere San Lorenzo",
    region: "Umbria",
    description:
      "Agriturismo equestre immerso nel verde con programmi per principianti e agonisti.",
    rating: 4.9,
  },
];

const stats = [
  { label: "Eventi", value: 200, suffix: "+" },
  { label: "Discipline", value: 12, suffix: "" },
  { label: "Cavalieri", value: 500, suffix: "+" },
  { label: "Ranch", value: 150, suffix: "+" },
];

/* ------------------------------------------------------------------ */
/*  Stat item component                                                */
/* ------------------------------------------------------------------ */
function StatItem({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix: string;
}) {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="flex flex-col items-center gap-1 px-4 py-3">
      <span className="text-3xl md:text-4xl font-bold text-brand-gold font-serif">
        {count}
        {suffix}
      </span>
      <span className="text-sm text-brand-panna/80 tracking-wide uppercase">
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  1. HERO SECTION                                             */}
      {/* ============================================================ */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        {/* Decorative overlay pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(210,105,30,0.3),transparent_50%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-brand-panna leading-tight mb-6 animate-fade-in">
            Il Portale Italiano
            <br />
            <span className="text-brand-gold">dell&apos;Equitazione Western</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-brand-panna/85 mb-10 leading-relaxed animate-slide-up">
            Calendario eventi, classifiche, marketplace e community per
            cavalieri e appassionati di Quarter Horse
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
            <Link
              href="/calendario"
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base"
            >
              <Calendar className="w-5 h-5" />
              Esplora il Calendario
            </Link>
            <Link
              href="/discipline/reining"
              className="inline-flex items-center gap-2 border-2 border-brand-panna/60 hover:border-brand-panna text-brand-panna hover:bg-brand-panna/10 font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 text-base"
            >
              <Trophy className="w-5 h-5" />
              Scopri le Discipline
            </Link>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  2. QUICK STATS BAR                                          */}
      {/* ============================================================ */}
      <section className="relative -mt-10 z-20 px-4">
        <div className="max-w-4xl mx-auto bg-brand-denim rounded-2xl shadow-2xl py-6 px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-brand-denim-light md:divide-x">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  3. PROSSIMI EVENTI                                          */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
                Prossimi Eventi
              </h2>
              <p className="text-muted-foreground text-lg">
                I principali appuntamenti del calendario western italiano
              </p>
            </div>
            <Link
              href="/calendario"
              className="inline-flex items-center gap-1 text-brand-terra hover:text-brand-terra-dark font-semibold transition-colors group"
            >
              Vedi tutti
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Events grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEvents.map((event) => (
              <Link
                key={event.id}
                href="/calendario"
                className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Date badge */}
                <div className="bg-brand-terra px-4 py-3 flex items-center gap-3">
                  <div className="text-center">
                    <span className="block text-2xl font-bold text-brand-panna leading-none">
                      {event.day}
                    </span>
                    <span className="block text-xs font-semibold text-brand-panna/80 uppercase tracking-wider">
                      {event.month}
                    </span>
                  </div>
                  <div className="h-8 w-px bg-brand-panna/30" />
                  <span className="text-xs font-medium bg-brand-panna/20 text-brand-panna px-2 py-1 rounded-full">
                    {event.discipline}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-serif font-semibold text-card-foreground text-lg mb-2 group-hover:text-brand-terra transition-colors">
                    {event.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                    {event.location}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  4. DISCIPLINE IN EVIDENZA                                   */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
              Discipline in Evidenza
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Scopri le specialita dell&apos;equitazione western: tradizione,
              atletismo e un legame unico tra cavallo e cavaliere
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {disciplines.map((disc) => (
              <Link
                key={disc.slug}
                href={`/discipline/${disc.slug}`}
                className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-terra/40"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="text-4xl flex-shrink-0"
                    role="img"
                    aria-label={disc.name}
                  >
                    {disc.emoji}
                  </span>
                  <div>
                    <h3 className="font-serif font-semibold text-lg text-card-foreground group-hover:text-brand-terra transition-colors mb-1">
                      {disc.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {disc.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-terra opacity-0 group-hover:opacity-100 transition-opacity">
                  Scopri di piu
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  5. MARKETPLACE PREVIEW                                      */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
                Marketplace
              </h2>
              <p className="text-muted-foreground text-lg">
                Cavalli in vendita selezionati dai migliori allevamenti italiani
              </p>
            </div>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-1 text-brand-terra hover:text-brand-terra-dark font-semibold transition-colors group"
            >
              Vai al Marketplace
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketplaceHorses.map((horse) => (
              <div
                key={horse.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Placeholder image area */}
                <div className="h-48 bg-gradient-to-br from-brand-cuoio-light/30 to-brand-panna-dark flex items-center justify-center">
                  <span className="text-6xl opacity-40">🐎</span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif font-semibold text-lg text-card-foreground mb-1">
                    {horse.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {horse.breed}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-brand-terra font-bold text-base">
                      <DollarSign className="w-4 h-4" />
                      <span>&euro; {horse.price}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {horse.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  6. RANCH IN EVIDENZA                                        */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
                Ranch in Evidenza
              </h2>
              <p className="text-muted-foreground text-lg">
                Le migliori strutture western su tutto il territorio italiano
              </p>
            </div>
            <Link
              href="/ranch"
              className="inline-flex items-center gap-1 text-brand-terra hover:text-brand-terra-dark font-semibold transition-colors group"
            >
              Scopri i Ranch
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRanches.map((ranch) => (
              <div
                key={ranch.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Placeholder image area */}
                <div className="h-40 bg-gradient-to-br from-brand-sage/20 to-brand-panna-dark flex items-center justify-center">
                  <Mountain className="w-12 h-12 text-brand-sage/50" />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-card-foreground">
                        {ranch.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                        <MapPin className="w-3.5 h-3.5" />
                        {ranch.region}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded-full text-sm font-semibold">
                      <Star className="w-3.5 h-3.5 fill-brand-gold" />
                      {ranch.rating}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                    {ranch.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  7. CTA BANNER - NEWSLETTER                                  */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-terra to-brand-denim rounded-2xl overflow-hidden shadow-2xl">
            {/* Decorative circles */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-cuoio/10 rounded-full blur-2xl" />

            <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 text-center">
              <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <Users className="w-4 h-4" />
                Oltre 500 cavalieri iscritti
              </div>

              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-panna mb-4">
                Unisciti alla Community
              </h2>

              <p className="text-brand-panna/80 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Ricevi aggiornamenti su eventi, classifiche e novita dal mondo
                dell&apos;equitazione western in Italia. Una newsletter a
                settimana, niente spam.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEmail("");
                }}
                className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
              >
                <div className="relative flex-1 w-full">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-denim/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="La tua email"
                    required
                    className="w-full pl-10 pr-4 py-3.5 rounded-lg bg-brand-panna text-brand-denim placeholder:text-brand-denim/50 focus:outline-none focus:ring-2 focus:ring-brand-gold font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Iscriviti
                </button>
              </form>

              <p className="text-brand-panna/50 text-xs mt-4">
                Iscrivendoti accetti la nostra informativa sulla privacy.
                Cancellati quando vuoi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
