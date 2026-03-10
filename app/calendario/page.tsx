"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Filter,
  List,
  Grid,
  Map,
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { events } from "@/lib/data/events";
import { disciplines } from "@/lib/data/disciplines";
import type { Event } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const ITALIAN_MONTHS = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];

const ITALIAN_WEEKDAYS = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

const ITALIAN_REGIONS = [
  "Abruzzo",
  "Basilicata",
  "Calabria",
  "Campania",
  "Emilia-Romagna",
  "Friuli Venezia Giulia",
  "Lazio",
  "Liguria",
  "Lombardia",
  "Marche",
  "Molise",
  "Piemonte",
  "Puglia",
  "Sardegna",
  "Sicilia",
  "Toscana",
  "Trentino-Alto Adige",
  "Umbria",
  "Valle d'Aosta",
  "Veneto",
];

const EVENT_TYPES = [
  { value: "competizione", label: "Competizione", color: "bg-red-500" },
  { value: "fiera", label: "Fiera", color: "bg-blue-500" },
  { value: "clinic", label: "Clinic", color: "bg-green-500" },
  { value: "spettacolo", label: "Spettacolo", color: "bg-purple-500" },
] as const;

type ViewMode = "mese" | "lista" | "mappa";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function getTypeBadgeClasses(type: Event["type"]): string {
  switch (type) {
    case "competizione":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
    case "fiera":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
    case "clinic":
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
    case "spettacolo":
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
  }
}

function getTypeDotColor(type: Event["type"]): string {
  switch (type) {
    case "competizione":
      return "bg-red-500";
    case "fiera":
      return "bg-blue-500";
    case "clinic":
      return "bg-green-500";
    case "spettacolo":
      return "bg-purple-500";
  }
}


function formatShortDate(dateStr: string): { day: string; month: string } {
  const d = new Date(dateStr + "T00:00:00");
  return {
    day: d.getDate().toString().padStart(2, "0"),
    month: ITALIAN_MONTHS[d.getMonth()].substring(0, 3).toUpperCase(),
  };
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  const day = new Date(year, month, 1).getDay();
  // Convert from Sunday=0 to Monday=0
  return day === 0 ? 6 : day - 1;
}

/* ------------------------------------------------------------------ */
/*  Event Card Component                                               */
/* ------------------------------------------------------------------ */

