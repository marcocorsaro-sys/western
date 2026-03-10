import Link from "next/link";
import { Star, ShoppingBag, ChevronRight } from "lucide-react";
import { brands } from "@/lib/data/brands";

/* ------------------------------------------------------------------ */
/*  Category metadata                                                  */
/* ------------------------------------------------------------------ */
const categoryMeta: Record<
  string,
  { label: string; emoji: string; description: string; color: string }
> = {
  stivali: {
    label: "Stivali",
    emoji: "🥾",
    description:
      "I migliori stivali western in commercio: dal lavoro quotidiano alla competizione, passando per modelli artigianali di lusso.",
    color: "bg-brand-terra/15 text-brand-terra",
  },
  cappelli: {
    label: "Cappelli",
    emoji: "🤠",
    description:
      "Cappelli western in feltro e paglia dai brand piu iconici. Trova il modello perfetto per ogni stagione e occasione.",
    color: "bg-brand-gold/15 text-brand-gold",
  },
  jeans: {
    label: "Jeans",
    emoji: "👖",
    description:
      "Jeans progettati per la sella: taglio ergonomico, tessuti resistenti e cuciture piatte per il massimo comfort a cavallo.",
    color: "bg-brand-denim/15 text-brand-denim dark:bg-brand-denim-light/15 dark:text-brand-denim-light",
  },
  selle: {
    label: "Selle",
    emoji: "🐴",
    description:
      "Selle western di qualita per reining, cutting, barrel racing e trail. Marchi americani e italiani a confronto.",
    color: "bg-brand-cuoio/15 text-brand-cuoio",
  },
  abbigliamento: {
    label: "Abbigliamento",
    emoji: "👔",
    description:
      "Abbigliamento western per uomo e donna: giacche, camicie, gilet e accessori dallo stile autentico del West.",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  },
  protezioni: {
    label: "Protezioni",
    emoji: "🛡️",
    description:
      "Stinchiere, paranocche e protezioni sportive per cavalli atleti. Tecnologie avanzate per la massima sicurezza.",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  },
  integratori: {
    label: "Integratori",
    emoji: "💊",
    description:
      "Integratori e prodotti per la salute del cavallo: articolari, digestivi, vitamine e minerali per prestazioni ottimali.",
    color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  },
  grooming: {
    label: "Grooming",
    emoji: "✨",
    description:
      "Prodotti per la cura e il benessere del cavallo: shampoo, spray lucidanti, repellenti e trattamenti per il manto.",
    color: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  },
  tech: {
    label: "Tech",
    emoji: "📱",
    description:
      "Tecnologia per l'equitazione western: sensori, GPS, app di analisi e strumenti digitali per monitorare il cavallo.",
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  },
};

/* ------------------------------------------------------------------ */
/*  Static params                                                      */
/* ------------------------------------------------------------------ */
export function generateStaticParams() {
  return Object.keys(categoryMeta).map((categoria) => ({ categoria }));
}

/* ------------------------------------------------------------------ */
/*  Price range visual                                                 */
/* ------------------------------------------------------------------ */
function PriceRange({ range }: { range: string }) {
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
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default async function BrandCategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const meta = categoryMeta[categoria];
  const categoryBrands = brands.filter((b) => b.category === categoria);

  if (!meta) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🤷</p>
          <h1 className="font-serif text-2xl font-bold text-foreground mb-2">
            Categoria non trovata
          </h1>
          <Link
            href="/brand"
            className="text-brand-terra hover:text-brand-terra-dark font-semibold"
          >
            Torna ai Brand
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  Page header                                                  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-brand-panna/60 mb-6">
            <Link
              href="/brand"
              className="hover:text-brand-panna transition-colors"
            >
              Brand
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-panna font-medium">
              {meta.label}
            </span>
          </nav>

          <div className="text-center">
            <span className="text-5xl mb-4 block">{meta.emoji}</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-panna mb-4">
              {meta.label}
            </h1>
            <p className="text-brand-panna/80 text-lg max-w-2xl mx-auto leading-relaxed">
              {meta.description}
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  Brand grid                                                   */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-muted-foreground mb-8">
            <span className="font-semibold text-foreground">
              {categoryBrands.length}
            </span>{" "}
            {categoryBrands.length === 1 ? "brand" : "brand"} nella categoria{" "}
            <span className="font-semibold text-foreground capitalize">
              {meta.label}
            </span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryBrands.map((brand) => (
              <div
                key={brand.id}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Header strip */}
                <div className="h-2 bg-gradient-to-r from-brand-terra via-brand-cuoio to-brand-gold" />

                <div className="p-6">
                  {/* Name + badge */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-serif text-xl font-bold text-card-foreground group-hover:text-brand-terra transition-colors">
                      {brand.name}
                    </h3>
                    <span
                      className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${meta.color}`}
                    >
                      {meta.label}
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
            ))}
          </div>

          {/* Empty state */}
          {categoryBrands.length === 0 && (
            <div className="text-center py-20">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-lg text-muted-foreground mb-4">
                Nessun brand trovato in questa categoria.
              </p>
              <Link
                href="/brand"
                className="text-brand-terra hover:text-brand-terra-dark font-semibold"
              >
                Torna a tutti i brand
              </Link>
            </div>
          )}

          {/* Back link */}
          {categoryBrands.length > 0 && (
            <div className="mt-12 text-center">
              <Link
                href="/brand"
                className="inline-flex items-center gap-2 text-brand-terra hover:text-brand-terra-dark font-semibold transition-colors"
              >
                ← Tutti i Brand &amp; Prodotti
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
