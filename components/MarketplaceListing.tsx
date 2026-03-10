"use client";

import type { MarketplaceListing as MarketplaceListingType } from "@/lib/types";
import {
  MapPin,
  Tag,
  Calendar,
  Mail,
  Bookmark,
} from "lucide-react";

interface MarketplaceListingProps {
  listing: MarketplaceListingType;
}

const typeBadge: Record<
  MarketplaceListingType["type"],
  { label: string; className: string }
> = {
  cavallo: {
    label: "Cavallo",
    className:
      "bg-brand-terra/15 text-brand-terra dark:bg-brand-terra-light/15 dark:text-brand-terra-light",
  },
  sella: {
    label: "Sella",
    className:
      "bg-brand-cuoio/15 text-brand-cuoio dark:bg-brand-cuoio-light/15 dark:text-brand-cuoio-light",
  },
  attrezzatura: {
    label: "Attrezzatura",
    className:
      "bg-brand-sage/15 text-brand-sage",
  },
  stallone: {
    label: "Stallone",
    className:
      "bg-brand-gold/15 text-brand-gold dark:bg-brand-gold-light/15 dark:text-brand-gold-light",
  },
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function MarketplaceListing({
  listing,
}: MarketplaceListingProps) {
  const badge = typeBadge[listing.type];

  return (
    <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Image placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-brand-cuoio-light/30 via-brand-panna-dark to-brand-terra/10 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
        {listing.type === "cavallo" || listing.type === "stallone" ? (
          <span className="text-6xl opacity-30 select-none">🐴</span>
        ) : listing.type === "sella" ? (
          <span className="text-5xl opacity-30 select-none">🪑</span>
        ) : (
          <span className="text-5xl opacity-30 select-none">🤠</span>
        )}

        {/* Type badge */}
        <span
          className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${badge.className}`}
        >
          {badge.label}
        </span>

        {/* Bookmark icon */}
        <button
          className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 dark:bg-black/40 text-muted-foreground hover:text-brand-terra dark:hover:text-brand-terra-light transition-colors"
          aria-label="Salva annuncio"
        >
          <Bookmark className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-serif font-semibold text-lg text-card-foreground group-hover:text-brand-terra dark:group-hover:text-brand-terra-light transition-colors leading-tight line-clamp-2">
          {listing.title}
        </h3>

        {/* Description excerpt */}
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {listing.description}
        </p>

        {/* Price */}
        {listing.price != null && (
          <p className="text-xl font-bold text-brand-terra dark:text-brand-terra-light">
            {formatPrice(listing.price)}
          </p>
        )}
        {listing.price == null && (
          <p className="text-sm font-semibold text-muted-foreground italic">
            Prezzo su richiesta
          </p>
        )}

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 shrink-0" />
            {listing.location}
          </span>
          {listing.discipline && (
            <span className="inline-flex items-center gap-1">
              <Tag className="w-3 h-3 shrink-0" />
              {listing.discipline}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3 shrink-0" />
            {formatDate(listing.createdAt)}
          </span>
        </div>

        {/* Contact button */}
        {listing.contact && (
          <a
            href={`mailto:${listing.contact}`}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-terra px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-terra-dark dark:bg-brand-terra-light dark:text-brand-denim dark:hover:bg-brand-gold-light"
          >
            <Mail className="w-4 h-4" />
            Contatta il venditore
          </a>
        )}
      </div>
    </div>
  );
}
