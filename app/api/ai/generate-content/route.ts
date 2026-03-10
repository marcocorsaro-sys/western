// =============================================================================
// WesternItalia — Content Generation API
// =============================================================================
//
// Endpoint per la generazione di contenuti editoriali in italiano
// tramite Google Gemini AI.
//
// POST /api/ai/generate-content
//   Body: { type: string, context: object }
//   Response: { content: string, type: string }
//
// Tipi supportati:
//   - 'horse-profile': Profilo/scheda cavallo
//   - 'brand-review': Recensione brand/marchio
//   - 'event-article': Articolo su evento
//   - 'discipline-description': Descrizione disciplina western
//   - 'ranch-description': Descrizione ranch/centro ippico
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { geminiModel, isGeminiConfigured, CONTENT_GENERATION_PROMPT } from '@/lib/gemini';

const SUPPORTED_TYPES = [
  'horse-profile',
  'brand-review',
  'event-article',
  'discipline-description',
  'ranch-description',
] as const;

type ContentType = (typeof SUPPORTED_TYPES)[number];

/**
 * Costruisce il prompt specifico in base al tipo di contenuto e al contesto fornito.
 */
function buildPrompt(type: ContentType, context: Record<string, unknown>): string {
  switch (type) {
    case 'horse-profile':
      return (
        `Scrivi un profilo completo e coinvolgente per il seguente cavallo Quarter Horse.\n\n` +
        `Dati del cavallo:\n` +
        `- Nome: ${context.name || 'Non specificato'}\n` +
        `- Sesso: ${context.sex || 'Non specificato'}\n` +
        `- Anno di nascita: ${context.birthYear || 'Non specificato'}\n` +
        `- Colore: ${context.color || 'Non specificato'}\n` +
        `- Padre (Sire): ${context.sire || 'Non specificato'}\n` +
        `- Madre (Dam): ${context.dam || 'Non specificato'}\n` +
        `- Discipline: ${Array.isArray(context.disciplines) ? context.disciplines.join(', ') : 'Non specificato'}\n` +
        `- Risultati: ${context.results || 'Non disponibili'}\n` +
        `- Proprietario: ${context.owner || 'Non specificato'}\n\n` +
        `Il profilo deve includere: una descrizione introduttiva, analisi delle linee di sangue, ` +
        `potenziale atletico, risultati degni di nota, e una valutazione complessiva. ` +
        `Scrivi in modo professionale e coinvolgente, circa 300-500 parole.`
      );

    case 'brand-review':
      return (
        `Scrivi una recensione professionale per il seguente brand di attrezzatura western.\n\n` +
        `Dati del brand:\n` +
        `- Nome: ${context.name || 'Non specificato'}\n` +
        `- Categoria: ${context.category || 'Non specificato'}\n` +
        `- Fascia di prezzo: ${context.priceRange || 'Non specificato'}\n` +
        `- Descrizione esistente: ${context.description || 'Non disponibile'}\n` +
        `- Punti di vendita: ${Array.isArray(context.stores) ? context.stores.join(', ') : 'Non specificato'}\n\n` +
        `La recensione deve coprire: qualita dei materiali, rapporto qualita-prezzo, ` +
        `adeguatezza per diverse discipline, punti di forza e debolezza, ` +
        `e a chi e consigliato. Circa 200-400 parole.`
      );

    case 'event-article':
      return (
        `Scrivi un articolo per il seguente evento western.\n\n` +
        `Dati dell'evento:\n` +
        `- Titolo: ${context.title || 'Non specificato'}\n` +
        `- Data: ${context.date || 'Non specificata'}\n` +
        `- Luogo: ${context.location || 'Non specificato'}\n` +
        `- Regione: ${context.region || 'Non specificata'}\n` +
        `- Tipo: ${context.type || 'Non specificato'}\n` +
        `- Disciplina: ${context.discipline || 'Non specificata'}\n` +
        `- Descrizione: ${context.description || 'Non disponibile'}\n\n` +
        `L'articolo deve essere coinvolgente e informativo, includere dettagli pratici ` +
        `per i partecipanti (come raggiungere il luogo, cosa aspettarsi, iscrizioni), ` +
        `e trasmettere l'atmosfera dell'evento. Circa 300-500 parole.`
      );

    case 'discipline-description':
      return (
        `Scrivi una descrizione completa della seguente disciplina western.\n\n` +
        `Dati della disciplina:\n` +
        `- Nome: ${context.name || 'Non specificato'}\n` +
        `- Descrizione base: ${context.description || 'Non disponibile'}\n` +
        `- Regole principali: ${context.rules || 'Non disponibili'}\n\n` +
        `La descrizione deve includere: storia della disciplina, regole fondamentali, ` +
        `come si svolge una gara, qualita richieste al cavallo e al cavaliere, ` +
        `principali competizioni in Italia e nel mondo, e consigli per chi vuole iniziare. ` +
        `Circa 400-600 parole.`
      );

    case 'ranch-description':
      return (
        `Scrivi una descrizione accattivante per il seguente ranch/centro ippico western.\n\n` +
        `Dati del ranch:\n` +
        `- Nome: ${context.name || 'Non specificato'}\n` +
        `- Regione: ${context.region || 'Non specificata'}\n` +
        `- Discipline offerte: ${Array.isArray(context.disciplines) ? context.disciplines.join(', ') : 'Non specificato'}\n` +
        `- Livelli: ${Array.isArray(context.levels) ? context.levels.join(', ') : 'Non specificato'}\n` +
        `- Servizi: ${Array.isArray(context.services) ? context.services.join(', ') : 'Non specificato'}\n` +
        `- Descrizione esistente: ${context.description || 'Non disponibile'}\n\n` +
        `La descrizione deve essere invitante e informativa, evidenziare i punti di forza ` +
        `della struttura, le competenze del team, e cosa rende questo ranch speciale. ` +
        `Circa 200-400 parole.`
      );

    default:
      return `Genera un contenuto editoriale di qualita basato sui seguenti dati:\n${JSON.stringify(context, null, 2)}`;
  }
}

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
    const { type, context } = body as {
      type: string;
      context: Record<string, unknown>;
    };

    // Validazione tipo
    if (!type || !SUPPORTED_TYPES.includes(type as ContentType)) {
      return NextResponse.json(
        {
          error: 'Tipo di contenuto non valido',
          message: `Tipi supportati: ${SUPPORTED_TYPES.join(', ')}`,
        },
        { status: 400 }
      );
    }

    // Validazione contesto
    if (!context || typeof context !== 'object') {
      return NextResponse.json(
        {
          error: 'Contesto mancante',
          message: 'Il campo "context" e obbligatorio e deve essere un oggetto.',
        },
        { status: 400 }
      );
    }

    // Costruisci il prompt completo
    const specificPrompt = buildPrompt(type as ContentType, context);
    const fullPrompt = `${CONTENT_GENERATION_PROMPT}\n\n---\n\n${specificPrompt}`;

    // Genera il contenuto
    const result = await geminiModel.generateContent(fullPrompt);
    const response = result.response;
    const content = response.text();

    return NextResponse.json({
      content,
      type,
    });
  } catch (error) {
    console.error('[Generate Content API] Errore:', error);
    return NextResponse.json(
      {
        error: 'Errore nella generazione del contenuto',
        message: 'Si e verificato un errore durante la generazione del contenuto. Riprova.',
      },
      { status: 500 }
    );
  }
}
