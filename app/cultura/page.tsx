"use client";

import { useState } from "react";
import {
  Film,
  Tv,
  Music,
  BookOpen,
  Star,
  Play,
  ExternalLink,
  ShoppingCart,
  Headphones,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Tab config                                                         */
/* ------------------------------------------------------------------ */
const tabs = [
  { key: "film", label: "Film", icon: <Film className="w-4 h-4" /> },
  { key: "serie", label: "Serie TV", icon: <Tv className="w-4 h-4" /> },
  { key: "musica", label: "Musica", icon: <Music className="w-4 h-4" /> },
  { key: "libri", label: "Libri", icon: <BookOpen className="w-4 h-4" /> },
];

/* ------------------------------------------------------------------ */
/*  Film data                                                          */
/* ------------------------------------------------------------------ */
const films = [
  {
    id: 1,
    title: "Per un pugno di dollari",
    year: 1964,
    director: "Sergio Leone",
    genre: "Spaghetti Western",
    description:
      "Lo straniero senza nome arriva in un villaggio messicano controllato da due bande rivali. Il film che ha inventato lo Spaghetti Western e reso Clint Eastwood una star mondiale.",
    rating: 4.5,
  },
  {
    id: 2,
    title: "Il buono, il brutto, il cattivo",
    year: 1966,
    director: "Sergio Leone",
    genre: "Spaghetti Western",
    description:
      "Tre uomini cercano un tesoro sepolto durante la Guerra Civile americana. Capolavoro assoluto del genere, con la colonna sonora iconica di Ennio Morricone.",
    rating: 5.0,
  },
  {
    id: 3,
    title: "Balla coi lupi",
    year: 1990,
    director: "Kevin Costner",
    genre: "Hollywood Classic",
    description:
      "Un tenente dell'esercito unionista viene assegnato a un avamposto di frontiera e scopre la cultura dei Sioux Lakota. Premio Oscar per il miglior film.",
    rating: 4.7,
  },
  {
    id: 4,
    title: "Gli spietati",
    year: 1992,
    director: "Clint Eastwood",
    genre: "Modern",
    description:
      "Un ex pistolero riprende le armi per un'ultima missione. Eastwood decostruisce il mito del West in questo western crepuscolare e malinconico.",
    rating: 4.6,
  },
  {
    id: 5,
    title: "Non e un paese per vecchi",
    year: 2007,
    director: "Joel & Ethan Coen",
    genre: "Modern",
    description:
      "Un cacciatore texano trova una valigetta piena di soldi e viene inseguito da un killer implacabile. Western noir moderno e thriller esistenziale.",
    rating: 4.8,
  },
  {
    id: 6,
    title: "Django Unchained",
    year: 2012,
    director: "Quentin Tarantino",
    genre: "Modern",
    description:
      "Uno schiavo liberato si unisce a un cacciatore di taglie tedesco per salvare la moglie. Tarantino reinventa il western con il suo stile unico.",
    rating: 4.5,
  },
  {
    id: 7,
    title: "Il potere del cane",
    year: 2021,
    director: "Jane Campion",
    genre: "Modern",
    description:
      "Un rancher carismatico e crudele tormenta la nuova moglie di suo fratello. Un western psicologico ambientato nel Montana degli anni '20.",
    rating: 4.3,
  },
  {
    id: 8,
    title: "Yellowstone (Il film)",
    year: 2024,
    director: "Taylor Sheridan",
    genre: "Modern",
    description:
      "La saga della famiglia Dutton approda sul grande schermo. Il ranch piu grande del Montana diventa teatro di conflitti familiari e politici epici.",
    rating: 4.2,
  },
];

const genreColors: Record<string, string> = {
  "Spaghetti Western": "bg-brand-terra/15 text-brand-terra",
  "Hollywood Classic": "bg-brand-gold/15 text-brand-gold",
  Modern: "bg-brand-denim/15 text-brand-denim-light",
};

const filmGradients = [
  "from-brand-terra/30 to-brand-denim/20",
  "from-brand-gold/25 to-brand-terra/15",
  "from-brand-sage/25 to-brand-denim/15",
  "from-brand-cuoio/25 to-brand-terra/10",
  "from-brand-denim/25 to-brand-gold/15",
  "from-brand-terra-dark/25 to-brand-cuoio/15",
  "from-brand-sage/20 to-brand-terra/15",
  "from-brand-gold/20 to-brand-denim/15",
];

/* ------------------------------------------------------------------ */
/*  Serie TV data                                                      */
/* ------------------------------------------------------------------ */
const series = [
  {
    id: 1,
    title: "Yellowstone",
    years: "2018-2024",
    seasons: 5,
    whereToWatch: "Paramount+ / Sky",
    description:
      "La famiglia Dutton controlla il ranch piu grande del Montana, lottando contro chi vuole le loro terre. La serie western piu vista della storia.",
    rating: 4.7,
  },
  {
    id: 2,
    title: "1883",
    years: "2021-2022",
    seasons: 1,
    whereToWatch: "Paramount+",
    description:
      "Il prequel di Yellowstone: la prima generazione dei Dutton viaggia verso ovest con una carovana di immigrati europei attraverso le Grandi Pianure.",
    rating: 4.8,
  },
  {
    id: 3,
    title: "1923",
    years: "2022-2024",
    seasons: 2,
    whereToWatch: "Paramount+",
    description:
      "Jacob e Cara Dutton (Harrison Ford e Helen Mirren) guidano la famiglia durante la Grande Depressione e il Proibizionismo nel Montana.",
    rating: 4.5,
  },
  {
    id: 4,
    title: "Longmire",
    years: "2012-2017",
    seasons: 6,
    whereToWatch: "Netflix",
    description:
      "Lo sceriffo Walt Longmire difende la legge nella contea di Absaroka, Wyoming. Basata sui romanzi di Craig Johnson, unisce western e poliziesco.",
    rating: 4.4,
  },
  {
    id: 5,
    title: "Justified",
    years: "2010-2015",
    seasons: 6,
    whereToWatch: "Sky / Disney+",
    description:
      "Il marshal Raylan Givens torna nelle montagne del Kentucky, dove deve fare i conti con il suo passato. Un moderno gunslinger del Sud.",
    rating: 4.6,
  },
  {
    id: 6,
    title: "Hell on Wheels",
    years: "2011-2016",
    seasons: 5,
    whereToWatch: "Netflix",
    description:
      "La costruzione della prima ferrovia transcontinentale americana, vista attraverso gli occhi di un ex soldato confederato in cerca di vendetta.",
    rating: 4.3,
  },
];

const seriesGradients = [
  "from-brand-denim/30 to-brand-terra/15",
  "from-brand-terra/25 to-brand-gold/15",
  "from-brand-gold/20 to-brand-denim/15",
  "from-brand-sage/25 to-brand-cuoio/10",
  "from-brand-cuoio/25 to-brand-denim/15",
  "from-brand-terra-dark/20 to-brand-sage/15",
];

/* ------------------------------------------------------------------ */
/*  Musica / Playlist data                                             */
/* ------------------------------------------------------------------ */
const playlists = [
  {
    id: 1,
    name: "Classic Country",
    description:
      "I grandi classici del country americano: dai padri fondatori ai Nashville sound. La colonna sonora del vero cowboy.",
    gradient: "from-brand-cuoio to-brand-terra-dark",
    artists: [
      "Johnny Cash — Ring of Fire",
      "Willie Nelson — On the Road Again",
      "Merle Haggard — Mama Tried",
      "Hank Williams — I'm So Lonesome I Could Cry",
      "Patsy Cline — Crazy",
    ],
  },
  {
    id: 2,
    name: "Modern Country",
    description:
      "Il meglio del country contemporaneo: dalle arene ai ranch, la musica che accompagna il nuovo western.",
    gradient: "from-brand-terra to-brand-gold",
    artists: [
      "Chris Stapleton — Tennessee Whiskey",
      "Zach Bryan — Something in the Orange",
      "Morgan Wallen — Whiskey Glasses",
      "Luke Combs — When It Rains It Pours",
      "Tyler Childers — Feathered Indians",
    ],
  },
  {
    id: 3,
    name: "Country Italiano",
    description:
      "Artisti italiani che cantano country e folk americano. La scena cresce e la qualita sorprende.",
    gradient: "from-brand-sage to-brand-denim",
    artists: [
      "Andrea Parodi Country Band",
      "Jack Jaselli",
      "The Sweet Life Society",
      "Cisco & Nashville Band",
      "Americani di Lombardia",
    ],
  },
  {
    id: 4,
    name: "Warm-up Show",
    description:
      "La playlist perfetta prima di una gara o un evento western. Energia, ritmo e atmosfera cowboy.",
    gradient: "from-brand-gold to-brand-terra",
    artists: [
      "Midland — Drinkin' Problem",
      "Brooks & Dunn — Boot Scootin' Boogie",
      "Alan Jackson — Chattahoochee",
      "Toby Keith — Should've Been a Cowboy",
      "Tim McGraw — Live Like You Were Dying",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Libri data                                                         */
/* ------------------------------------------------------------------ */
const books = [
  {
    id: 1,
    title: "L'equitazione western in Italia",
    author: "Marco Bianchi",
    language: "Italiano",
    description:
      "Guida completa alla monta western nel contesto italiano: discipline, strutture, cavalli e consigli per principianti e agonisti.",
  },
  {
    id: 2,
    title: "True Horsemanship Through Feel",
    author: "Bill Dorrance & Leslie Desmond",
    language: "English",
    description:
      "Il testo fondamentale sulla comunicazione con il cavallo basata sul feel. Un classico imprescindibile per ogni cavaliere western serio.",
  },
  {
    id: 3,
    title: "Addestramento del Quarter Horse",
    author: "Roberto Sironi",
    language: "Italiano",
    description:
      "Manuale pratico per l'addestramento del Quarter Horse americano: dalla doma alla preparazione per le competizioni di reining.",
  },
  {
    id: 4,
    title: "Vaquero Heritage",
    author: "Al Dunning",
    language: "English",
    description:
      "La tradizione vaquera californiana raccontata da uno dei piu grandi trainer al mondo. Tecniche, filosofia e storia del western riding.",
  },
  {
    id: 5,
    title: "Il cavaliere western",
    author: "Andrea Mazza",
    language: "Italiano",
    description:
      "Dalla sella alla pista: tutto cio che serve sapere per iniziare l'avventura western, con focus sulla realta italiana e le gare FISE/IRHA.",
  },
  {
    id: 6,
    title: "Ranch Horsemanship",
    author: "Curt Pate",
    language: "English",
    description:
      "Lavorare con i bovini, gestire un ranch e cavalcare con efficacia: la guida definitiva per chi sogna la vita ranch autentica.",
  },
];

const langColors: Record<string, string> = {
  Italiano: "bg-brand-sage/15 text-brand-sage",
  English: "bg-brand-denim/15 text-brand-denim-light",
};

const bookGradients = [
  "from-brand-cuoio-light/30 to-brand-terra/10",
  "from-brand-denim/20 to-brand-sage/10",
  "from-brand-gold/20 to-brand-cuoio/10",
  "from-brand-terra/15 to-brand-denim/10",
  "from-brand-sage/20 to-brand-gold/10",
  "from-brand-cuoio/15 to-brand-terra/10",
];

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function CulturaPage() {
  const [activeTab, setActiveTab] = useState("film");

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  HERO / PAGE HEADER                                          */}
      {/* ============================================================ */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-denim/25 via-brand-panna-dark to-brand-terra/10" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_25%_35%,rgba(54,69,79,0.6),transparent_50%),radial-gradient(circle_at_75%_65%,rgba(160,82,45,0.4),transparent_50%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-denim/15 text-brand-denim px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Film className="w-4 h-4" />
            Film, serie TV, musica e libri
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-4">
            Cultura{" "}
            <span className="text-brand-terra">Western</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed">
            Film, serie TV, musica e libri per vivere il western a 360&deg;
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TAB NAVIGATION                                              */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 -mt-6 relative z-10 sticky top-0 py-3 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-2 sm:gap-3 justify-center overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.key
                    ? "bg-brand-terra text-brand-panna shadow-md"
                    : "bg-card border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FILM SECTION                                                */}
      {/* ============================================================ */}
      {activeTab === "film" && (
        <section className="py-12 px-4 sm:px-6 animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                Film Western Imperdibili
              </h2>
              <p className="text-muted-foreground">
                Dal capolavoro di Leone al western contemporaneo: i film da
                vedere assolutamente.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {films.map((film, idx) => (
                <div
                  key={film.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  {/* Poster placeholder */}
                  <div
                    className={`relative h-52 bg-gradient-to-br ${filmGradients[idx % filmGradients.length]} flex items-center justify-center`}
                  >
                    <Film className="w-12 h-12 text-foreground/15" />
                    {/* Genre badge */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          genreColors[film.genre] ||
                          "bg-brand-denim/15 text-brand-denim-light"
                        }`}
                      >
                        {film.genre}
                      </span>
                    </div>
                    {/* Year badge */}
                    <div className="absolute top-3 right-3">
                      <span className="bg-card/80 backdrop-blur-sm text-foreground text-xs font-bold px-2.5 py-1 rounded-full">
                        {film.year}
                      </span>
                    </div>
                    {/* Play overlay */}
                    <div className="absolute inset-0 bg-brand-denim/0 group-hover:bg-brand-denim/40 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-brand-panna/90 rounded-full p-3">
                        <Play className="w-6 h-6 text-brand-denim fill-brand-denim" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-serif text-base font-bold text-card-foreground mb-1 group-hover:text-brand-terra transition-colors leading-snug">
                      {film.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-2">
                      Regia: {film.director}
                    </p>

                    {/* Star rating */}
                    <div className="flex items-center gap-0.5 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(film.rating)
                              ? "fill-brand-gold text-brand-gold"
                              : i < film.rating
                              ? "fill-brand-gold/50 text-brand-gold/50"
                              : "text-border"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-xs text-muted-foreground">
                        {film.rating}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {film.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/*  SERIE TV SECTION                                            */}
      {/* ============================================================ */}
      {activeTab === "serie" && (
        <section className="py-12 px-4 sm:px-6 animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                Serie TV Western
              </h2>
              <p className="text-muted-foreground">
                Le migliori serie western da vedere in streaming in Italia.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {series.map((show, idx) => (
                <div
                  key={show.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  {/* Poster placeholder */}
                  <div
                    className={`relative h-48 bg-gradient-to-br ${seriesGradients[idx % seriesGradients.length]} flex items-center justify-center`}
                  >
                    <Tv className="w-12 h-12 text-foreground/15" />
                    {/* Years badge */}
                    <div className="absolute top-3 left-3">
                      <span className="bg-card/80 backdrop-blur-sm text-foreground text-xs font-bold px-2.5 py-1 rounded-full">
                        {show.years}
                      </span>
                    </div>
                    {/* Seasons badge */}
                    <div className="absolute top-3 right-3">
                      <span className="bg-brand-terra/80 backdrop-blur-sm text-brand-panna text-xs font-bold px-2.5 py-1 rounded-full">
                        {show.seasons} stagion{show.seasons === 1 ? "e" : "i"}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-bold text-card-foreground mb-1 group-hover:text-brand-terra transition-colors">
                      {show.title}
                    </h3>

                    {/* Where to watch */}
                    <div className="inline-flex items-center gap-1.5 bg-brand-denim/10 text-brand-denim-light text-xs font-medium px-2.5 py-1 rounded-full mb-3">
                      <Tv className="w-3 h-3" />
                      {show.whereToWatch}
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-3 line-clamp-3">
                      {show.description}
                    </p>

                    {/* Star rating */}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(show.rating)
                              ? "fill-brand-gold text-brand-gold"
                              : i < show.rating
                              ? "fill-brand-gold/50 text-brand-gold/50"
                              : "text-border"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-xs text-muted-foreground">
                        {show.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/*  MUSICA SECTION                                              */}
      {/* ============================================================ */}
      {activeTab === "musica" && (
        <section className="py-12 px-4 sm:px-6 animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                Playlist Country & Western
              </h2>
              <p className="text-muted-foreground">
                Playlist curate per ogni momento: dal riscaldamento pre-gara alla
                serata in ranch.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {playlists.map((playlist) => (
                <div
                  key={playlist.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  {/* Gradient cover */}
                  <div
                    className={`relative h-40 bg-gradient-to-br ${playlist.gradient} flex items-center justify-center`}
                  >
                    <div className="bg-brand-panna/10 backdrop-blur-sm rounded-full p-4">
                      <Headphones className="w-10 h-10 text-brand-panna/80" />
                    </div>
                    {/* Decorative music notes */}
                    <div className="absolute top-4 right-4 text-brand-panna/20 text-3xl">
                      ♪
                    </div>
                    <div className="absolute bottom-4 left-4 text-brand-panna/15 text-2xl">
                      ♫
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-card-foreground mb-2 group-hover:text-brand-terra transition-colors">
                      {playlist.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {playlist.description}
                    </p>

                    {/* Sample tracks */}
                    <div className="border-t border-border pt-4 mb-5">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        In playlist
                      </h4>
                      <ul className="space-y-2">
                        {playlist.artists.map((artist, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-sm text-card-foreground"
                          >
                            <span className="w-5 h-5 flex items-center justify-center bg-brand-terra/10 text-brand-terra rounded-full text-xs font-bold flex-shrink-0">
                              {i + 1}
                            </span>
                            {artist}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Spotify button placeholder */}
                    <button className="w-full inline-flex items-center justify-center gap-2 bg-[#1DB954] hover:bg-[#1ed760] text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm">
                      <Music className="w-4 h-4" />
                      Ascolta su Spotify
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/*  LIBRI SECTION                                               */}
      {/* ============================================================ */}
      {activeTab === "libri" && (
        <section className="py-12 px-4 sm:px-6 animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                Libri Western & Equitazione
              </h2>
              <p className="text-muted-foreground">
                I libri fondamentali su equitazione western, horsemanship e
                cultura del ranch.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book, idx) => (
                <div
                  key={book.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  {/* Book cover placeholder */}
                  <div
                    className={`relative h-44 bg-gradient-to-br ${bookGradients[idx % bookGradients.length]} flex items-center justify-center`}
                  >
                    <BookOpen className="w-12 h-12 text-foreground/15" />
                    {/* Language badge */}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          langColors[book.language] ||
                          "bg-muted text-muted-foreground"
                        }`}
                      >
                        {book.language}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-serif text-base font-bold text-card-foreground mb-1 group-hover:text-brand-terra transition-colors leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      di {book.author}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                      {book.description}
                    </p>

                    {/* Buy button */}
                    <button className="w-full inline-flex items-center justify-center gap-2 bg-brand-terra hover:bg-brand-terra-dark text-brand-panna font-semibold px-4 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm">
                      <ShoppingCart className="w-4 h-4" />
                      Acquista
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/*  CTA BANNER                                                  */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-denim to-brand-terra-dark rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-terra/10 rounded-full blur-2xl" />

            <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-panna mb-4">
                Hai un suggerimento?
              </h2>
              <p className="text-brand-panna/80 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Conosci un film, una serie, un libro o una playlist che dovrebbe
                essere in questa pagina? Scrivici e lo aggiungeremo.
              </p>
              <button className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base">
                <ExternalLink className="w-5 h-5" />
                Suggerisci Contenuto
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
