"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ShoppingBag, ChevronRight } from "lucide-react";
import { brands } from "@/lib/data/brands";

/* ------------------------------------------------------------------ */
/*  Category config                                                    */
/* ------------------------------------------------------------------ */
const categories = [
  { slug: "tutti", label: "Tutti", emoji: "🏷️" },
  { slug: "stivali", label: "Stivali", emoji: "🥾" },
  { slug: "cappelli", label: "Cappelli", emoji: "🤠" },
  { slug: "jeans", label: "Jeans", emoji: "👖" },
  { slug: "selle", label: "Selle", emoji: "🐴" },
  { slug: "abbigliamento", label: "Abbigliamento", emoji: "👔" },
  { slug: "protezioni", label: "Protezioni", emoji: "🛡️" },
  { slug: "integratori", label: "Integratori", emoji: "💊" },
  { slug: "grooming", label: "Grooming", emoji: "✨" },
  { slug: "tech", label: "Tech", emoji: "📱" },
];

const categoryColors: Record<string, string> = {
  stivali: "bg-brand-terra/15 text-brand-terra",
  cappelli: "bg-brand-gold/15 text-brand-gold",
  jeans: "bg-brand-denim/15 text-brand-denim dark:bg-brand-denim-light/15 dark:text-brand-denim-light",
  selle: "bg-brand-cuoio/15 text-brand-cuoio",
  abbigliamento: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  protezioni: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  integratori: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  grooming: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  tech: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
};

/* ------------------------------------------------------------------ */
/*  Price range visual                                                 */
/* ------------------------------------------------------------------ */
function PriceRange({ range }: { range: string }) {
  // Count number of euro signs (max level)
  const segments = range.split("-").map((s) => s.trim());
  const maxLevel = segments.reduce((max, seg) => {
    const count = (seg.match(/€/g) || []).length;
    return Math.max(max, count);
  }, 0);
  const minLevel = segments.reduce((min, seg) => {
    const count = (seg.match(/€/g) || []).length;
    return Math.min(min, count);
  }, 4);

  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-muted-foreground mr-1">Prezzo:</span>
      {[1, 2, 3, 4].map((level) => (
        <div
          key={level}
          className={`w-2.5 h-2.5 rounded-full transition-colors ${
            level >= minLevel && level <= maxLevel
              ? "bg-brand-gold"
              : "bg-border"
          }`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">{range}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Star rating                                                        */
/* ------------------------------------------------------------------ */
function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star
          key={`full-${i}`}
          className="w-4 h-4 text-brand-gold fill-brand-gold"
        />
      ))}
      {hasHalf && (
        <div className="relative w-4 h-4">
          <Star className="absolute inset-0 w-4 h-4 text-border" />
          <div className="absolute inset-0 w-1/2 overflow-hidden">
            <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
          </div>
        </div>
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} className="w-4 h-4 text-border" />
      ))}
      <span className="ml-1.5 text-sm font-medium text-muted-foreground">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Brand card                                                         */
/* ------------------------------------------------------------------ */
function BrandCard({ brand }: { brand: (typeof brands)[number] }) {
  const colorClass =
    categoryColors[brand.category] || "bg-muted text-muted-foreground";

  return (
    <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Header strip */}
      <div className="h-2 bg-gradient-to-r from-brand-terra via-brand-cuoio to-brand-gold" />

      <div className="p-6">
        {/* Name + category badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-serif text-xl font-bold text-card-foreground group-hover:text-brand-terra transition-colors">
            {brand.name}
          </h3>
          <span
            className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${colorClass}`}
          >
            {brand.category.charAt(0).toUpperCase() + brand.category.slice(1)}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
          {brand.description}
        </p>

        {/* Price range */}
        <div className="mb-3">
          <PriceRange range={brand.priceRange} />
        </div>

        {/* Star rating */}
        {brand.rating && (
          <div className="mb-4">
            <StarRating rating={brand.rating} />
          </div>
        )}

        {/* Dove comprare */}
        {brand.whereToBy.length > 0 && (
          <div className="pt-4 border-t border-border">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              <ShoppingBag className="w-3.5 h-3.5" />
              Dove comprare
            </div>
            <div className="flex flex-wrap gap-1.5">
              {brand.whereToBy.map((retailer) => (
                <span
                  key={retailer}
                  className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md"
                >
                  {retailer}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function BrandIndexPage() {
  const [activeCategory, setActiveCategory] = useState("tutti");

  const filtered =
    activeCategory === "tutti"
      ? brands
      : brands.filter((b) => b.category === activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  Page header                                                  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-panna mb-4 animate-fade-in">
            Brand &amp; Prodotti
          </h1>
          <p className="text-brand-panna/80 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            I migliori marchi per ogni categoria del mondo western: stivali,
            cappelli, selle, abbigliamento e molto altro. Confronta brand,
            scopri dove acquistare e trova il prodotto perfetto per te.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  Category pills                                               */}
      {/* ============================================================ */}
      <section className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.slug
                    ? "bg-brand-terra text-brand-panna shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-brand-terra/10 hover:text-brand-terra"
                }`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  Brand grid                                                   */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Result count + category link */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "brand trovato" : "brand trovati"}
              {activeCategory !== "tutti" && (
                <span>
                  {" "}
                  nella categoria{" "}
                  <span className="font-semibold text-foreground capitalize">
                    {activeCategory}
                  </span>
                </span>
              )}
            </p>
            {activeCategory !== "tutti" && (
              <Link
                href={`/brand/${activeCategory}`}
                className="inline-flex items-center gap-1 text-sm text-brand-terra hover:text-brand-terra-dark font-semibold transition-colors group"
              >
                Pagina categoria
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-lg text-muted-foreground">
                Nessun brand trovato in questa categoria.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
