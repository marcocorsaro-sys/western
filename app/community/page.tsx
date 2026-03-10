"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  MessageSquare,
  Calendar,
  Star,
  Trophy,
  Mail,
  ArrowRight,
  Heart,
  Clock,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Mock data — Forum discussions                                      */
/* ------------------------------------------------------------------ */
const forumTopics = [
  {
    id: 1,
    username: "MarcoR_Reining",
    avatar: "MR",
    title: "Miglior sella per reining sotto i \u20AC3000?",
    preview:
      "Sto cercando una sella da reining di buona qualita senza spendere una fortuna. Ho visto la Cactus Saddlery e la Circle Y...",
    replies: 24,
    timeAgo: "2 ore fa",
    discipline: "Reining",
    liked: false,
  },
  {
    id: 2,
    username: "SaraCutting",
    avatar: "SC",
    title: "Consigli per primo Ranch Sorting",
    preview:
      "Ho appena iniziato ad avvicinarmi al ranch sorting con il mio quarter horse. Qualcuno puo darmi consigli su come preparare...",
    replies: 18,
    timeAgo: "5 ore fa",
    discipline: "Ranch Sorting",
    liked: false,
  },
  {
    id: 3,
    username: "LucaWestern",
    avatar: "LW",
    title: "Fieracavalli 2024 \u2014 chi viene?",
    preview:
      "Chi di voi ha intenzione di andare a Fieracavalli quest'anno? Organizziamo un incontro della community? Sarebbe bello...",
    replies: 42,
    timeAgo: "1 giorno fa",
    discipline: "Multi-disciplina",
    liked: false,
  },
  {
    id: 4,
    username: "ElenaTrail",
    avatar: "ET",
    title: "Alimentazione Quarter Horse in inverno",
    preview:
      "Con l'arrivo del freddo, come modificate la razione dei vostri cavalli? Il mio castrone tende a perdere peso durante...",
    replies: 31,
    timeAgo: "2 giorni fa",
    discipline: "Trail",
    liked: false,
  },
  {
    id: 5,
    username: "GiovanniNRHA",
    avatar: "GN",
    title: "NRHA rules 2024 \u2014 cosa cambia?",
    preview:
      "Ho letto le nuove regole NRHA per la prossima stagione e ci sono alcune novita importanti riguardo ai pattern e alla...",
    replies: 15,
    timeAgo: "3 giorni fa",
    discipline: "Reining",
    liked: false,
  },
  {
    id: 6,
    username: "FrancescaBreeder",
    avatar: "FB",
    title: "Stallone per monta 2024 \u2014 raccomandazioni",
    preview:
      "Cerco raccomandazioni per uno stallone reining/cow horse per la mia giumenta. Budget intorno ai \u20AC1500 per la monta. Preferisco...",
    replies: 27,
    timeAgo: "4 giorni fa",
    discipline: "Working Cow Horse",
    liked: false,
  },
];

/* ------------------------------------------------------------------ */
/*  Mock data — Featured Members                                       */
/* ------------------------------------------------------------------ */
const featuredMembers = [
  {
    id: 1,
    name: "Marco Rossi",
    avatar: "MR",
    region: "Lombardia",
    specialty: "Reining",
    horses: 3,
    posts: 145,
  },
  {
    id: 2,
    name: "Sara Colombo",
    avatar: "SC",
    region: "Toscana",
    specialty: "Cutting",
    horses: 2,
    posts: 98,
  },
  {
    id: 3,
    name: "Luca Bianchi",
    avatar: "LB",
    region: "Veneto",
    specialty: "Barrel Racing",
    horses: 4,
    posts: 212,
  },
  {
    id: 4,
    name: "Elena Ferri",
    avatar: "EF",
    region: "Emilia-Romagna",
    specialty: "Trail",
    horses: 1,
    posts: 76,
  },
];

