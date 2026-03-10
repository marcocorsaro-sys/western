"use client";

import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";
import { useState } from "react";

const sezioniLinks = [
  { href: "/calendario", label: "Calendario Eventi" },
  { href: "/discipline", label: "Discipline" },
  { href: "/futurity", label: "Futurity" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/ranking", label: "Ranking" },
];

const risorseLinks = [
  { href: "/brand", label: "Brand & Sponsor" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/ranch", label: "Ranch" },
  { href: "/cultura", label: "Cultura Western" },
  { href: "/community", label: "Community" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      // TODO: integrate with newsletter service
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: About */}
          <div>
            <Link
              href="/"
              className="font-serif text-xl font-bold text-brand-terra dark:text-brand-terra-light"
            >
              WesternItalia
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Il portale di riferimento per l&apos;equitazione western e i
              Quarter Horse in Italia. Scopri eventi, discipline, allevamenti e
              la cultura del mondo western italiano.
            </p>
            {/* Social links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com/westernitalia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguici su Instagram"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-brand-terra/10 hover:text-brand-terra dark:hover:bg-brand-terra-light/10 dark:hover:text-brand-terra-light"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/westernitalia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguici su Facebook"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-brand-terra/10 hover:text-brand-terra dark:hover:bg-brand-terra-light/10 dark:hover:text-brand-terra-light"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com/@westernitalia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguici su YouTube"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-brand-terra/10 hover:text-brand-terra dark:hover:bg-brand-terra-light/10 dark:hover:text-brand-terra-light"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Sezioni */}
          <div>
            <h3 className="font-serif text-base font-semibold text-foreground">
              Sezioni
            </h3>
            <ul className="mt-4 space-y-2.5">
              {sezioniLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand-terra dark:hover:text-brand-terra-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Risorse */}
          <div>
            <h3 className="font-serif text-base font-semibold text-foreground">
              Risorse
            </h3>
            <ul className="mt-4 space-y-2.5">
              {risorseLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand-terra dark:hover:text-brand-terra-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contatti & Newsletter */}
          <div>
            <h3 className="font-serif text-base font-semibold text-foreground">
              Contatti
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-terra dark:text-brand-terra-light" />
                <span className="text-sm text-muted-foreground">
                  Italia
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-terra dark:text-brand-terra-light" />
                <a
                  href="mailto:info@westernitalia.it"
                  className="text-sm text-muted-foreground transition-colors hover:text-brand-terra dark:hover:text-brand-terra-light"
                >
                  info@westernitalia.it
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-terra dark:text-brand-terra-light" />
                <a
                  href="tel:+390000000000"
                  className="text-sm text-muted-foreground transition-colors hover:text-brand-terra dark:hover:text-brand-terra-light"
                >
                  +39 000 000 0000
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-foreground">
                Newsletter
              </h4>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Resta aggiornato su eventi e novit&agrave; del mondo western.
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-3 flex gap-2"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Indirizzo email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="La tua email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-terra focus:outline-none focus:ring-1 focus:ring-brand-terra dark:focus:border-brand-terra-light dark:focus:ring-brand-terra-light"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-brand-terra px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-terra-dark dark:bg-brand-terra-light dark:text-brand-denim dark:hover:bg-brand-gold-light"
                >
                  Iscriviti
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-xs font-medium text-brand-sage">
                  Grazie per l&apos;iscrizione!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-muted-foreground">
            &copy; 2024 WesternItalia. Tutti i diritti riservati.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <Link
              href="/privacy"
              className="transition-colors hover:text-brand-terra dark:hover:text-brand-terra-light"
            >
              Privacy Policy
            </Link>
            <Link
              href="/termini"
              className="transition-colors hover:text-brand-terra dark:hover:text-brand-terra-light"
            >
              Termini d&apos;Uso
            </Link>
            <Link
              href="/cookie"
              className="transition-colors hover:text-brand-terra dark:hover:text-brand-terra-light"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
