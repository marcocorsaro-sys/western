// =============================================================================
// WesternItalia — Pedigree Lookup Utility
// =============================================================================
//
// Utility per la ricerca e l'analisi del pedigree di cavalli Quarter Horse.
// Fornisce funzioni per:
//   - Cercare il pedigree di un cavallo per nome
//   - Costruire un albero genealogico strutturato
//   - Analizzare l'attitudine disciplinare in base alla linea di sangue
//
// In produzione, queste funzioni si integrerebbero con:
//   - lib/scrapers/aqha-europe.ts per dati AQHA ufficiali
//   - AllBreedPedigree.com per dati complementari
//   - Database interno con pedigree verificati
//
// =============================================================================

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

/** Singolo cavallo nell'albero genealogico */
export interface PedigreeNode {
  /** Nome registrato */
  name: string;
  /** Numero di registrazione (se disponibile) */
  registrationNumber?: string;
  /** Anno di nascita (se conosciuto) */
  birthYear?: number;
  /** Colore mantello */
  color?: string;
  /** Guadagni in competizione (USD) */
  earnings?: number;
  /** Titoli e riconoscimenti */
  titles?: string[];
}

/** Albero genealogico completo (3 generazioni) */
export interface PedigreeTree {
  /** Il cavallo soggetto della ricerca */
  horse: PedigreeNode;
  /** Padre (sire) */
  sire: PedigreeNode;
  /** Madre (dam) */
  dam: PedigreeNode;
  /** Nonno paterno (sire's sire) */
  paternalGrandsire: PedigreeNode;
  /** Nonna paterna (sire's dam) */
  paternalGranddam: PedigreeNode;
  /** Nonno materno (dam's sire) */
  maternalGrandsire: PedigreeNode;
  /** Nonna materna (dam's dam) */
  maternalGranddam: PedigreeNode;
}

/** Punteggio di attitudine per disciplina */
export interface DisciplineAptitude {
  /** Nome della disciplina */
  discipline: string;
  /** Punteggio da 0 a 100 */
  score: number;
  /** Descrizione in italiano dell'analisi */
  reasoning: string;
  /** Linee di sangue che contribuiscono al punteggio */
  contributingLines: string[];
}

/** Risultato dell'analisi del pedigree */
export interface PedigreeAnalysis {
  /** Attitudini disciplinari ordinate per punteggio */
  aptitudes: DisciplineAptitude[];
  /** Riassunto generale in italiano */
  summary: string;
  /** Linee di sangue notevoli trovate */
  notableBloodlines: string[];
  /** Coefficiente di inbreeding stimato (se rilevabile) */
  inbreedingCoefficient?: number;
}

/* ------------------------------------------------------------------ */
/*  Mock bloodline data — Linee di sangue e le loro specialita        */
/* ------------------------------------------------------------------ */

/**
 * Database mock delle linee di sangue Quarter Horse e le rispettive
 * specializzazioni disciplinari. In produzione, questi dati verrebbero
 * dal database AQHA e da analisi statistiche dei risultati in gara.
 */
const BLOODLINE_SPECIALTIES: Record<
  string,
  { disciplines: Record<string, number>; titles: string[] }
