"use client";

import { useState } from "react";
import { Calculator, TrendingUp, RotateCcw } from "lucide-react";

interface ValueCalculatorProps {
  onCalculate?: (value: { min: number; max: number }) => void;
}

interface FormData {
  discipline: string;
  age: string;
  sex: string;
  training: string;
  results: string;
  pedigree: string;
}

const initialForm: FormData = {
  discipline: "",
  age: "",
  sex: "",
  training: "",
  results: "",
  pedigree: "",
};

const disciplines = [
  "Reining",
  "Cutting",
  "Barrel Racing",
  "Trail",
  "Working Cow Horse",
  "Ranch Sorting",
  "Halter",
  "Pleasure",
];

const trainingLevels = [
  { value: "none", label: "Non addestrato" },
  { value: "started", label: "Doma iniziata" },
  { value: "basic", label: "Base" },
  { value: "intermediate", label: "Intermedio" },
  { value: "advanced", label: "Avanzato / Agonista" },
];

const resultLevels = [
  { value: "none", label: "Nessun risultato" },
  { value: "local", label: "Piazzamenti locali" },
  { value: "regional", label: "Piazzamenti regionali" },
  { value: "national", label: "Piazzamenti nazionali" },
  { value: "international", label: "Risultati internazionali" },
];

const pedigreeLevels = [
  { value: "unknown", label: "Sconosciuto" },
  { value: "standard", label: "Linea standard" },
  { value: "notable", label: "Linea notabile" },
  { value: "elite", label: "Sangue top / Figli di campioni" },
];

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Simplified heuristic valuation. Produces a [min, max] range in EUR.
 * This is an illustrative placeholder algorithm.
 */
function computeValue(form: FormData): { min: number; max: number } {
  let base = 3000;

  // Discipline popularity factor
  const discFactor: Record<string, number> = {
    Reining: 1.4,
    Cutting: 1.3,
    "Working Cow Horse": 1.25,
    "Barrel Racing": 1.2,
    Trail: 1.0,
    "Ranch Sorting": 1.0,
    Halter: 1.1,
    Pleasure: 1.05,
  };
  base *= discFactor[form.discipline] ?? 1.0;

  // Age factor — prime years 5-12 command premium
  const age = parseInt(form.age) || 5;
  if (age >= 5 && age <= 12) base *= 1.3;
  else if (age >= 3 && age <= 4) base *= 1.1;
  else if (age > 12 && age <= 18) base *= 0.9;
  else if (age > 18) base *= 0.6;
  else base *= 0.8; // very young

  // Sex factor
  if (form.sex === "stallone") base *= 1.35;
  else if (form.sex === "giumenta") base *= 1.15;

  // Training
  const trainMult: Record<string, number> = {
    none: 0.5,
    started: 0.7,
    basic: 1.0,
    intermediate: 1.4,
    advanced: 2.0,
  };
  base *= trainMult[form.training] ?? 1.0;

  // Results
  const resultMult: Record<string, number> = {
    none: 1.0,
    local: 1.2,
    regional: 1.5,
    national: 2.2,
    international: 3.5,
  };
  base *= resultMult[form.results] ?? 1.0;

  // Pedigree
  const pedMult: Record<string, number> = {
    unknown: 0.8,
    standard: 1.0,
    notable: 1.4,
    elite: 2.0,
  };
  base *= pedMult[form.pedigree] ?? 1.0;

  const min = Math.round(base * 0.85 / 500) * 500;
  const max = Math.round(base * 1.15 / 500) * 500;

  return { min: Math.max(min, 500), max: Math.max(max, 1000) };
}

export default function ValueCalculator({
  onCalculate,
}: ValueCalculatorProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [result, setResult] = useState<{ min: number; max: number } | null>(
    null
  );

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setResult(null);
  }

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    const value = computeValue(form);
    setResult(value);
    onCalculate?.(value);
  }

  function handleReset() {
    setForm(initialForm);
    setResult(null);
  }

  const selectClass =
    "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-brand-terra focus:outline-none focus:ring-1 focus:ring-brand-terra dark:focus:border-brand-terra-light dark:focus:ring-brand-terra-light transition-colors";

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden w-full max-w-sm">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-brand-terra dark:bg-brand-terra/90">
        <Calculator className="w-4 h-4 text-brand-panna" />
        <span className="font-serif font-semibold text-sm text-brand-panna">
          Calcola Valore
        </span>
      </div>

      <form onSubmit={handleCalculate} className="p-4 space-y-3">
        {/* Discipline */}
        <div>
          <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            Disciplina
          </label>
          <select
            value={form.discipline}
            onChange={(e) => update("discipline", e.target.value)}
            className={selectClass}
            required
          >
            <option value="">Seleziona...</option>
            {disciplines.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Age & Sex row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              Et&agrave; (anni)
            </label>
            <input
              type="number"
              min={0}
              max={35}
              value={form.age}
              onChange={(e) => update("age", e.target.value)}
              placeholder="es. 7"
              className={selectClass}
              required
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              Sesso
            </label>
            <select
              value={form.sex}
              onChange={(e) => update("sex", e.target.value)}
              className={selectClass}
              required
            >
              <option value="">Seleziona...</option>
              <option value="stallone">Stallone</option>
              <option value="castrone">Castrone</option>
              <option value="giumenta">Giumenta</option>
            </select>
          </div>
        </div>

        {/* Training */}
        <div>
          <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            Addestramento
          </label>
          <select
            value={form.training}
            onChange={(e) => update("training", e.target.value)}
            className={selectClass}
            required
          >
            <option value="">Seleziona...</option>
            {trainingLevels.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {/* Results */}
        <div>
          <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            Risultati agonistici
          </label>
          <select
            value={form.results}
            onChange={(e) => update("results", e.target.value)}
            className={selectClass}
            required
          >
            <option value="">Seleziona...</option>
            {resultLevels.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        {/* Pedigree */}
        <div>
          <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            Pedigree
          </label>
          <select
            value={form.pedigree}
            onChange={(e) => update("pedigree", e.target.value)}
            className={selectClass}
            required
          >
            <option value="">Seleziona...</option>
            {pedigreeLevels.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-terra px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-terra-dark dark:bg-brand-terra-light dark:text-brand-denim dark:hover:bg-brand-gold-light"
          >
            <TrendingUp className="w-4 h-4" />
            Calcola
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-border px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
            aria-label="Resetta"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      {/* Result */}
      {result && (
        <div className="mx-4 mb-4 bg-brand-gold/10 dark:bg-brand-gold/5 border border-brand-gold/30 rounded-lg px-4 py-3 text-center animate-fade-in">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            Valore stimato
          </p>
          <p className="text-xl font-bold font-serif text-brand-terra dark:text-brand-terra-light">
            {formatCurrency(result.min)} &ndash; {formatCurrency(result.max)}
          </p>
          <p className="text-[10px] text-muted-foreground mt-1 italic">
            Stima indicativa basata sui parametri inseriti.
          </p>
        </div>
      )}
    </div>
  );
}
