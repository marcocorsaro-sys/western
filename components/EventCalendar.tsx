"use client";

import { useState, useMemo } from "react";
import type { Event } from "@/lib/types";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface EventCalendarProps {
  events: Event[];
  onSelectDate?: (date: string) => void;
}

const DAYS_OF_WEEK = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

const MONTH_NAMES = [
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

const typeColors: Record<Event["type"], string> = {
  competizione: "bg-brand-terra dark:bg-brand-terra-light",
  fiera: "bg-brand-gold dark:bg-brand-gold-light",
  clinic: "bg-brand-sage",
  spettacolo: "bg-brand-cuoio dark:bg-brand-cuoio-light",
};

function formatDateKey(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export default function EventCalendar({
  events,
  onSelectDate,
}: EventCalendarProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  /* Map: date string -> event types present on that day */
  const eventsByDate = useMemo(() => {
    const map = new Map<string, Set<Event["type"]>>();
    for (const event of events) {
      const dateKey = event.date.slice(0, 10); // "YYYY-MM-DD"
      if (!map.has(dateKey)) map.set(dateKey, new Set());
      map.get(dateKey)!.add(event.type);
    }
    return map;
  }, [events]);

  /* Calendar grid math */
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  // JS getDay() returns 0=Sun; we want 0=Mon
  const startDay = (firstDayOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const totalCells = Math.ceil((startDay + daysInMonth) / 7) * 7;

  const cells: {
    day: number;
    inMonth: boolean;
    dateKey: string;
    isToday: boolean;
  }[] = [];

  for (let i = 0; i < totalCells; i++) {
    if (i < startDay) {
      // Previous month trailing days
      const day = daysInPrevMonth - startDay + i + 1;
      const prevMonth = viewMonth === 0 ? 11 : viewMonth - 1;
      const prevYear = viewMonth === 0 ? viewYear - 1 : viewYear;
      cells.push({
        day,
        inMonth: false,
        dateKey: formatDateKey(prevYear, prevMonth, day),
        isToday: false,
      });
    } else if (i - startDay >= daysInMonth) {
      // Next month leading days
      const day = i - startDay - daysInMonth + 1;
      const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
      const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;
      cells.push({
        day,
        inMonth: false,
        dateKey: formatDateKey(nextYear, nextMonth, day),
        isToday: false,
      });
    } else {
      const day = i - startDay + 1;
      const dateKey = formatDateKey(viewYear, viewMonth, day);
      const isToday =
        day === today.getDate() &&
        viewMonth === today.getMonth() &&
        viewYear === today.getFullYear();
      cells.push({ day, inMonth: true, dateKey, isToday });
    }
  }

  function navigateMonth(delta: number) {
    let newMonth = viewMonth + delta;
    let newYear = viewYear;
    if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    } else if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    }
    setViewMonth(newMonth);
    setViewYear(newYear);
  }

  function handleDayClick(dateKey: string) {
    setSelectedDate(dateKey);
    onSelectDate?.(dateKey);
  }

  /* Events for the selected date */
  const selectedEvents = selectedDate
    ? events.filter((e) => e.date.slice(0, 10) === selectedDate)
    : [];

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden w-full max-w-xs">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-brand-terra dark:bg-brand-terra/90">
        <button
          onClick={() => navigateMonth(-1)}
          className="p-1 rounded-md text-brand-panna/80 hover:text-brand-panna hover:bg-white/10 transition-colors"
          aria-label="Mese precedente"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="font-serif font-semibold text-sm text-brand-panna">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          onClick={() => navigateMonth(1)}
          className="p-1 rounded-md text-brand-panna/80 hover:text-brand-panna hover:bg-white/10 transition-colors"
          aria-label="Mese successivo"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 text-center px-2 pt-2">
        {DAYS_OF_WEEK.map((d) => (
          <span
            key={d}
            className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider py-1"
          >
            {d}
          </span>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-px px-2 pb-2">
        {cells.map((cell, idx) => {
          const eventTypes = eventsByDate.get(cell.dateKey);
          const isSelected = cell.dateKey === selectedDate;

          return (
            <button
              key={idx}
              onClick={() => handleDayClick(cell.dateKey)}
              className={`relative flex flex-col items-center justify-center h-9 rounded-md text-xs font-medium transition-colors
                ${
                  !cell.inMonth
                    ? "text-muted-foreground/40"
                    : "text-card-foreground"
                }
                ${
                  cell.isToday && !isSelected
                    ? "ring-1 ring-brand-terra dark:ring-brand-terra-light font-bold"
                    : ""
                }
                ${
                  isSelected
                    ? "bg-brand-terra text-white dark:bg-brand-terra-light dark:text-brand-denim font-bold"
                    : "hover:bg-muted"
                }
              `}
              aria-label={`${cell.day} ${MONTH_NAMES[viewMonth]}`}
            >
              <span>{cell.day}</span>
              {/* Event dots */}
              {eventTypes && eventTypes.size > 0 && (
                <span className="flex gap-0.5 mt-0.5">
                  {Array.from(eventTypes)
                    .slice(0, 3)
                    .map((type) => (
                      <span
                        key={type}
                        className={`w-1 h-1 rounded-full ${
                          isSelected ? "bg-white dark:bg-brand-denim" : typeColors[type]
                        }`}
                      />
                    ))}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-3 px-4 py-2 border-t border-border">
        {(
          Object.entries(typeColors) as [Event["type"], string][]
        ).map(([type, color]) => (
          <span key={type} className="flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${color}`} />
            <span className="text-[10px] text-muted-foreground capitalize">
              {type}
            </span>
          </span>
        ))}
      </div>

      {/* Selected date events */}
      {selectedDate && selectedEvents.length > 0 && (
        <div className="border-t border-border px-4 py-3 space-y-2">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
            Eventi del {selectedDate.slice(8, 10)}/{selectedDate.slice(5, 7)}
          </p>
          {selectedEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-2 text-xs"
            >
              <span
                className={`mt-1 w-2 h-2 rounded-full shrink-0 ${typeColors[event.type]}`}
              />
              <div className="min-w-0">
                <p className="font-semibold text-card-foreground truncate">
                  {event.title}
                </p>
                <p className="text-muted-foreground truncate">
                  {event.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedDate && selectedEvents.length === 0 && (
        <div className="border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground italic">
            Nessun evento in questa data.
          </p>
        </div>
      )}
    </div>
  );
}
