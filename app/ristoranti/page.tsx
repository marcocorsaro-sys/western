"use client";

import { useState } from "react";
import {
  UtensilsCrossed,
  MapPin,
  Star,
  DollarSign,
  Wine,
  Coffee,
  Navigation,
} from "lucide-react";
import { restaurants } from "@/lib/data/restaurants";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */
const categories = [
  { key: "all", label: "Tutti", icon: <UtensilsCrossed className="w-4 h-4" /> },
  { key: "steakhouse", label: "Steakhouse", icon: <UtensilsCrossed className="w-4 h-4" /> },
  { key: "ranch", label: "Ranch Restaurant", icon: <Coffee className="w-4 h-4" /> },
  { key: "bar", label: "Bar & Country", icon: <Wine className="w-4 h-4" /> },
  { key: "food-truck", label: "Food Truck", icon: <UtensilsCrossed className="w-4 h-4" /> },
];

function matchCategory(type: string, categoryKey: string): boolean {
  if (categoryKey === "all") return true;
  const lower = type.toLowerCase();
  switch (categoryKey) {
    case "steakhouse":
      return lower.includes("steakhouse") || lower.includes("grill") || lower.includes("bbq") || lower.includes("barbecue");
    case "ranch":
      return lower.includes("ranch") || lower.includes("agriturismo") || lower.includes("ristorante country") || lower.includes("diner");
    case "bar":
      return lower.includes("pub") || lower.includes("saloon") || lower.includes("bar");
    case "food-truck":
      return lower.includes("truck") || lower.includes("tex-mex");
    default:
      return true;
  }
}

function priceRangeIndicator(range: string) {
  const normalized = range.replace(/[^€]/g, "");
  const count = Math.max(normalized.length, 1);
  return { filled: count, max: 4 };
}

const typeColors: Record<string, string> = {
  steakhouse: "bg-brand-terra/15 text-brand-terra",
  "ristorante tex-mex": "bg-brand-gold/15 text-brand-gold",
  "ristorante country": "bg-brand-sage/15 text-brand-sage",
  "pub & grill": "bg-brand-cuoio/15 text-brand-cuoio",
  "barbecue & smokehouse": "bg-brand-terra/15 text-brand-terra-dark",
  "diner americano": "bg-brand-gold/15 text-brand-gold",
  "agriturismo western": "bg-brand-sage/15 text-brand-sage",
  "steakhouse & saloon": "bg-brand-terra/15 text-brand-terra",
};

