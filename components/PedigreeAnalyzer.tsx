"use client";

import { useState, useEffect, useRef } from "react";
import { Activity, Loader2, AlertCircle, Sparkles } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

interface DisciplineScore {
  discipline: string;
  score: number;
  reasoning: string;
}

interface AnalysisResult {
  algorithmicAnalysis: {
    scores: DisciplineScore[];
    bloodlines: string[];
  };
  aiAnalysis: string;
  summary: string;
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function scoreColor(score: number): string {
  if (score >= 75) return "bg-brand-terra dark:bg-brand-terra-light";
  if (score >= 50) return "bg-brand-gold dark:bg-brand-gold-light";
  return "bg-muted-foreground/30";
}

function scoreTextColor(score: number): string {
  if (score >= 75) return "text-brand-terra dark:text-brand-terra-light";
  if (score >= 50) return "text-brand-gold dark:text-brand-gold";
  return "text-muted-foreground";
}

/* ------------------------------------------------------------------ */
/* Typewriter hook                                                     */
/* ------------------------------------------------------------------ */

function useTypewriter(text: string, speed: number = 12) {
  const [displayed, setDisplayed] = useState("");
  const [isDone, setIsDone] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!text) return;
    setDisplayed("");
    setIsDone(false);
    indexRef.current = 0;

    const interval = setInterval(() => {
      indexRef.current += 1;
      if (indexRef.current >= text.length) {
        setDisplayed(text);
        setIsDone(true);
        clearInterval(interval);
      } else {
        setDisplayed(text.slice(0, indexRef.current));
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayed, isDone };
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function PedigreeAnalyzer() {
  const [sireName, setSireName] = useState("");
  const [damName, setDamName] = useState("");
  const [horseName, setHorseName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-terra focus:outline-none focus:ring-1 focus:ring-brand-terra dark:focus:border-brand-terra-light dark:focus:ring-brand-terra-light transition-colors";

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    if (!sireName.trim() || !damName.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/ai/analyze-pedigree", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sireName: sireName.trim(),
          damName: damName.trim(),
          horseName: horseName.trim() || undefined,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.error || `Errore dal server (${response.status})`
        );
      }

      const data: AnalysisResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Errore durante l'analisi"
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden w-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-gold/10 dark:bg-brand-gold/5">
          <Activity className="w-5 h-5 text-brand-gold" />
        </div>
        <div>
          <h2 className="font-serif text-lg font-bold text-foreground">
            Analisi Pedigree AI
          </h2>
          <p className="text-xs text-muted-foreground">
            Analisi delle attitudini basata sulle linee di sangue
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleAnalyze} className="p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Nome Padre (Sire) *
            </label>
            <input
              type="text"
              value={sireName}
              onChange={(e) => setSireName(e.target.value)}
              placeholder="es. Shining Spark"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Nome Madre (Dam) *
            </label>
            <input
              type="text"
              value={damName}
              onChange={(e) => setDamName(e.target.value)}
              placeholder="es. Smart Little Lena"
              className={inputClass}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Nome Cavallo (facoltativo)
          </label>
          <input
            type="text"
            value={horseName}
            onChange={(e) => setHorseName(e.target.value)}
            placeholder="es. Lenas Shining Star"
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !sireName.trim() || !damName.trim()}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-gold px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-gold/90 disabled:opacity-50 disabled:cursor-not-allowed dark:text-brand-denim dark:hover:bg-brand-gold-light"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analisi in corso...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Analizza con AI
            </>
          )}
        </button>
      </form>

      {/* Error State */}
      {error && (
        <div className="mx-5 mb-5 flex items-start gap-3 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/20 px-4 py-3">
          <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800 dark:text-red-300">
              Errore nell&apos;analisi
            </p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Results */}
      {result && <AnalysisResults result={result} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Results Sub-component                                               */
/* ------------------------------------------------------------------ */

function AnalysisResults({ result }: { result: AnalysisResult }) {
  const { displayed: aiText, isDone: aiDone } = useTypewriter(
    result.aiAnalysis,
    8
  );

  return (
    <div className="border-t border-border">
      {/* Algorithmic Analysis */}
      <div className="p-5 space-y-4">
        <h3 className="font-serif text-base font-bold text-foreground flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-terra dark:bg-brand-terra-light" />
          Analisi Algoritmica
        </h3>

        <div className="space-y-3">
          {result.algorithmicAnalysis.scores.map((item) => (
            <div key={item.discipline} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {item.discipline}
                </span>
                <span
                  className={`text-sm font-bold tabular-nums ${scoreTextColor(
                    item.score
                  )}`}
                >
                  {item.score}/100
                </span>
              </div>

              {/* Bar */}
              <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${scoreColor(
                    item.score
                  )}`}
                  style={{ width: `${item.score}%` }}
                />
              </div>

              {item.reasoning && (
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.reasoning}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI Analysis */}
      <div className="border-t border-border p-5 space-y-3">
        <h3 className="font-serif text-base font-bold text-foreground flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
          Analisi AI
        </h3>

        <div className="prose prose-sm max-w-none text-foreground/90 leading-relaxed">
          {aiText.split("\n\n").map((paragraph, idx) => (
            <p key={idx} className="mb-2 text-sm">
              {formatBoldText(paragraph)}
            </p>
          ))}
          {!aiDone && (
            <span className="inline-block w-0.5 h-4 bg-brand-terra dark:bg-brand-terra-light animate-pulse ml-0.5 align-text-bottom" />
          )}
        </div>
      </div>

      {/* Bloodlines */}
      {result.algorithmicAnalysis.bloodlines.length > 0 && (
        <div className="border-t border-border p-5 space-y-3">
          <h3 className="font-serif text-base font-bold text-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-sage" />
            Linee di Sangue Notevoli
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.algorithmicAnalysis.bloodlines.map((bloodline) => (
              <span
                key={bloodline}
                className="inline-flex items-center rounded-full bg-brand-terra/10 dark:bg-brand-terra-light/10 px-3 py-1 text-xs font-medium text-brand-terra dark:text-brand-terra-light border border-brand-terra/20 dark:border-brand-terra-light/20"
              >
                {bloodline}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Summary Card */}
      {result.summary && (
        <div className="border-t border-border p-5">
          <div className="rounded-xl bg-brand-gold/10 dark:bg-brand-gold/5 border border-brand-gold/25 px-4 py-3">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Riepilogo
            </p>
            <p className="text-sm text-foreground leading-relaxed">
              {result.summary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Parse **bold** markers in text and return React nodes */
function formatBoldText(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
