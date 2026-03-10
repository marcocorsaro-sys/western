"use client";

import { useState, useMemo } from "react";
import {
  Calculator,
  TrendingUp,
  Info,
  CheckCircle,
  Euro,
  ChevronDown,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types & Constants                                                  */
/* ------------------------------------------------------------------ */
type Sesso = "stallone" | "castrone" | "giumenta";
type Training = "grezzo" | "broke" | "show";
type Risultati = "nessuno" | "locale" | "regionale" | "nazionale" | "internazionale";
type Condizione = "eccellente" | "buono" | "discreto" | "da-valutare";

const disciplineOptions = [
  "Reining",
  "Cutting",
  "Barrel Racing",
  "Trail",
  "Working Cow Horse",
  "Ranch Sorting",
  "Halter",
  "Western Pleasure",
  "Ranch Riding",
  "Altro",
];

const regioniItaliane = [
  "Lombardia",
  "Toscana",
  "Veneto",
  "Emilia-Romagna",
  "Piemonte",
  "Lazio",
  "Umbria",
  "Campania",
  "Puglia",
  "Sicilia",
  "Sardegna",
  "Friuli Venezia Giulia",
  "Trentino-Alto Adige",
  "Liguria",
  "Marche",
  "Abruzzo",
  "Calabria",
  "Molise",
  "Basilicata",
  "Valle d'Aosta",
];

/* ------------------------------------------------------------------ */
/*  Value factors (used in breakdown)                                  */
/* ------------------------------------------------------------------ */
interface ValueFactor {
  label: string;
  amount: number;
  description: string;
  positive: boolean;
}

/* ------------------------------------------------------------------ */
/*  Calculation algorithm                                              */
/* ------------------------------------------------------------------ */
function calculateHorseValue(params: {
  eta: number;
  sesso: Sesso;
  disciplina: string;
  training: Training;
  risultati: Risultati;
  pedigreePremiumSire: boolean;
  pedigreeDamRecord: boolean;
  aqha: boolean;
  condizione: Condizione;
  regione: string;
}) {
  const factors: ValueFactor[] = [];

  // 1. Base value by age — peak at 6-10 years
  let baseValue: number;
  if (params.eta <= 1) {
    baseValue = 3000;
  } else if (params.eta <= 3) {
    baseValue = 5000;
  } else if (params.eta <= 5) {
    baseValue = 7000;
  } else if (params.eta <= 10) {
    baseValue = 8000;
  } else if (params.eta <= 15) {
    baseValue = 6000;
  } else {
    baseValue = 4000;
  }
  factors.push({
    label: "Valore base (eta)",
    amount: baseValue,
    description:
      params.eta >= 6 && params.eta <= 10
        ? "Eta ideale (6-10 anni): massimo valore di mercato"
        : params.eta < 6
        ? "Cavallo giovane: potenziale alto ma training ancora da completare"
        : "Cavallo maturo: esperienza ma eta avanzata riduce il valore",
    positive: params.eta >= 4 && params.eta <= 12,
  });

  // 2. Sex multiplier
  const sexMultiplier =
    params.sesso === "stallone"
      ? 1.3
      : params.sesso === "giumenta"
      ? 1.1
      : 1.0;
  const sexBonus = baseValue * (sexMultiplier - 1);
  if (sexBonus !== 0) {
    factors.push({
      label: `Sesso (${params.sesso})`,
      amount: Math.round(sexBonus),
      description:
        params.sesso === "stallone"
          ? "Stallone: valore maggiore per potenziale riproduttivo"
          : "Giumenta: leggero premium per potenziale riproduttivo",
      positive: true,
    });
  }

  // 3. Training level multiplier
  const trainingMultiplier =
    params.training === "grezzo"
      ? 0.5
      : params.training === "broke"
      ? 1.0
      : 2.0;
  const trainingEffect = baseValue * sexMultiplier * (trainingMultiplier - 1);
  factors.push({
    label: `Livello training (${
      params.training === "grezzo"
        ? "Grezzo"
        : params.training === "broke"
        ? "Broke"
        : "Show Horse"
    })`,
    amount: Math.round(trainingEffect),
    description:
      params.training === "show"
        ? "Show Horse: addestramento completo, raddoppia il valore"
        : params.training === "broke"
        ? "Broke: addestramento di base completato"
        : "Grezzo: tutto da addestrare, dimezza il valore base",
    positive: params.training !== "grezzo",
  });

  let runningTotal = baseValue * sexMultiplier * trainingMultiplier;

  // 4. Results multiplier
  const resultsMultiplier =
    params.risultati === "nessuno"
      ? 1.0
      : params.risultati === "locale"
      ? 1.2
      : params.risultati === "regionale"
      ? 1.5
      : params.risultati === "nazionale"
      ? 2.5
      : 4.0;
  const resultsBonus = runningTotal * (resultsMultiplier - 1);
  if (resultsBonus > 0) {
    factors.push({
      label: `Risultati in gara (${
        params.risultati === "nessuno"
          ? "Nessuno"
          : params.risultati === "locale"
          ? "Locale"
          : params.risultati === "regionale"
          ? "Regionale"
          : params.risultati === "nazionale"
          ? "Nazionale"
          : "Internazionale"
      })`,
      amount: Math.round(resultsBonus),
      description:
        params.risultati === "internazionale"
          ? "Risultati internazionali: quadruplica il valore"
          : params.risultati === "nazionale"
          ? "Risultati nazionali: aumento significativo del valore"
          : `Risultati ${params.risultati}: incremento proporzionale`,
      positive: true,
    });
  }
  runningTotal *= resultsMultiplier;

  // 5. Pedigree bonuses
  if (params.pedigreePremiumSire) {
    const sireBonus = runningTotal * 0.3;
    factors.push({
      label: "Pedigree — Padre premium",
      amount: Math.round(sireBonus),
      description:
        "Padre NRHA Million Dollar Sire o AQHA Hall of Fame: +30%",
      positive: true,
    });
    runningTotal *= 1.3;
  }
  if (params.pedigreeDamRecord) {
    const damBonus = runningTotal * 0.15;
    factors.push({
      label: "Pedigree — Madre con record",
      amount: Math.round(damBonus),
      description: "Madre con record comprovato in gara: +15%",
      positive: true,
    });
    runningTotal *= 1.15;
  }

  // 6. AQHA registration
  if (params.aqha) {
    const aqhaBonus = runningTotal * 0.2;
    factors.push({
      label: "Registrazione AQHA",
      amount: Math.round(aqhaBonus),
      description: "Registrazione AQHA attiva: +20% sul valore",
      positive: true,
    });
    runningTotal *= 1.2;
  }

  // 7. Physical condition
  const conditionMultiplier =
    params.condizione === "eccellente"
      ? 1.0
      : params.condizione === "buono"
      ? 0.9
      : params.condizione === "discreto"
      ? 0.7
      : 0.5;
  if (conditionMultiplier < 1) {
    const condPenalty = runningTotal * (1 - conditionMultiplier);
    factors.push({
      label: `Stato fisico (${
        params.condizione === "buono"
          ? "Buono"
          : params.condizione === "discreto"
          ? "Discreto"
          : "Da valutare"
      })`,
      amount: -Math.round(condPenalty),
      description:
        params.condizione === "da-valutare"
          ? "Stato fisico da valutare: riduzione significativa"
          : `Stato fisico ${params.condizione}: riduzione proporzionale`,
      positive: false,
    });
  } else {
    factors.push({
      label: "Stato fisico (Eccellente)",
      amount: 0,
      description: "Stato fisico eccellente: nessuna penalizzazione",
      positive: true,
    });
  }
  runningTotal *= conditionMultiplier;

  // 8. Region adjustment (slight variation)
  const premiumRegions = ["Lombardia", "Toscana", "Veneto", "Emilia-Romagna"];
  const regionMultiplier = premiumRegions.includes(params.regione)
    ? 1.05
    : 0.95;
  const regionEffect = runningTotal * (regionMultiplier - 1);
  factors.push({
    label: `Regione (${params.regione})`,
    amount: Math.round(regionEffect),
    description: premiumRegions.includes(params.regione)
      ? "Regione con mercato western forte: leggero premium"
      : "Regione con domanda inferiore: leggera riduzione",
    positive: premiumRegions.includes(params.regione),
  });
  runningTotal *= regionMultiplier;

  // Output range: +-20%
  const minValue = Math.round(runningTotal * 0.8);
  const maxValue = Math.round(runningTotal * 1.2);

  return { minValue, maxValue, factors };
}

/* ------------------------------------------------------------------ */
/*  Tips for increasing value                                          */
/* ------------------------------------------------------------------ */
const valueTips = [
  "Investi in un programma di addestramento professionale: e il fattore che piu influenza il valore.",
  "Partecipa a competizioni locali e regionali per costruire un record in gara.",
  "Mantieni aggiornate tutte le registrazioni (AQHA, microchip, passaporto).",
  "Cura la salute: visite veterinarie regolari, ferrature, vaccinazioni e dentista.",
  "Documenta le performance con video di qualita per la vendita.",
  "Un buon pedigree si valorizza con risultati in gara: investi nel training.",
];

/* ------------------------------------------------------------------ */
/*  Format currency                                                    */
/* ------------------------------------------------------------------ */
function formatEuro(value: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function CalcolatoreValorePage() {
  // Form state
  const [eta, setEta] = useState(6);
  const [sesso, setSesso] = useState<Sesso>("castrone");
  const [disciplina, setDisciplina] = useState("Reining");
  const [training, setTraining] = useState<Training>("broke");
  const [risultati, setRisultati] = useState<Risultati>("nessuno");
  const [pedigreePremiumSire, setPedigreePremiumSire] = useState(false);
  const [pedigreeDamRecord, setPedigreeDamRecord] = useState(false);
  const [aqha, setAqha] = useState(true);
  const [condizione, setCondizione] = useState<Condizione>("buono");
  const [regione, setRegione] = useState("Lombardia");

  const [showResults, setShowResults] = useState(false);

  // Compute result
  const result = useMemo(
    () =>
      calculateHorseValue({
        eta,
        sesso,
        disciplina,
        training,
        risultati,
        pedigreePremiumSire,
        pedigreeDamRecord,
        aqha,
        condizione,
        regione,
      }),
    [
      eta,
      sesso,
      disciplina,
      training,
      risultati,
      pedigreePremiumSire,
      pedigreeDamRecord,
      aqha,
      condizione,
      regione,
    ]
  );

  // Max factor for chart scaling
  const maxFactorAbs = useMemo(
    () =>
      Math.max(
        ...result.factors
          .filter((f) => f.amount !== 0)
          .map((f) => Math.abs(f.amount)),
        1
      ),
    [result.factors]
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================================ */}
      {/*  Page header                                                  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-terra via-brand-denim to-brand-terra-dark" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(218,165,32,0.4),transparent_50%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-panna/15 text-brand-panna px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Calculator className="w-4 h-4" />
            Strumento gratuito
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-panna mb-4 animate-fade-in">
            Calcolatore Valore Cavallo
          </h1>
          <p className="text-brand-panna/80 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Stima il valore di mercato del tuo Quarter Horse western in base a
            eta, addestramento, pedigree e risultati in gara.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============================================================ */}
      {/*  Calculator form                                              */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Calculator className="w-6 h-6 text-brand-terra" />
                Inserisci i dati del cavallo
              </h2>

              <div className="space-y-8">
                {/* ---- Eta ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Eta:{" "}
                    <span className="text-brand-terra">
                      {eta} {eta === 1 ? "anno" : "anni"}
                    </span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={20}
                    value={eta}
                    onChange={(e) => setEta(Number(e.target.value))}
                    className="w-full h-2 bg-border rounded-full appearance-none cursor-pointer accent-brand-terra"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>0 anni</span>
                    <span>5</span>
                    <span>10</span>
                    <span>15</span>
                    <span>20 anni</span>
                  </div>
                </div>

                {/* ---- Sesso ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Sesso
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {(
                      [
                        { value: "stallone", label: "Stallone", emoji: "♂" },
                        { value: "castrone", label: "Castrone", emoji: "⚊" },
                        { value: "giumenta", label: "Giumenta", emoji: "♀" },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSesso(option.value)}
                        className={`flex-1 min-w-[100px] px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                          sesso === option.value
                            ? "bg-brand-terra text-brand-panna border-brand-terra shadow-md"
                            : "bg-background border-border text-foreground hover:border-brand-terra/50"
                        }`}
                      >
                        <span className="mr-1.5">{option.emoji}</span>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ---- Disciplina ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Disciplina principale
                  </label>
                  <div className="relative">
                    <select
                      value={disciplina}
                      onChange={(e) => setDisciplina(e.target.value)}
                      className="w-full px-4 py-3 pr-10 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/50 appearance-none text-sm"
                    >
                      {disciplineOptions.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* ---- Training level ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Livello di training
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {(
                      [
                        {
                          value: "grezzo",
                          label: "Grezzo",
                          desc: "Non domato / inizio doma",
                        },
                        {
                          value: "broke",
                          label: "Broke",
                          desc: "Addestramento base",
                        },
                        {
                          value: "show",
                          label: "Show Horse",
                          desc: "Training completo",
                        },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setTraining(option.value)}
                        className={`flex-1 min-w-[120px] px-4 py-3 rounded-lg border text-left transition-all duration-200 ${
                          training === option.value
                            ? "bg-brand-terra text-brand-panna border-brand-terra shadow-md"
                            : "bg-background border-border text-foreground hover:border-brand-terra/50"
                        }`}
                      >
                        <span className="block text-sm font-medium">
                          {option.label}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 ${
                            training === option.value
                              ? "text-brand-panna/70"
                              : "text-muted-foreground"
                          }`}
                        >
                          {option.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* ---- Risultati in gara ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Risultati in gara
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { value: "nessuno", label: "Nessuno" },
                        { value: "locale", label: "Locale" },
                        { value: "regionale", label: "Regionale" },
                        { value: "nazionale", label: "Nazionale" },
                        { value: "internazionale", label: "Internazionale" },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setRisultati(option.value)}
                        className={`px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-200 ${
                          risultati === option.value
                            ? "bg-brand-terra text-brand-panna border-brand-terra shadow-md"
                            : "bg-background border-border text-foreground hover:border-brand-terra/50"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ---- Pedigree ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Qualita del pedigree
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative mt-0.5">
                        <input
                          type="checkbox"
                          checked={pedigreePremiumSire}
                          onChange={(e) =>
                            setPedigreePremiumSire(e.target.checked)
                          }
                          className="sr-only peer"
                        />
                        <div className="w-5 h-5 rounded border-2 border-border bg-background peer-checked:bg-brand-terra peer-checked:border-brand-terra transition-all flex items-center justify-center">
                          {pedigreePremiumSire && (
                            <CheckCircle className="w-3.5 h-3.5 text-brand-panna" />
                          )}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-foreground group-hover:text-brand-terra transition-colors">
                          Padre premium (NRHA Million $ Sire / AQHA Hall of
                          Fame)
                        </span>
                        <span className="block text-xs text-muted-foreground mt-0.5">
                          +30% sul valore stimato
                        </span>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative mt-0.5">
                        <input
                          type="checkbox"
                          checked={pedigreeDamRecord}
                          onChange={(e) =>
                            setPedigreeDamRecord(e.target.checked)
                          }
                          className="sr-only peer"
                        />
                        <div className="w-5 h-5 rounded border-2 border-border bg-background peer-checked:bg-brand-terra peer-checked:border-brand-terra transition-all flex items-center justify-center">
                          {pedigreeDamRecord && (
                            <CheckCircle className="w-3.5 h-3.5 text-brand-panna" />
                          )}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-foreground group-hover:text-brand-terra transition-colors">
                          Madre con record in gara
                        </span>
                        <span className="block text-xs text-muted-foreground mt-0.5">
                          +15% sul valore stimato
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* ---- Registrazione AQHA ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Registrazione AQHA
                  </label>
                  <button
                    type="button"
                    onClick={() => setAqha(!aqha)}
                    className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ${
                      aqha ? "bg-brand-terra" : "bg-border"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ${
                        aqha ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                  <span className="ml-3 text-sm text-foreground">
                    {aqha ? "Si — registrato AQHA" : "No — non registrato"}
                  </span>
                </div>

                {/* ---- Stato fisico ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Stato fisico
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {(
                      [
                        { value: "eccellente", label: "Eccellente", emoji: "💪" },
                        { value: "buono", label: "Buono", emoji: "👍" },
                        { value: "discreto", label: "Discreto", emoji: "👌" },
                        {
                          value: "da-valutare",
                          label: "Da valutare",
                          emoji: "🔍",
                        },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setCondizione(option.value)}
                        className={`px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-200 ${
                          condizione === option.value
                            ? "bg-brand-terra text-brand-panna border-brand-terra shadow-md"
                            : "bg-background border-border text-foreground hover:border-brand-terra/50"
                        }`}
                      >
                        <span className="mr-1">{option.emoji}</span>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ---- Regione ---- */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Regione
                  </label>
                  <div className="relative">
                    <select
                      value={regione}
                      onChange={(e) => setRegione(e.target.value)}
                      className="w-full px-4 py-3 pr-10 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-brand-terra/50 appearance-none text-sm"
                    >
                      {regioniItaliane.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* ---- Calculate button ---- */}
              <div className="mt-10">
                <button
                  onClick={() => setShowResults(true)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-denim font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-lg"
                >
                  <Calculator className="w-5 h-5" />
                  Calcola Valore Stimato
                </button>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/*  Results panel                                                */}
          {/* ============================================================ */}
          {showResults && (
            <div className="mt-10 animate-slide-up">
              {/* Main value card */}
              <div className="bg-card border border-border rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-brand-terra via-brand-cuoio to-brand-gold p-1">
                  <div className="bg-card rounded-xl p-6 sm:p-8">
                    {/* Estimated value */}
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground mb-3">
                        <Euro className="w-4 h-4" />
                        Valore stimato di mercato
                      </div>
                      <p className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-gold">
                        {formatEuro(result.minValue)} —{" "}
                        {formatEuro(result.maxValue)}
                      </p>
                    </div>

                    {/* Breakdown bar chart */}
                    <div className="mb-8">
                      <h3 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-brand-terra" />
                        Composizione del valore
                      </h3>
                      <div className="space-y-3">
                        {result.factors
                          .filter((f) => f.amount !== 0)
                          .map((factor, i) => {
                            const barWidth = Math.max(
                              (Math.abs(factor.amount) / maxFactorAbs) * 100,
                              4
                            );
                            return (
                              <div key={i}>
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="text-foreground font-medium">
                                    {factor.label}
                                  </span>
                                  <span
                                    className={`font-semibold ${
                                      factor.amount >= 0
                                        ? "text-brand-sage"
                                        : "text-red-500"
                                    }`}
                                  >
                                    {factor.amount >= 0 ? "+" : ""}
                                    {formatEuro(factor.amount)}
                                  </span>
                                </div>
                                <div className="h-3 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all duration-700 ${
                                      factor.amount >= 0
                                        ? "bg-brand-sage"
                                        : "bg-red-400"
                                    }`}
                                    style={{ width: `${barWidth}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>

                    {/* Factor explanations */}
                    <div className="mb-8">
                      <h3 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Info className="w-5 h-5 text-brand-terra" />
                        Dettaglio fattori
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {result.factors.map((factor, i) => (
                          <div
                            key={i}
                            className={`p-3 rounded-lg border text-sm ${
                              factor.positive
                                ? "bg-brand-sage/5 border-brand-sage/20"
                                : "bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800/30"
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <span
                                className={`mt-0.5 ${
                                  factor.positive
                                    ? "text-brand-sage"
                                    : "text-red-500"
                                }`}
                              >
                                {factor.positive ? (
                                  <CheckCircle className="w-4 h-4" />
                                ) : (
                                  <Info className="w-4 h-4" />
                                )}
                              </span>
                              <p className="text-muted-foreground leading-relaxed">
                                {factor.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tips */}
                    <div className="mb-6">
                      <h3 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-brand-gold" />
                        Come aumentare il valore
                      </h3>
                      <div className="bg-brand-gold/5 border border-brand-gold/20 rounded-xl p-5">
                        <ul className="space-y-2.5">
                          {valueTips.map((tip, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                              <CheckCircle className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="bg-muted rounded-lg p-4 flex items-start gap-3">
                      <Info className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        <strong>Disclaimer:</strong> Questa e una stima
                        indicativa basata su dati di mercato e parametri
                        generali. Il valore reale di un cavallo dipende da molti
                        fattori aggiuntivi (temperamento, conformazione,
                        andature, stato sanitario dettagliato, mercato locale) e
                        puo variare significativamente. Per una valutazione
                        precisa si consiglia di consultare un esperto o un
                        veterinario equino.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
