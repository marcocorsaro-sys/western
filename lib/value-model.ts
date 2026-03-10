// =============================================================================
// WesternItalia — Modello di Calcolo Valore Cavallo
// =============================================================================
//
// Algoritmo per la stima del valore di mercato di un Quarter Horse western
// in Italia. Il modello considera: eta, sesso, disciplina, livello di
// addestramento, risultati in gara, qualita del pedigree, registrazione AQHA,
// condizioni fisiche e regione geografica.
//
// Il valore restituito e una fascia (min-max) con un margine di +-20% sul
// valore calcolato, piu un elenco dettagliato dei fattori che lo compongono
// e suggerimenti per aumentare il valore del cavallo.
//
// =============================================================================

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

/** Sesso del cavallo */
export type Sesso = "stallone" | "castrone" | "giumenta";

/** Livello di addestramento */
export type TrainingLevel = "grezzo" | "broke" | "show";

/** Livello dei risultati in gara */
export type CompetitionResults =
  | "nessuno"
  | "locale"
  | "regionale"
  | "nazionale"
  | "internazionale";

/** Condizione fisica del cavallo */
export type PhysicalCondition = "eccellente" | "buono" | "discreto" | "da-valutare";

/** Parametri di input per il calcolo del valore */
export interface HorseValueParams {
  /** Eta del cavallo in anni (0-30) */
  age: number;
  /** Sesso: stallone, castrone o giumenta */
  sex: Sesso;
  /** Disciplina principale (es. "Reining", "Cutting", "Barrel Racing") */
  discipline: string;
  /** Livello di addestramento */
  trainingLevel: TrainingLevel;
  /** Miglior livello di risultati in competizione */
  competitionResults: CompetitionResults;
  /** Padre premium (NRHA Million Dollar Sire, AQHA Hall of Fame, ecc.) */
  premiumSire: boolean;
  /** Madre con record comprovato in gara */
  damWithRecord: boolean;
  /** Cavallo registrato AQHA */
  aqhaRegistered: boolean;
  /** Condizione fisica generale */
  physicalCondition: PhysicalCondition;
  /** Regione italiana di ubicazione */
  region: string;
}

/** Singolo fattore che contribuisce al valore */
export interface ValueFactor {
  /** Nome del fattore (es. "Eta", "Sesso", "Training") */
  name: string;
  /** Impatto in euro sul valore (positivo o negativo) */
  impact: number;
  /** Descrizione in italiano del fattore e del suo effetto */
  description: string;
}