function getTypeColor(type: string): string {
  const lower = type.toLowerCase();
  return typeColors[lower] || "bg-brand-denim/10 text-brand-denim-light";
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function RistorantiPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = restaurants.filter((r) => matchCategory(r.type, activeCategory));

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  HERO / PAGE HEADER                                          */}
      {/* ============================================================ */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra/15 via-brand-panna-dark to-brand-cuoio/10" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_25%_35%,rgba(210,105,30,0.5),transparent_50%),radial-gradient(circle_at_75%_65%,rgba(218,165,32,0.3),transparent_50%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-terra/10 text-brand-terra px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <UtensilsCrossed className="w-4 h-4" />
            {restaurants.length} locali in tutta Italia
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-4">
            Ristoranti &{" "}
            <span className="text-brand-terra">Luoghi Western</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed">
            Dove vivere l&apos;atmosfera cowboy in Italia
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CATEGORY FILTERS                                            */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 -mt-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat.key
                      ? "bg-brand-terra text-brand-panna shadow-md"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {cat.icon}
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  MAP PLACEHOLDER                                             */}
      {/* ============================================================ */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-denim via-brand-denim to-brand-terra-dark rounded-2xl overflow-hidden">
            <div className="absolute inset-0 opacity-[0.07]">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(250,240,230,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(250,240,230,0.3) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
            </div>
            {/* Decorative dots */}
            <div className="absolute inset-0 overflow-hidden">
              {[
                { top: "25%", left: "40%", size: "w-2.5 h-2.5" },
                { top: "35%", left: "55%", size: "w-3 h-3" },
                { top: "50%", left: "45%", size: "w-2 h-2" },
                { top: "60%", left: "52%", size: "w-2.5 h-2.5" },
                { top: "30%", left: "30%", size: "w-2 h-2" },
                { top: "70%", left: "48%", size: "w-2 h-2" },
              ].map((dot, i) => (
                <div
                  key={i}
                  className={`absolute ${dot.size} bg-brand-gold/40 rounded-full`}
                  style={{ top: dot.top, left: dot.left }}
                />
              ))}
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center py-16 sm:py-20 px-6">
              <div className="bg-brand-panna/10 backdrop-blur-sm rounded-full p-3 mb-3">
                <MapPin className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-panna mb-1 text-center">
                Mappa interattiva in arrivo
              </h3>
              <p className="text-brand-panna/50 text-sm">
                Mapbox integration coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  RESTAURANT CARDS                                            */}
      {/* ============================================================ */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              ristoranti trovati
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((restaurant) => {
              const price = priceRangeIndicator(restaurant.priceRange);
              return (
                <div
                  key={restaurant.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  {/* Image placeholder */}
                  <div className="relative h-44 bg-gradient-to-br from-brand-cuoio-light/20 via-brand-panna-dark to-brand-terra/10 flex items-center justify-center">
                    <UtensilsCrossed className="w-12 h-12 text-brand-cuoio/25" />
                    {/* Type badge */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${getTypeColor(
                          restaurant.type
                        )}`}
                      >
                        {restaurant.type}
                      </span>
                    </div>
                    {/* Region badge */}
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 bg-brand-denim/80 backdrop-blur-sm text-brand-panna px-2.5 py-1 rounded-full text-xs font-semibold">
                        <MapPin className="w-3 h-3" />
                        {restaurant.region}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-bold text-card-foreground mb-2 group-hover:text-brand-terra transition-colors">
                      {restaurant.name}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                      {restaurant.description}
                    </p>

                    {/* Price & Rating row */}
                    <div className="flex items-center justify-between mb-4">
                      {/* Price range */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: price.max }).map((_, i) => (
                          <DollarSign
                            key={i}
                            className={`w-4 h-4 ${
                              i < price.filled
                                ? "text-brand-gold"
                                : "text-border"
                            }`}
                          />
                        ))}
                        <span className="ml-1.5 text-xs text-muted-foreground">
                          {restaurant.priceRange}
                        </span>
                      </div>

                      {/* Star rating */}
                      {restaurant.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
                          <span className="text-sm font-semibold text-card-foreground">
                            {restaurant.rating}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-3">
                      <button className="flex-1 inline-flex items-center justify-center gap-1.5 border-2 border-brand-terra text-brand-terra hover:bg-brand-terra/10 font-semibold px-4 py-2.5 rounded-lg transition-all duration-300 text-sm">
                        <Navigation className="w-3.5 h-3.5" />
                        Come arrivarci
                      </button>
                      <button className="flex-1 bg-brand-terra hover:bg-brand-terra-dark text-brand-panna font-semibold px-4 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm">
                        Prenota
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <UtensilsCrossed className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                Nessun ristorante trovato
              </h3>
              <p className="text-muted-foreground">
                Prova a selezionare un&apos;altra categoria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA                                                         */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-brand-cuoio to-brand-denim rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-panna/5 rounded-full blur-2xl" />

            <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16 text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-panna mb-4">
                Conosci un locale western?
              </h2>
              <p className="text-brand-panna/80 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Aiutaci a completare la mappa dei ristoranti e luoghi western in
                Italia. Segnalaci il tuo locale preferito.
              </p>
              <button className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base">
                <UtensilsCrossed className="w-5 h-5" />
                Segnala un Locale
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