/* ------------------------------------------------------------------ */
/*  Mock data — Upcoming Events (sidebar mini-calendar)                */
/* ------------------------------------------------------------------ */
const upcomingEvents = [
  {
    id: 1,
    name: "NRHA Italian Derby",
    date: "10 Maggio 2026",
    day: "10",
    month: "MAG",
    location: "Cremona",
    discipline: "Reining",
  },
  {
    id: 2,
    name: "Toscana Barrel Open",
    date: "22 Giugno 2026",
    day: "22",
    month: "GIU",
    location: "Grosseto",
    discipline: "Barrel Racing",
  },
  {
    id: 3,
    name: "AIQH National Championship",
    date: "5 Giugno 2026",
    day: "05",
    month: "GIU",
    location: "Arezzo",
    discipline: "All-Around",
  },
];

/* ------------------------------------------------------------------ */
/*  Stats banner data                                                  */
/* ------------------------------------------------------------------ */
const communityStats = [
  { label: "Membri", value: "2.500+", icon: Users },
  { label: "Discussioni", value: "150+", icon: MessageSquare },
  { label: "Discipline", value: "12", icon: Trophy },
];

/* ------------------------------------------------------------------ */
/*  Discipline tag colors                                              */
/* ------------------------------------------------------------------ */
const disciplineColors: Record<string, string> = {
  Reining: "bg-brand-terra/15 text-brand-terra",
  Cutting: "bg-brand-cuoio/15 text-brand-cuoio",
  "Barrel Racing": "bg-brand-gold/15 text-brand-gold",
  Trail: "bg-brand-sage/15 text-brand-sage",
  "Ranch Sorting": "bg-brand-denim/15 text-brand-denim dark:bg-brand-denim-light/15 dark:text-brand-denim-light",
  "Working Cow Horse": "bg-brand-cuoio/15 text-brand-cuoio",
  "Multi-disciplina": "bg-brand-gold/15 text-brand-gold",
  "All-Around": "bg-brand-terra/15 text-brand-terra",
};

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function CommunityPage() {
  const [email, setEmail] = useState("");
  const [likedTopics, setLikedTopics] = useState<Set<number>>(new Set());

  function toggleLike(topicId: number) {
    setLikedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  Page header                                                  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Users className="w-4 h-4" />
            Community italiana
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-panna mb-4 animate-fade-in">
            Community
          </h1>
          <p className="text-brand-panna/80 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Unisciti alla community italiana dell&apos;equitazione western
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  User stats banner                                            */}
      {/* ============================================================ */}
      <section className="relative -mt-10 z-20 px-4">
        <div className="max-w-4xl mx-auto bg-brand-denim rounded-2xl shadow-2xl py-6 px-4">
          <div className="grid grid-cols-3 gap-4 divide-brand-denim-light md:divide-x">
            {communityStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-1 px-4 py-3"
                >
                  <Icon className="w-5 h-5 text-brand-gold mb-1" />
                  <span className="text-2xl md:text-3xl font-bold text-brand-gold font-serif">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-brand-panna/80 tracking-wide uppercase">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  Main content: Forum + Sidebar                                */}
      {/* ============================================================ */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* ---- Forum Preview (main column) ---- */}
            <div className="flex-1">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                    Discussioni Recenti
                  </h2>
                  <p className="text-muted-foreground">
                    Le ultime conversazioni dalla community
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1 text-sm text-brand-terra font-medium">
                  <MessageSquare className="w-4 h-4" />
                  {forumTopics.length} topic
                </div>
              </div>

              {/* Topic list */}
              <div className="space-y-4">
                {forumTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="group bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-all duration-300 hover:border-brand-terra/30"
                  >
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-brand-terra to-brand-cuoio flex items-center justify-center text-brand-panna font-bold text-sm">
                        {topic.avatar}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {/* Username + time */}
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-foreground">
                            {topic.username}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {topic.timeAgo}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-serif font-semibold text-base text-card-foreground group-hover:text-brand-terra transition-colors mb-1.5 leading-snug">
                          {topic.title}
                        </h3>

                        {/* Preview */}
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                          {topic.preview}
                        </p>

                        {/* Bottom bar: discipline tag + replies + like */}
                        <div className="flex items-center gap-3 flex-wrap">
                          <span
                            className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                              disciplineColors[topic.discipline] ||
                              "bg-muted text-muted-foreground"
                            }`}
                          >
                            {topic.discipline}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MessageSquare className="w-3.5 h-3.5" />
                            {topic.replies} risposte
                          </span>
                          <button
                            onClick={() => toggleLike(topic.id)}
                            className={`flex items-center gap-1 text-xs transition-colors ${
                              likedTopics.has(topic.id)
                                ? "text-red-500"
                                : "text-muted-foreground hover:text-red-400"
                            }`}
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                likedTopics.has(topic.id) ? "fill-red-500" : ""
                              }`}
                            />
                            Mi piace
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA: Registrati */}
              <div className="mt-8 bg-gradient-to-r from-brand-terra/10 to-brand-gold/10 border border-brand-terra/20 rounded-xl p-6 text-center">
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  Registrati per partecipare
                </h3>
                <p className="text-muted-foreground text-sm mb-4 max-w-md mx-auto">
                  Entra nella community per rispondere alle discussioni,
                  pubblicare nuovi topic e connetterti con altri appassionati.
                </p>
                <button className="inline-flex items-center gap-2 bg-brand-terra hover:bg-brand-terra-dark text-brand-panna font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm">
                  <Users className="w-4 h-4" />
                  Registrati Ora
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ---- Sidebar ---- */}
            <aside className="lg:w-80 flex-shrink-0 space-y-8">
              {/* Upcoming Events mini-calendar */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="bg-brand-terra px-5 py-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-panna" />
                  <h3 className="font-serif font-semibold text-brand-panna text-sm">
                    Prossimi Eventi
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  {upcomingEvents.map((event) => (
                    <Link
                      key={event.id}
                      href="/calendario"
                      className="group flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      {/* Date badge */}
                      <div className="flex-shrink-0 w-12 h-12 bg-brand-terra/10 rounded-lg flex flex-col items-center justify-center">
                        <span className="text-sm font-bold text-brand-terra leading-none">
                          {event.day}
                        </span>
                        <span className="text-[10px] font-semibold text-brand-terra/70 uppercase">
                          {event.month}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-card-foreground group-hover:text-brand-terra transition-colors truncate">
                          {event.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {event.location} &middot; {event.discipline}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    </Link>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <Link
                    href="/calendario"
                    className="block text-center text-sm text-brand-terra hover:text-brand-terra-dark font-medium py-2 border border-brand-terra/30 rounded-lg hover:bg-brand-terra/5 transition-colors"
                  >
                    Vedi tutti gli eventi
                  </Link>
                </div>
              </div>

              {/* Featured Members */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="bg-brand-denim px-5 py-3 flex items-center gap-2">
                  <Star className="w-4 h-4 text-brand-gold" />
                  <h3 className="font-serif font-semibold text-brand-panna text-sm">
                    Membri in Evidenza
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  {featuredMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      {/* Avatar */}
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-cuoio flex items-center justify-center text-brand-panna font-bold text-xs">
                        {member.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-card-foreground truncate">
                          {member.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.region} &middot; {member.specialty}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <p className="text-xs text-muted-foreground">
                          {member.horses}{" "}
                          {member.horses === 1 ? "cavallo" : "cavalli"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.posts} post
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  Newsletter section                                           */}
      {/* ============================================================ */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-terra to-brand-denim rounded-2xl overflow-hidden shadow-2xl">
            {/* Decorative circles */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-cuoio/10 rounded-full blur-2xl" />

            <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 text-center">
              <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <Mail className="w-4 h-4" />
                Newsletter settimanale
              </div>

              <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-panna mb-4">
                Resta Aggiornato
              </h2>

              <p className="text-brand-panna/80 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Ricevi le ultime notizie dalla community, i risultati delle gare
                e gli eventi in programma direttamente nella tua casella email.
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
    </div>
  );
}
