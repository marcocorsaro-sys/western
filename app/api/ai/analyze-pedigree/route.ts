// =============================================================================
// WesternItalia — Pedigree Analysis API (AI-Enhanced)
// =============================================================================
//
// Endpoint per l'analisi avanzata del pedigree combinando:
//   1. Analisi algoritmica (lib/pedigree-api.ts)
//   2. Analisi AI con Google Gemini Pro
//
// POST /api/ai/analyze-pedigree
//   Body: { sireName: string, damName: string, horseName?: string }
//   Response: {
//     algorithmic: PedigreeAnalysis,
//     aiAnalysis: string,
//     pedigreeData: { sireTree, damTree }
//   }
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import {
  geminiProModel,
  isGeminiConfigured,
  PEDIGREE_ANALYSIS_PROMPT,
} from '@/lib/gemini';
import {
  lookupPedigree,
  analyzePedigree,
  type PedigreeTree,
} from '@/lib/pedigree-api';

export async function POST(request: NextRequest) {
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        error: 'Servizio AI non disponibile',
        message: 'La chiave API di Google Gemini non e configurata.',
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const { sireName, damName, horseName } = body as {
      sireName: string;
      damName: string;
      horseName?: string;
    };

    // Validazione
    if (!sireName || !damName) {
      return NextResponse.json(
        {
          error: 'Dati mancanti',
          message: 'I campi "sireName" (padre) e "damName" (madre) sono obbligatori.',
        },
        { status: 400 }
      );
    }

    // 1. Cerca i pedigree del padre e della madre
    const sireTree: PedigreeTree | null = lookupPedigree(sireName);
    const damTree: PedigreeTree | null = lookupPedigree(damName);

    // 2. Esegui l'analisi algoritmica
    const algorithmicAnalysis = analyzePedigree(sireName, damName);

    // 3. Prepara il prompt per l'analisi AI
    const pedigreeContext = `
DATI DELL'INCROCIO:
- Padre (Sire): ${sireName}
- Madre (Dam): ${damName}
${horseName ? `- Nome del prodotto: ${horseName}` : ''}

PEDIGREE DEL PADRE:
${
  sireTree
    ? `
  - Padre del padre: ${sireTree.paternalGrandsire.name}${sireTree.paternalGrandsire.titles ? ` (${sireTree.paternalGrandsire.titles.join(', ')})` : ''}
  - Madre del padre: ${sireTree.paternalGranddam.name}
  - Nonno materno del padre: ${sireTree.maternalGrandsire.name}${sireTree.maternalGrandsire.titles ? ` (${sireTree.maternalGrandsire.titles.join(', ')})` : ''}
  - Nonna materna del padre: ${sireTree.maternalGranddam.name}
  ${sireTree.horse.earnings ? `- Guadagni padre: $${sireTree.horse.earnings.toLocaleString()}` : ''}
`
    : '  Pedigree non disponibile nel database.'
}

PEDIGREE DELLA MADRE:
${
  damTree
    ? `
  - Padre della madre: ${damTree.sire.name}${damTree.sire.titles ? ` (${damTree.sire.titles.join(', ')})` : ''}
  - Madre della madre: ${damTree.dam.name}
  - Nonno paterno della madre: ${damTree.paternalGrandsire.name}${damTree.paternalGrandsire.titles ? ` (${damTree.paternalGrandsire.titles.join(', ')})` : ''}
  - Nonna paterna della madre: ${damTree.paternalGranddam.name}
  ${damTree.horse.earnings ? `- Guadagni madre: $${damTree.horse.earnings.toLocaleString()}` : ''}
`
    : '  Pedigree non disponibile nel database.'
}

ANALISI ALGORITMICA:
- Riepilogo: ${algorithmicAnalysis.summary}
- Linee di sangue notevoli: ${algorithmicAnalysis.notableBloodlines.join(', ') || 'Nessuna identificata'}
- Top 3 discipline:
${algorithmicAnalysis.aptitudes
  .slice(0, 3)
  .map((a) => `  * ${a.discipline}: ${a.score}/100 — ${a.reasoning}`)
  .join('\n')}
${algorithmicAnalysis.inbreedingCoefficient !== undefined ? `- Coefficiente di inbreeding: ${algorithmicAnalysis.inbreedingCoefficient}` : ''}
`;

    const fullPrompt = `${PEDIGREE_ANALYSIS_PROMPT}

---

Analizza il seguente incrocio e fornisci un report dettagliato in italiano con le seguenti sezioni:

1. **Analisi dell'attitudine disciplinare**: Quali discipline sono piu indicate per i prodotti di questo incrocio e perche.
2. **Punti di forza genetici**: Quali caratteristiche positive emergono dall'analisi delle linee di sangue.
3. **Raccomandazioni di accoppiamento**: Consigli per futuri accoppiamenti che potrebbero complementare o migliorare le qualita.
4. **Considerazioni sul valore di mercato**: Stima del posizionamento di mercato basata sul pedigree.
5. **Raccomandazioni per l'addestramento**: Suggerimenti specifici per lo sviluppo atletico basati sulle predisposizioni genetiche.

${pedigreeContext}`;

    // 4. Chiama Gemini Pro per l'analisi AI
    const aiResult = await geminiProModel.generateContent(fullPrompt);
    const aiResponse = aiResult.response;
    const aiAnalysis = aiResponse.text();

    return NextResponse.json({
      algorithmic: algorithmicAnalysis,
      aiAnalysis,
      pedigreeData: {
        sireTree,
        damTree,
      },
    });
  } catch (error) {
    console.error('[Pedigree Analysis API] Errore:', error);
    return NextResponse.json(
      {
        error: 'Errore nell\'analisi del pedigree',
        message: 'Si e verificato un errore durante l\'analisi. Riprova.',
      },
      { status: 500 }
    );
  }
}