function EventCard({ event }: { event: Event }) {
  const { day, month } = formatShortDate(event.date);

  return (
    <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex">
        {/* Date badge */}
        <div className="flex-shrink-0 w-20 bg-brand-terra flex flex-col items-center justify-center py-4">
          <span className="text-2xl font-bold text-brand-panna leading-none">
            {day}
          </span>
          <span className="text-xs font-semibold text-brand-panna/80 uppercase tracking-wider mt-1">
            {month}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-serif font-semibold text-card-foreground group-hover:text-brand-terra transition-colors line-clamp-1">
              {event.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-2">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTypeBadgeClasses(event.type)}`}
            >
              {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
            </span>
            {event.discipline && (
              <Link
                href={`/discipline/${event.discipline}`}
                className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-brand-cuoio-light/30 text-brand-terra-dark dark:bg-brand-cuoio/20 dark:text-brand-cuoio-light hover:bg-brand-cuoio-light/50 transition-colors"
              >
                {event.discipline
                  .split("-")
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(" ")}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default function CalendarioPage() {
  const now = new Date();
  const [viewMode, setViewMode] = useState<ViewMode>("lista");
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);

  // Filters
  const [filterDiscipline, setFilterDiscipline] = useState("");
  const [filterRegion, setFilterRegion] = useState("");
  const [filterTypes, setFilterTypes] = useState<string[]>([]);
  const [filterMonth, setFilterMonth] = useState<number | "">("");

  // Toggle event type filter
  const toggleType = (type: string) => {
    setFilterTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  // Filtered events
  const filteredEvents = useMemo(() => {
    return events
      .filter((e) => {
        if (filterDiscipline && e.discipline !== filterDiscipline) return false;
        if (filterRegion && e.region !== filterRegion) return false;
        if (filterTypes.length > 0 && !filterTypes.includes(e.type))
          return false;
        if (filterMonth !== "") {
          const eventMonth = new Date(e.date + "T00:00:00").getMonth();
          if (eventMonth !== filterMonth) return false;
        }
        return true;
      })
      .sort(
        (a, b) =>
          new Date(a.date + "T00:00:00").getTime() -
          new Date(b.date + "T00:00:00").getTime()
      );
  }, [filterDiscipline, filterRegion, filterTypes, filterMonth]);

  // Group events by month for list view
  const groupedEvents = useMemo(() => {
    const groups: Record<string, Event[]> = {};
    filteredEvents.forEach((event) => {
      const d = new Date(event.date + "T00:00:00");
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(event);
    });
    return groups;
  }, [filteredEvents]);

  // Events for current month (calendar view)
  const monthEvents = useMemo(() => {
    return filteredEvents.filter((e) => {
      const d = new Date(e.date + "T00:00:00");
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });
  }, [filteredEvents, currentMonth, currentYear]);

  // Events keyed by day
  const eventsByDay = useMemo(() => {
    const map: Record<number, Event[]> = {};
    monthEvents.forEach((e) => {
      const day = new Date(e.date + "T00:00:00").getDate();
      if (!map[day]) map[day] = [];
      map[day].push(e);
    });
    return map;
  }, [monthEvents]);

  // Calendar grid
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDay(null);
  };

  const hasActiveFilters =
    filterDiscipline !== "" ||
    filterRegion !== "" ||
    filterTypes.length > 0 ||
    filterMonth !== "";

  const clearFilters = () => {
    setFilterDiscipline("");
    setFilterRegion("");
    setFilterTypes([]);
    setFilterMonth("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ============================================================ */}
      {/*  PAGE HEADER                                                 */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark py-16 sm:py-20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%)]" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-panna mb-4">
            Calendario Eventi
          </h1>
          <p className="text-brand-panna/80 text-lg sm:text-xl max-w-2xl mx-auto">
            Tutti gli eventi western in Italia ed Europa
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TOOLBAR                                                     */}
      {/* ============================================================ */}
      <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* View mode toggles */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode("mese")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === "mese"
                  ? "bg-card text-brand-terra shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Grid className="w-4 h-4" />
              <span className="hidden sm:inline">Mese</span>
            </button>
            <button
              onClick={() => setViewMode("lista")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === "lista"
                  ? "bg-card text-brand-terra shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">Lista</span>
            </button>
            <button
              onClick={() => setViewMode("mappa")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === "mappa"
                  ? "bg-card text-brand-terra shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Map className="w-4 h-4" />
              <span className="hidden sm:inline">Mappa</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                showFilters || hasActiveFilters
                  ? "border-brand-terra bg-brand-terra/10 text-brand-terra"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
              }`}
            >
              <Filter className="w-4 h-4" />
              Filtri
              {hasActiveFilters && (
                <span className="ml-1 w-5 h-5 rounded-full bg-brand-terra text-brand-panna text-xs flex items-center justify-center">
                  !
                </span>
              )}
            </button>

            {/* Add event button */}
            <button
              onClick={() => setShowAddEvent(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-brand-gold hover:bg-brand-gold-light text-brand-denim transition-all shadow-sm hover:shadow"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Aggiungi Evento</span>
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/*  FILTERS PANEL                                               */}
        {/* ============================================================ */}
        {showFilters && (
          <div className="border-t border-border bg-card/80 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Discipline dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Disciplina
                  </label>
                  <select
                    value={filterDiscipline}
                    onChange={(e) => setFilterDiscipline(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/40"
                  >
                    <option value="">Tutte le discipline</option>
                    {disciplines.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Region dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Regione
                  </label>
                  <select
                    value={filterRegion}
                    onChange={(e) => setFilterRegion(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/40"
                  >
                    <option value="">Tutte le regioni</option>
                    {ITALIAN_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Type checkboxes */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Tipo evento
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {EVENT_TYPES.map(({ value, label, color }) => (
                      <button
                        key={value}
                        onClick={() => toggleType(value)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                          filterTypes.includes(value)
                            ? "border-brand-terra bg-brand-terra/10 text-brand-terra"
                            : "border-border text-muted-foreground hover:border-foreground/30"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${color}`}
                        />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Month selector */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Mese
                  </label>
                  <select
                    value={filterMonth}
                    onChange={(e) =>
                      setFilterMonth(
                        e.target.value === "" ? "" : parseInt(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/40"
                  >
                    <option value="">Tutti i mesi</option>
                    {ITALIAN_MONTHS.map((m, i) => (
                      <option key={i} value={i}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {filteredEvents.length} event
                    {filteredEvents.length !== 1 ? "i" : "o"} trovati
                  </p>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-brand-terra hover:text-brand-terra-dark font-medium transition-colors"
                  >
                    Resetta filtri
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ============================================================ */}
      {/*  MAIN CONTENT                                                */}
      {/* ============================================================ */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* ------- MONTH GRID VIEW ------- */}
        {viewMode === "mese" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Calendar grid */}
            <div className="lg:col-span-2">
              {/* Month navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={prevMonth}
                  className="p-2 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  {ITALIAN_MONTHS[currentMonth]} {currentYear}
                </h2>
                <button
                  onClick={nextMonth}
                  className="p-2 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Weekday headers */}
              <div className="grid grid-cols-7 mb-2">
                {ITALIAN_WEEKDAYS.map((d) => (
                  <div
                    key={d}
                    className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider py-2"
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Day cells */}
              <div className="grid grid-cols-7 border-t border-l border-border">
                {/* Empty leading cells */}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div
                    key={`empty-${i}`}
                    className="border-r border-b border-border bg-muted/30 min-h-[80px] sm:min-h-[100px]"
                  />
                ))}

                {/* Day cells */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dayEvents = eventsByDay[day] || [];
                  const isToday =
                    day === now.getDate() &&
                    currentMonth === now.getMonth() &&
                    currentYear === now.getFullYear();
                  const isSelected = day === selectedDay;

                  return (
                    <button
                      key={day}
                      onClick={() =>
                        setSelectedDay(selectedDay === day ? null : day)
                      }
                      className={`border-r border-b border-border min-h-[80px] sm:min-h-[100px] p-1.5 sm:p-2 text-left transition-all hover:bg-brand-terra/5 ${
                        isSelected ? "bg-brand-terra/10 ring-2 ring-inset ring-brand-terra" : ""
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-medium ${
                          isToday
                            ? "bg-brand-terra text-brand-panna"
                            : "text-foreground"
                        }`}
                      >
                        {day}
                      </span>

                      {/* Event dots */}
                      {dayEvents.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {dayEvents.slice(0, 3).map((e) => (
                            <span
                              key={e.id}
                              className={`w-2 h-2 rounded-full ${getTypeDotColor(e.type)}`}
                              title={e.title}
                            />
                          ))}
                          {dayEvents.length > 3 && (
                            <span className="text-xs text-muted-foreground">
                              +{dayEvents.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Event title preview on larger screens */}
                      {dayEvents.length > 0 && (
                        <div className="hidden sm:block mt-1">
                          {dayEvents.slice(0, 2).map((e) => (
                            <p
                              key={e.id}
                              className="text-xs text-muted-foreground truncate leading-snug"
                            >
                              {e.title}
                            </p>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                {EVENT_TYPES.map(({ label, color }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar: selected day events */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card border border-border rounded-xl overflow-hidden">
                <div className="bg-brand-terra/10 px-5 py-4 border-b border-border">
                  <h3 className="font-serif font-semibold text-foreground">
                    {selectedDay
                      ? `${selectedDay} ${ITALIAN_MONTHS[currentMonth]} ${currentYear}`
                      : "Seleziona un giorno"}
                  </h3>
                  {selectedDay && eventsByDay[selectedDay] && (
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {eventsByDay[selectedDay].length} event
                      {eventsByDay[selectedDay].length !== 1 ? "i" : "o"}
                    </p>
                  )}
                </div>

                <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
                  {selectedDay && eventsByDay[selectedDay] ? (
                    eventsByDay[selectedDay].map((event) => (
                      <div
                        key={event.id}
                        className="p-3 rounded-lg bg-muted/50 border border-border/50"
                      >
                        <h4 className="font-serif font-semibold text-sm text-card-foreground mb-1">
                          {event.title}
                        </h4>
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-2">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTypeBadgeClasses(event.type)}`}
                          >
                            {event.type.charAt(0).toUpperCase() +
                              event.type.slice(1)}
                          </span>
                          {event.discipline && (
                            <span className="text-xs text-brand-terra font-medium">
                              {event.discipline
                                .split("-")
                                .map(
                                  (w) =>
                                    w.charAt(0).toUpperCase() + w.slice(1)
                                )
                                .join(" ")}
                            </span>
                          )}
                        </div>
                        {event.description && (
                          <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                            {event.description}
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        {selectedDay
                          ? "Nessun evento in questa data"
                          : "Clicca su un giorno per vedere gli eventi"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------- LIST VIEW ------- */}
        {viewMode === "lista" && (
          <div>
            {Object.keys(groupedEvents).length === 0 ? (
              <div className="text-center py-16">
                <Calendar className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Nessun evento trovato
                </h3>
                <p className="text-muted-foreground">
                  Prova a modificare i filtri per vedere piu risultati
                </p>
              </div>
            ) : (
              <div className="space-y-10">
                {Object.entries(groupedEvents).map(([key, evts]) => {
                  const [year, month] = key.split("-").map(Number);
                  return (
                    <div key={key}>
                      <h2 className="font-serif text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-lg bg-brand-terra/10 flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-brand-terra" />
                        </span>
                        {ITALIAN_MONTHS[month]} {year}
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {evts.map((event) => (
                          <EventCard key={event.id} event={event} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ------- MAP VIEW ------- */}
        {viewMode === "mappa" && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 rounded-full bg-brand-terra/10 flex items-center justify-center mb-6">
              <Map className="w-12 h-12 text-brand-terra/60" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
              Mappa Interattiva
            </h3>
            <p className="text-muted-foreground text-lg max-w-md">
              Mappa interattiva disponibile prossimamente
            </p>
            <p className="text-sm text-muted-foreground/70 mt-2">
              Potrai visualizzare tutti gli eventi sulla mappa d&apos;Italia e
              filtrare per zona
            </p>
          </div>
        )}
      </div>

      {/* ============================================================ */}
      {/*  ADD EVENT MODAL                                             */}
      {/* ============================================================ */}
      {showAddEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowAddEvent(false)}
          />
          <div className="relative bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
            <button
              onClick={() => setShowAddEvent(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            <div className="w-16 h-16 rounded-full bg-brand-gold/15 flex items-center justify-center mx-auto mb-5">
              <Plus className="w-8 h-8 text-brand-gold" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
              Aggiungi il Tuo Evento
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Funzionalita in arrivo — contattaci per aggiungere il tuo evento
              al calendario WesternItalia.
            </p>

            <a
              href="mailto:info@westernitalia.it"
              className="inline-flex items-center gap-2 mt-6 bg-brand-terra hover:bg-brand-terra-dark text-brand-panna font-semibold px-6 py-3 rounded-lg transition-all"
            >
              Contattaci
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