/** Risultato del calcolo del valore */
export interface HorseValueResult {
  /** Valore minimo stimato in euro */
  min: number;
  /** Valore massimo stimato in euro */
  max: number;
  /** Elenco dei fattori che compongono la stima */
  factors: ValueFactor[];
  /** Suggerimenti in italiano per aumentare il valore */
  tips: string[];
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

/**
 * Valore base in euro per fascia d'eta.
 * Il picco di valore si raggiunge tra i 6 e i 10 anni, quando il cavallo
 * ha completato l'addestramento e puo ancora competere a lungo.
 */
const BASE_VALUE_BY_AGE: { maxAge: number; value: number; label: string }[] = [
  { maxAge: 1, value: 3000, label: "Puledro (0-1 anno): potenziale ma tutto da fare" },
  { maxAge: 3, value: 5000, label: "Giovane (2-3 anni): inizio doma, valore in crescita" },
  { maxAge: 5, value: 7000, label: "In formazione (4-5 anni): training in corso" },
  { maxAge: 10, value: 8000, label: "Eta ideale (6-10 anni): massimo valore di mercato" },
  { maxAge: 15, value: 6000, label: "Maturo (11-15 anni): esperienza ma eta avanzata" },
  { maxAge: Infinity, value: 4000, label: "Senior (16+ anni): valore ridotto per l'eta" },
];

/** Moltiplicatore per sesso */
const SEX_MULTIPLIERS: Record<Sesso, { multiplier: number; description: string }> = {
  stallone: {
    multiplier: 1.3,
    description: "Stallone: valore maggiore per potenziale riproduttivo (+30%)",
  },
  giumenta: {
    multiplier: 1.1,
    description: "Giumenta: leggero premium per potenziale riproduttivo (+10%)",
  },
  castrone: {
    multiplier: 1.0,
    description: "Castrone: valore standard, nessun bonus riproduttivo",
  },
};

/** Moltiplicatore per livello di addestramento */
const TRAINING_MULTIPLIERS: Record<
  TrainingLevel,
  { multiplier: number; description: string }
> = {
  grezzo: {
    multiplier: 0.5,
    description: "Grezzo / non domato: dimezza il valore base (-50%)",
  },
  broke: {
    multiplier: 1.0,
    description: "Broke: addestramento base completato, valore standard",
  },
  show: {
    multiplier: 2.0,
    description: "Show Horse: addestramento completo per competizione (+100%)",
  },
};

/** Moltiplicatore per risultati in gara */
const RESULTS_MULTIPLIERS: Record<
  CompetitionResults,
  { multiplier: number; description: string }
> = {
  nessuno: {
    multiplier: 1.0,
    description: "Nessun risultato in gara: valore invariato",
  },
  locale: {
    multiplier: 1.2,
    description: "Risultati a livello locale: incremento del 20%",
  },
  regionale: {
    multiplier: 1.5,
    description: "Risultati a livello regionale: incremento del 50%",
  },
  nazionale: {
    multiplier: 2.5,
    description: "Risultati a livello nazionale: valore x2.5",
  },
  internazionale: {
    multiplier: 4.0,
    description: "Risultati internazionali: valore x4",
  },
};

/** Moltiplicatore per condizione fisica */
const CONDITION_MULTIPLIERS: Record<
  PhysicalCondition,
  { multiplier: number; description: string }
> = {
  eccellente: {
    multiplier: 1.0,
    description: "Stato fisico eccellente: nessuna penalizzazione",
  },
  buono: {
    multiplier: 0.9,
    description: "Stato fisico buono: riduzione del 10%",
  },
  discreto: {
    multiplier: 0.7,
    description: "Stato fisico discreto: riduzione del 30%",
  },
  "da-valutare": {
    multiplier: 0.5,
    description: "Stato fisico da valutare: riduzione significativa (-50%)",
  },
};

/** Regioni italiane con mercato western forte (premium +5%) */
const PREMIUM_REGIONS = [
  "Lombardia",
  "Toscana",
  "Veneto",
  "Emilia-Romagna",
];

/* ------------------------------------------------------------------ */
/*  Main calculation function                                          */
/* ------------------------------------------------------------------ */

/**
 * Calcola il valore di mercato stimato di un Quarter Horse western in Italia.
 *
 * L'algoritmo applica moltiplicatori sequenziali al valore base:
 *   1. Valore base determinato dall'eta (picco a 6-10 anni = 8.000 EUR)
 *   2. Moltiplicatore sesso (stallone +30%, giumenta +10%)
 *   3. Moltiplicatore training (grezzo -50%, show +100%)
 *   4. Moltiplicatore risultati in gara (fino a x4 per internazionale)
 *   5. Bonus pedigree padre premium (+30%)
 *   6. Bonus pedigree madre con record (+15%)
 *   7. Bonus registrazione AQHA (+20%)
 *   8. Moltiplicatore condizione fisica (fino a -50%)
 *   9. Aggiustamento regionale (+/-5%)
 *
 * Il risultato finale viene espresso come fascia +-20%.
 *
 * @param params - Parametri del cavallo da valutare
 * @returns Fascia di valore, fattori e suggerimenti
 */
export function calculateHorseValue(params: HorseValueParams): HorseValueResult {
  const factors: ValueFactor[] = [];

  // -------------------------------------------------------------------
  // 1. Valore base per eta
  // -------------------------------------------------------------------
  const ageEntry =
    BASE_VALUE_BY_AGE.find((entry) => params.age <= entry.maxAge) ??
    BASE_VALUE_BY_AGE[BASE_VALUE_BY_AGE.length - 1];

  const baseValue = ageEntry.value;

  factors.push({
    name: "Eta",
    impact: baseValue,
    description: `${ageEntry.label} — Valore base: \u20AC${baseValue.toLocaleString("it-IT")}`,
  });

  // -------------------------------------------------------------------
  // 2. Moltiplicatore sesso
  // -------------------------------------------------------------------
  const sexInfo = SEX_MULTIPLIERS[params.sex];
  const sexBonus = Math.round(baseValue * (sexInfo.multiplier - 1));

  if (sexBonus !== 0) {
    factors.push({
      name: "Sesso",
      impact: sexBonus,
      description: sexInfo.description,
    });
  }

  let runningTotal = baseValue * sexInfo.multiplier;

  // -------------------------------------------------------------------
  // 3. Moltiplicatore training
  // -------------------------------------------------------------------
  const trainingInfo = TRAINING_MULTIPLIERS[params.trainingLevel];
  const trainingEffect = Math.round(runningTotal * (trainingInfo.multiplier - 1));

  factors.push({
    name: "Livello di Training",
    impact: trainingEffect,
    description: trainingInfo.description,
  });

  runningTotal *= trainingInfo.multiplier;

  // -------------------------------------------------------------------
  // 4. Moltiplicatore risultati in gara
  // -------------------------------------------------------------------
  const resultsInfo = RESULTS_MULTIPLIERS[params.competitionResults];
  const resultsBonus = Math.round(runningTotal * (resultsInfo.multiplier - 1));

  if (resultsBonus > 0) {
    factors.push({
      name: "Risultati in Gara",
      impact: resultsBonus,
      description: resultsInfo.description,
    });
  }

  runningTotal *= resultsInfo.multiplier;

  // -------------------------------------------------------------------
  // 5. Bonus pedigree — padre premium
  // -------------------------------------------------------------------
  if (params.premiumSire) {
    const sireBonus = Math.round(runningTotal * 0.3);
    factors.push({
      name: "Pedigree — Padre Premium",
      impact: sireBonus,
      description:
        "Padre NRHA Million Dollar Sire o AQHA Hall of Fame: +30% sul valore",
    });
    runningTotal *= 1.3;
  }

  // -------------------------------------------------------------------
  // 6. Bonus pedigree — madre con record
  // -------------------------------------------------------------------
  if (params.damWithRecord) {
    const damBonus = Math.round(runningTotal * 0.15);
    factors.push({
      name: "Pedigree — Madre con Record",
      impact: damBonus,
      description: "Madre con record comprovato in gara: +15% sul valore",
    });
    runningTotal *= 1.15;
  }

  // -------------------------------------------------------------------
  // 7. Registrazione AQHA
  // -------------------------------------------------------------------
  if (params.aqhaRegistered) {
    const aqhaBonus = Math.round(runningTotal * 0.2);
    factors.push({
      name: "Registrazione AQHA",
      impact: aqhaBonus,
      description: "Registrazione AQHA attiva: +20% sul valore stimato",
    });
    runningTotal *= 1.2;
  }

  // -------------------------------------------------------------------
  // 8. Condizione fisica
  // -------------------------------------------------------------------
  const conditionInfo = CONDITION_MULTIPLIERS[params.physicalCondition];
  const conditionEffect = Math.round(runningTotal * (conditionInfo.multiplier - 1));

  factors.push({
    name: "Stato Fisico",
    impact: conditionEffect,
    description: conditionInfo.description,
  });

  runningTotal *= conditionInfo.multiplier;

  // -------------------------------------------------------------------
  // 9. Aggiustamento regionale
  // -------------------------------------------------------------------
  const isPremiumRegion = PREMIUM_REGIONS.includes(params.region);
  const regionMultiplier = isPremiumRegion ? 1.05 : 0.95;
  const regionEffect = Math.round(runningTotal * (regionMultiplier - 1));

  factors.push({
    name: "Regione",
    impact: regionEffect,
    description: isPremiumRegion
      ? `${params.region}: regione con mercato western forte (+5%)`
      : `${params.region}: mercato western meno sviluppato (-5%)`,
  });

  runningTotal *= regionMultiplier;

  // -------------------------------------------------------------------
  // Fascia di valore: +-20%
  // -------------------------------------------------------------------
  const min = Math.round(runningTotal * 0.8);
  const max = Math.round(runningTotal * 1.2);

  // -------------------------------------------------------------------
  // Suggerimenti personalizzati in italiano
  // -------------------------------------------------------------------
  const tips: string[] = [];

  if (params.trainingLevel === "grezzo") {
    tips.push(
      "Investi in un programma di addestramento professionale: e il fattore " +
        "che piu influenza il valore di un cavallo western."
    );
  }

  if (params.trainingLevel === "broke") {
    tips.push(
      "Porta il cavallo a livello show con un trainer professionista per " +
        "raddoppiare il valore attuale."
    );
  }

  if (params.competitionResults === "nessuno" || params.competitionResults === "locale") {
    tips.push(
      "Partecipa a competizioni regionali e nazionali per costruire un record " +
        "in gara: e uno dei modi piu efficaci per aumentare il valore."
    );
  }

  if (!params.aqhaRegistered) {
    tips.push(
      "Mantieni aggiornate tutte le registrazioni (AQHA, microchip, passaporto). " +
        "La registrazione AQHA da sola aggiunge circa il 20% al valore."
    );
  }

  if (params.physicalCondition !== "eccellente") {
    tips.push(
      "Cura la salute del cavallo: visite veterinarie regolari, ferrature, " +
        "vaccinazioni e dentista. Uno stato fisico eccellente evita penalizzazioni."
    );
  }

  tips.push(
    "Documenta le performance con video di qualita professionale: un buon " +
      "video di lavoro puo fare la differenza nella vendita."
  );

  if (params.premiumSire || params.damWithRecord) {
    tips.push(
      "Il tuo cavallo ha un buon pedigree: valorizzalo con risultati in gara " +
        "per massimizzare il ritorno sull'investimento."
    );
  }

  if (!isPremiumRegion) {
    tips.push(
      "Considera di pubblicizzare il cavallo nelle regioni con mercato western " +
        "piu forte (Lombardia, Toscana, Veneto, Emilia-Romagna) per ottenere " +
        "un prezzo migliore."
    );
  }

  return { min, max, factors, tips };
}