> = {
  "Smart Little Lena": {
    disciplines: {
      Cutting: 95,
      "Working Cow Horse": 85,
      Reining: 70,
      "Ranch Sorting": 65,
    },
    titles: ["NCHA Triple Crown Champion", "AQHA Hall of Fame"],
  },
  "Topsail Whiz": {
    disciplines: {
      Reining: 95,
      "Working Cow Horse": 70,
      "Western Pleasure": 50,
    },
    titles: ["NRHA Hall of Fame", "NRHA $6 Million Sire"],
  },
  Gunner: {
    disciplines: {
      Reining: 90,
      "Working Cow Horse": 65,
      Trail: 55,
    },
    titles: ["NRHA Hall of Fame", "NRHA $12 Million Sire"],
  },
  "Dual Pep": {
    disciplines: {
      Cutting: 90,
      "Working Cow Horse": 90,
      "Ranch Sorting": 75,
      Reining: 60,
    },
    titles: ["NCHA Hall of Fame", "AQHA Hall of Fame"],
  },
  "Peptoboonsmal": {
    disciplines: {
      Cutting: 95,
      "Working Cow Horse": 85,
      "Ranch Sorting": 70,
    },
    titles: ["NCHA Triple Crown Champion", "NCHA $15 Million Sire"],
  },
  "Frenchmans Guy": {
    disciplines: {
      "Barrel Racing": 95,
      Trail: 60,
      "Ranch Riding": 55,
    },
    titles: ["WPRA Barrel Racing Sire of the Year"],
  },
  "Nu Chex To Cash": {
    disciplines: {
      Reining: 85,
      "Western Pleasure": 70,
      Trail: 65,
    },
    titles: ["NRHA Hall of Fame"],
  },
  "Colonel Freckles": {
    disciplines: {
      "Working Cow Horse": 85,
      Cutting: 80,
      Reining: 70,
      Trail: 65,
    },
    titles: ["AQHA Hall of Fame"],
  },
  "Shining Spark": {
    disciplines: {
      Reining: 90,
      "Western Pleasure": 65,
      Trail: 60,
    },
    titles: ["NRHA Hall of Fame", "NRHA $6 Million Sire"],
  },
  "High Brow Cat": {
    disciplines: {
      Cutting: 95,
      "Working Cow Horse": 80,
      "Ranch Sorting": 70,
    },
    titles: ["NCHA Hall of Fame", "NCHA $50 Million Sire"],
  },
};

/* ------------------------------------------------------------------ */
/*  Mock pedigree database                                             */
/* ------------------------------------------------------------------ */

