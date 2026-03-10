"use client";

import { useState } from "react";
import {
  FileText,
  Loader2,
  Copy,
  Check,
  Sparkles,
  AlertCircle,
  ChevronDown,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type ContentType =
  | "horse-profile"
  | "brand-review"
  | "event-article"
  | "discipline-description"
  | "ranch-description";

interface ContentOption {
  value: ContentType;
  label: string;
}

interface FieldConfig {
  name: string;
  label: string;
  placeholder: string;
  type?: "text" | "textarea" | "select";
  options?: { value: string; label: string }[];
  required?: boolean;
}

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const contentTypes: ContentOption[] = [
  { value: "horse-profile", label: "Profilo Cavallo" },
  { value: "brand-review", label: "Recensione Brand" },
  { value: "event-article", label: "Articolo Evento" },
  { value: "discipline-description", label: "Descrizione Disciplina" },
  { value: "ranch-description", label: "Descrizione Ranch" },
];

const fieldsMap: Record<ContentType, FieldConfig[]> = {
  "horse-profile": [
    {
      name: "name",
      label: "Nome Cavallo",
      placeholder: "es. Shining Spark",
      required: true,
    },
    {
      name: "sire",
      label: "Padre (Sire)",
      placeholder: "es. Colonels Smoking Gun",
    },
    {
      name: "dam",
      label: "Madre (Dam)",
      placeholder: "es. Smart Little Lena",
    },
    {
      name: "disciplines",
      label: "Discipline",
      placeholder: "es. Reining, Cutting",
    },
    {
      name: "results",
      label: "Risultati principali",
      placeholder: "es. NRHA Futurity Champion, AQHA World Champion",
      type: "textarea",
    },
  ],
  "brand-review": [
    {
      name: "name",
      label: "Nome Brand",
      placeholder: "es. Circle Y Saddles",
      required: true,
    },
    {
      name: "category",
      label: "Categoria",
      placeholder: "es. Selle, Abbigliamento, Accessori",
    },
    {
      name: "priceRange",
      label: "Fascia di prezzo",
      placeholder: "es. Media-alta",
      type: "select",
      options: [
        { value: "economica", label: "Economica" },
        { value: "media", label: "Media" },
        { value: "media-alta", label: "Media-alta" },
        { value: "premium", label: "Premium / Lusso" },
      ],
    },
  ],
  "event-article": [
    {
      name: "title",
      label: "Titolo Evento",
      placeholder: "es. IRHA Futurity 2025",
      required: true,
    },
    {
      name: "date",
      label: "Data",
      placeholder: "es. 15-18 Maggio 2025",
    },
    {
      name: "location",
      label: "Luogo",
      placeholder: "es. Cremona, Lombardia",
    },
    {
      name: "eventType",
      label: "Tipo Evento",
      placeholder: "es. Futurity, Show, Clinic",
      type: "select",
      options: [
        { value: "futurity", label: "Futurity" },
        { value: "show", label: "Show / Gara" },
        { value: "clinic", label: "Clinic / Stage" },
        { value: "fiera", label: "Fiera / Esposizione" },
        { value: "altro", label: "Altro" },
      ],
    },
  ],
  "discipline-description": [
    {
      name: "name",
      label: "Nome Disciplina",
      placeholder: "es. Reining",
      required: true,
    },
    {
      name: "slug",
      label: "Slug URL",
      placeholder: "es. reining",
    },
  ],
  "ranch-description": [
    {
      name: "name",
      label: "Nome Ranch",
      placeholder: "es. Tenuta del Sole",
      required: true,
    },
    {
      name: "region",
      label: "Regione",
      placeholder: "es. Toscana",
    },
    {
      name: "disciplines",
      label: "Discipline praticate",
      placeholder: "es. Reining, Trail, Pleasure",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function ContentGenerator() {
  const [contentType, setContentType] = useState<ContentType | "">("");
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fields = contentType ? fieldsMap[contentType] : [];

  function handleTypeChange(value: string) {
    setContentType(value as ContentType);
    setFormValues({});
    setGeneratedContent(null);
    setError(null);
  }

  function updateField(name: string, value: string) {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!contentType) return;

    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const response = await fetch("/api/ai/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: contentType,
          context: formValues,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.error || `Errore dal server (${response.status})`
        );
      }

      const data = await response.json();
      setGeneratedContent(data.content || data.text || "");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Errore nella generazione"
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopy() {
    if (!generatedContent) return;
    try {
      await navigator.clipboard.writeText(generatedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = generatedContent;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-terra focus:outline-none focus:ring-1 focus:ring-brand-terra dark:focus:border-brand-terra-light dark:focus:ring-brand-terra-light transition-colors";

  const hasRequiredFields = fields
    .filter((f) => f.required)
    .every((f) => formValues[f.name]?.trim());

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden w-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-terra/10 dark:bg-brand-terra-light/10">
          <FileText className="w-5 h-5 text-brand-terra dark:text-brand-terra-light" />
        </div>
        <div>
          <h2 className="font-serif text-lg font-bold text-foreground">
            Genera Contenuto con AI
          </h2>
          <p className="text-xs text-muted-foreground">
            Crea contenuti ottimizzati per il sito
          </p>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="p-5 space-y-4">
        {/* Content Type Selector */}
        <div>
          <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Tipo di Contenuto
          </label>
          <div className="relative">
            <select
              value={contentType}
              onChange={(e) => handleTypeChange(e.target.value)}
              className={`${inputClass} appearance-none pr-10`}
              required
            >
              <option value="">Seleziona tipo...</option>
              {contentTypes.map((ct) => (
                <option key={ct.value} value={ct.value}>
                  {ct.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Dynamic Fields */}
        {fields.length > 0 && (
          <div className="space-y-4 pt-1">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  {field.label}
                  {field.required && " *"}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    value={formValues[field.name] || ""}
                    onChange={(e) => updateField(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    rows={3}
                    className={`${inputClass} resize-none`}
                    required={field.required}
                  />
                ) : field.type === "select" && field.options ? (
                  <div className="relative">
                    <select
                      value={formValues[field.name] || ""}
                      onChange={(e) => updateField(field.name, e.target.value)}
                      className={`${inputClass} appearance-none pr-10`}
                      required={field.required}
                    >
                      <option value="">Seleziona...</option>
                      {field.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                ) : (
                  <input
                    type="text"
                    value={formValues[field.name] || ""}
                    onChange={(e) => updateField(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className={inputClass}
                    required={field.required}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Generate Button */}
        {contentType && (
          <button
            type="submit"
            disabled={isLoading || !hasRequiredFields}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-terra px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-terra-dark disabled:opacity-50 disabled:cursor-not-allowed dark:bg-brand-terra-light dark:text-brand-denim dark:hover:bg-brand-gold-light"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generazione in corso...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Genera
              </>
            )}
          </button>
        )}
      </form>

      {/* Error State */}
      {error && (
        <div className="mx-5 mb-5 flex items-start gap-3 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/20 px-4 py-3">
          <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800 dark:text-red-300">
              Errore nella generazione
            </p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Generated Content */}
      {generatedContent && (
        <div className="border-t border-border p-5 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-foreground flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-sage" />
              Contenuto Generato
            </h3>
            <button
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                copied
                  ? "bg-brand-sage/15 text-brand-sage border border-brand-sage/30"
                  : "bg-muted text-muted-foreground border border-border hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copiato!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copia
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl bg-muted/50 border border-border p-4">
            <div className="prose prose-sm max-w-none text-foreground/90 leading-relaxed space-y-2">
              {generatedContent.split("\n\n").map((paragraph, idx) => {
                // Handle headings (lines starting with #)
                if (paragraph.startsWith("### ")) {
                  return (
                    <h4
                      key={idx}
                      className="font-serif text-sm font-bold text-foreground mt-3 mb-1"
                    >
                      {paragraph.slice(4)}
                    </h4>
                  );
                }
                if (paragraph.startsWith("## ")) {
                  return (
                    <h3
                      key={idx}
                      className="font-serif text-base font-bold text-foreground mt-3 mb-1"
                    >
                      {paragraph.slice(3)}
                    </h3>
                  );
                }
                if (paragraph.startsWith("# ")) {
                  return (
                    <h2
                      key={idx}
                      className="font-serif text-lg font-bold text-foreground mt-3 mb-1"
                    >
                      {paragraph.slice(2)}
                    </h2>
                  );
                }
                return (
                  <p key={idx} className="text-sm leading-relaxed">
                    {formatBoldText(paragraph)}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Toast notification for copy (visually subtle) */}
      {copied && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] animate-fade-in">
          <div className="flex items-center gap-2 rounded-full bg-brand-denim px-4 py-2 shadow-lg">
            <Check className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">
              Contenuto copiato negli appunti
            </span>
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
