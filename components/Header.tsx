"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { href: "/calendario", label: "Calendario" },
  { href: "/discipline", label: "Discipline" },
  { href: "/futurity", label: "Futurity" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/ranking", label: "Ranking" },
  { href: "/brand", label: "Brand" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/ranch", label: "Ranch" },
  { href: "/cultura", label: "Cultura" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-border transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="font-serif text-2xl font-bold tracking-tight text-brand-terra dark:text-brand-terra-light transition-colors hover:text-brand-terra-dark dark:hover:text-brand-gold-light"
        >
          WesternItalia
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? "text-brand-terra dark:text-brand-terra-light bg-brand-terra/10 dark:bg-brand-terra-light/10"
                      : "text-foreground/80 hover:text-brand-terra dark:hover:text-brand-terra-light hover:bg-muted"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-terra dark:bg-brand-terra-light rounded-full" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right side: theme toggle + mobile menu button */}
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Passa alla modalità chiara"
                : "Passa alla modalità scura"
            }
            className="rounded-full p-2 text-foreground/70 transition-colors hover:bg-muted hover:text-brand-terra dark:hover:text-brand-gold-light"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={mobileOpen}
            className="rounded-full p-2 text-foreground/70 transition-colors hover:bg-muted lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile slide-out panel */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-background border-l border-border shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="font-serif text-lg font-bold text-brand-terra dark:text-brand-terra-light">
            Menu
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Chiudi menu"
            className="rounded-full p-2 text-foreground/70 hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="flex flex-col gap-1 px-3 py-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-terra dark:text-brand-terra-light bg-brand-terra/10 dark:bg-brand-terra-light/10"
                      : "text-foreground/80 hover:text-brand-terra dark:hover:text-brand-terra-light hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