const MOCK_PEDIGREES: Record<string, PedigreeTree> = {
  "Smart Chic Olena": {
    horse: {
      name: "Smart Chic Olena",
      registrationNumber: "AQHA-4322567",
      birthYear: 2019,
      color: "Sorrel",
      earnings: 45000,
      titles: ["NRHA Money Earner"],
    },
    sire: {
      name: "Smart Chic Olena (Sire)",
      registrationNumber: "AQHA-3512750",
      birthYear: 2005,
      color: "Sorrel",
      earnings: 180000,
      titles: ["NRHA Open Futurity Champion"],
    },
    dam: {
      name: "Sailin Smooth",
      registrationNumber: "AQHA-3876543",
      birthYear: 2008,
      color: "Bay",
      earnings: 12000,
    },
    paternalGrandsire: {
      name: "Smart Little Lena",
      registrationNumber: "AQHA-2234567",
      birthYear: 1979,
      color: "Sorrel",
      earnings: 743275,
      titles: ["NCHA Triple Crown Champion", "AQHA Hall of Fame"],
    },
    paternalGranddam: {
      name: "Gay Sugar Chic",
      registrationNumber: "AQHA-2345678",
      birthYear: 1985,
      color: "Chestnut",
    },
    maternalGrandsire: {
      name: "Topsail Whiz",
      registrationNumber: "AQHA-2456789",
      birthYear: 1990,
      color: "Palomino",
      earnings: 150000,
      titles: ["NRHA Hall of Fame"],
    },
    maternalGranddam: {
      name: "Smooth Sailin",
      registrationNumber: "AQHA-2567890",
      birthYear: 1995,
      color: "Bay",
    },
  },
  "Whizard Jac": {
    horse: {
      name: "Whizard Jac",
      registrationNumber: "AQHA-5123890",
      birthYear: 2023,
      color: "Bay",
    },
    sire: {
      name: "Topsail Whiz",
      registrationNumber: "AQHA-2456789",
      birthYear: 1990,
      color: "Palomino",
      earnings: 150000,
      titles: ["NRHA Hall of Fame", "NRHA $6 Million Sire"],
    },
    dam: {
      name: "Miss Dual Peppy",
      registrationNumber: "AQHA-3654321",
      birthYear: 2012,
      color: "Sorrel",
      earnings: 28000,
    },
    paternalGrandsire: {
      name: "Shining Spark",
      registrationNumber: "AQHA-2112233",
      birthYear: 1985,
      color: "Red Roan",
      earnings: 100000,
      titles: ["NRHA Hall of Fame"],
    },
    paternalGranddam: {
      name: "Topsail Whiz Dam",
      registrationNumber: "AQHA-2223344",
      birthYear: 1986,
      color: "Palomino",
    },
    maternalGrandsire: {
      name: "Dual Pep",
      registrationNumber: "AQHA-2334455",
      birthYear: 1987,
      color: "Red Roan",
      earnings: 95000,
      titles: ["NCHA Hall of Fame"],
    },
    maternalGranddam: {
      name: "Peppy Miss",
      registrationNumber: "AQHA-2445566",
      birthYear: 1999,
      color: "Bay",
    },
  },
  "Miss Dual Peppy": {
    horse: {
      name: "Miss Dual Peppy",
      registrationNumber: "AQHA-3654321",
      birthYear: 2012,
      color: "Sorrel",
      earnings: 28000,
    },
    sire: {
      name: "Dual Pep",
      registrationNumber: "AQHA-2334455",
      birthYear: 1987,
      color: "Red Roan",
      earnings: 95000,
      titles: ["NCHA Hall of Fame", "AQHA Hall of Fame"],
    },
    dam: {
      name: "Peptoboonsmal Mare",
      registrationNumber: "AQHA-3112233",
      birthYear: 2005,
      color: "Bay",
    },
    paternalGrandsire: {
      name: "Peppy San Badger",
      registrationNumber: "AQHA-1987654",
      birthYear: 1974,
      color: "Red Roan",
      earnings: 172711,
      titles: ["AQHA Hall of Fame"],
    },
    paternalGranddam: {
      name: "Miss Dual Doc",
      registrationNumber: "AQHA-2001122",
      birthYear: 1982,
      color: "Sorrel",
    },
    maternalGrandsire: {
      name: "Peptoboonsmal",
      registrationNumber: "AQHA-2556677",
      birthYear: 1992,
      color: "Sorrel",
      earnings: 180000,
      titles: ["NCHA Triple Crown Champion"],
    },
    maternalGranddam: {
      name: "Smooth Sugar Lena",
      registrationNumber: "AQHA-2667788",
      birthYear: 1998,
      color: "Sorrel",
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Lookup function                                                    */
/* ------------------------------------------------------------------ */

/**
 * Cerca il pedigree di un cavallo per nome e restituisce l'albero genealogico.
 *
 * La ricerca avviene prima nel database mock locale, poi (in produzione)
 * farebbe una chiamata al modulo AQHA Europe per dati ufficiali.
 *
 * @param horseName - Nome registrato del cavallo
 * @returns Albero genealogico o null se non trovato
 */
export function lookupPedigree(horseName: string): PedigreeTree | null {
  // Cerca nel database mock (case-insensitive)
  const normalizedQuery = horseName.toLowerCase().trim();

  for (const [name, tree] of Object.entries(MOCK_PEDIGREES)) {
    if (name.toLowerCase() === normalizedQuery) {
      return tree;
    }
  }

  // In produzione, qui si chiamerebbe:
  // const aqhaResult = await fetchPedigree(microchip);
  // if (aqhaResult) return convertToPedigreeTree(aqhaResult);

  console.warn(
    `[Pedigree API] Cavallo "${horseName}" non trovato nel database mock.`
  );

  return null;
}

/* ------------------------------------------------------------------ */
/*  Analysis function                                                  */
/* ------------------------------------------------------------------ */

/**
 * Analizza il pedigree di un incrocio (padre x madre) e restituisce
 * previsioni sull'attitudine disciplinare dei prodotti.
 *
 * L'algoritmo:
 *   1. Identifica le linee di sangue notevoli nel pedigree di padre e madre
 *   2. Per ciascuna disciplina, calcola un punteggio pesato basato su:
 *      - Specializzazioni del padre (peso 40%)
 *      - Specializzazioni della madre (peso 30%)
 *      - Nonni paterni e materni (peso 15% ciascuno)
 *   3. Ordina le discipline per punteggio decrescente
 *   4. Genera un riassunto in italiano
 *
 * @param sireName - Nome del padre
 * @param damName - Nome della madre
 * @returns Analisi delle attitudini disciplinari
 */
export function analyzePedigree(
  sireName: string,
  damName: string
): PedigreeAnalysis {
  const allDisciplines = [
    "Reining",
    "Cutting",
    "Barrel Racing",
    "Trail",
    "Working Cow Horse",
    "Ranch Sorting",
    "Western Pleasure",
    "Ranch Riding",
    "Halter",
  ];

  // Cerca le linee di sangue del padre e della madre
  const sireTree = lookupPedigree(sireName);
  const damTree = lookupPedigree(damName);

  // Raccogli tutte le linee di sangue coinvolte
  const notableBloodlines: string[] = [];
  const lineScores: Record<string, { score: number; weight: number }[]> = {};

  // Inizializza i punteggi per ogni disciplina
  for (const disc of allDisciplines) {
    lineScores[disc] = [];
  }

  // Funzione helper per aggiungere punteggi da un nome cavallo
  function addScores(name: string, weight: number) {
    const normalizedName = name.trim();
    const bloodline = BLOODLINE_SPECIALTIES[normalizedName];

    if (bloodline) {
      notableBloodlines.push(normalizedName);
      for (const [disc, score] of Object.entries(bloodline.disciplines)) {
        if (lineScores[disc]) {
          lineScores[disc].push({ score, weight });
        }
      }
    }
  }

  // Analizza la linea paterna (peso maggiore)
  if (sireTree) {
    addScores(sireTree.sire.name, 0.4);
    addScores(sireTree.paternalGrandsire.name, 0.15);
    addScores(sireTree.maternalGrandsire.name, 0.1);
  } else {
    // Prova direttamente con il nome del padre
    addScores(sireName, 0.4);
  }

  // Analizza la linea materna
  if (damTree) {
    addScores(damTree.horse.name, 0.3);
    addScores(damTree.sire.name, 0.15);
    addScores(damTree.paternalGrandsire.name, 0.1);
  } else {
    addScores(damName, 0.3);
  }

  // Calcola i punteggi finali per disciplina
  const aptitudes: DisciplineAptitude[] = allDisciplines.map((discipline) => {
    const scores = lineScores[discipline];

    if (scores.length === 0) {
      return {
        discipline,
        score: 30, // Punteggio base minimo
        reasoning: `Nessuna linea di sangue rilevante per ${discipline} trovata nel pedigree analizzato.`,
        contributingLines: [],
      };
    }

    // Punteggio pesato
    const totalWeight = scores.reduce((sum, s) => sum + s.weight, 0);
    const weightedScore =
      scores.reduce((sum, s) => sum + s.score * s.weight, 0) / totalWeight;

    // Limita il punteggio tra 0 e 100
    const finalScore = Math.min(100, Math.max(0, Math.round(weightedScore)));

    // Identifica le linee che contribuiscono
    const uniqueLines = Array.from(new Set(notableBloodlines));

    // Genera reasoning in italiano
    let reasoning: string;
    if (finalScore >= 85) {
      reasoning = `Eccellente predisposizione per ${discipline}. Le linee di sangue ${uniqueLines.slice(0, 2).join(" e ")} sono tra le migliori al mondo in questa disciplina.`;
    } else if (finalScore >= 70) {
      reasoning = `Buona predisposizione per ${discipline}. Il pedigree include linee con risultati significativi in questa disciplina.`;
    } else if (finalScore >= 50) {
      reasoning = `Predisposizione moderata per ${discipline}. Alcune linee nel pedigree hanno affinita con questa disciplina.`;
    } else {
      reasoning = `Predisposizione limitata per ${discipline}. Le linee di sangue principali sono specializzate in altre discipline.`;
    }

    return {
      discipline,
      score: finalScore,
      reasoning,
      contributingLines: uniqueLines,
    };
  });

  // Ordina per punteggio decrescente
  aptitudes.sort((a, b) => b.score - a.score);

  // Rimuovi duplicati dalle linee notevoli
  const uniqueNotable = Array.from(new Set(notableBloodlines));

  // Genera riassunto in italiano
  const topDiscipline = aptitudes[0];
  const summary =
    aptitudes[0].score > 50
      ? `L'incrocio ${sireName} x ${damName} mostra la massima predisposizione per ${topDiscipline.discipline} ` +
        `(punteggio: ${topDiscipline.score}/100). ` +
        (uniqueNotable.length > 0
          ? `Le linee di sangue notevoli includono: ${uniqueNotable.join(", ")}. `
          : "") +
        `Si consiglia di orientare l'addestramento verso ${aptitudes
          .slice(0, 3)
          .map((a) => a.discipline)
          .join(", ")} per massimizzare il potenziale genetico.`
      : `L'incrocio ${sireName} x ${damName} non mostra predisposizioni marcate ` +
        `per discipline specifiche in base ai dati disponibili. Si consiglia una ` +
        `valutazione individuale del puledro basata su conformazione e attitudini.`;

  return {
    aptitudes,
    summary,
    notableBloodlines: uniqueNotable,
  };
}
