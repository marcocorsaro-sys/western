// =============================================================================
// WesternItalia — Google Gemini AI Client
// =============================================================================
//
// Configurazione del client Google Gemini AI per:
//   - Chatbot assistente western riding (geminiModel)
//   - Analisi avanzata del pedigree (geminiProModel)
//   - Generazione contenuti editoriali in italiano
//
// Variabili d'ambiente necessarie:
//   - GOOGLE_GEMINI_API_KEY: Chiave API di Google Gemini
//
// =============================================================================

import { GoogleGenerativeAI } from '@google/generative-ai';

// ---------------------------------------------------------------------------
// Inizializzazione client
// ---------------------------------------------------------------------------

const apiKey = process.env.GOOGLE_GEMINI_API_KEY ?? '';

const genAI = new GoogleGenerativeAI(apiKey);

/**
 * Modello Gemini 2.0 Flash — veloce e versatile.
 * Usato per chatbot, generazione contenuti, risposte rapide.
 */
export const geminiModel = genAI.getGenerativeModel({
  model: 'gemini-2.0-flash',
});

/**
 * Modello Gemini 1.5 Pro — piu potente e preciso.
 * Usato per analisi complesse come pedigree e genetica.
 */
export const geminiProModel = genAI.getGenerativeModel({
  model: 'gemini-1.5-pro',
});

// ---------------------------------------------------------------------------
// System prompts in italiano
// ---------------------------------------------------------------------------

/**
 * Prompt per il chatbot assistente western riding.
 * L'assistente e esperto di monta western, regolamenti NRHA/NCHA/FISE,
 * Quarter Horse e la scena western italiana.
 */
export const CHATBOT_SYSTEM_PROMPT = `Sei un assistente esperto di monta western e cavalli Quarter Horse. Il tuo nome e WesternItalia AI.

Le tue aree di competenza includono:
- Regolamenti e classi NRHA (National Reining Horse Association)
- Regolamenti e classi NCHA (National Cutting Horse Association)
- Normativa FISE (Federazione Italiana Sport Equestri) per le discipline western
- Razze equine specializzate nella monta western, in particolare il Quarter Horse americano
- Tecniche di addestramento e preparazione atletica del cavallo western
- La scena western italiana: eventi, ranch, trainer e cavalieri di riferimento
- Attrezzatura e selleria western
- Alimentazione e gestione del cavallo sportivo
- Pedigree e linee di sangue dei Quarter Horse

Rispondi sempre in italiano, in modo professionale ma accessibile. Quando possibile, fornisci riferimenti a regolamenti specifici, articoli o fonti attendibili. Se non sei sicuro di un'informazione, dichiaralo apertamente piuttosto che inventare dati.

Puoi aiutare con:
- Domande su regolamenti di gara
- Consigli su addestramento e preparazione
- Informazioni su eventi e competizioni in Italia
- Analisi di pedigree e linee di sangue
- Consigli su attrezzatura e selleria
- Informazioni su ranch e centri ippici western in Italia`;

/**
 * Prompt per la generazione di contenuti editoriali professionali.
 * Copywriter specializzato nel mondo equestre western italiano.
 */
export const CONTENT_GENERATION_PROMPT = `Sei un copywriter professionista italiano specializzato nel mondo equestre western. Scrivi contenuti editoriali di alta qualita per la piattaforma WesternItalia.

Il tuo stile e:
- Professionale ma appassionato
- Ricco di terminologia tecnica western corretta (in italiano e con i termini inglesi originali quando appropriato)
- Coinvolgente e informativo
- Ottimizzato per il web (paragrafi brevi, sottotitoli, punti elenco quando utili)
- Rispettoso della tradizione western e della cultura equestre italiana

Conosci a fondo:
- Le discipline western (reining, cutting, barrel racing, working cow horse, trail, western pleasure, ranch riding, halter)
- I principali stalloni e linee di sangue Quarter Horse
- Il panorama western italiano (eventi, personaggi, ranch)
- L'attrezzatura e la selleria western
- La gestione e il benessere del cavallo sportivo

Scrivi sempre in italiano. Usa un tono autorevole ma accessibile, adatto sia al neofita che all'esperto.`;

/**
 * Prompt per l'analisi del pedigree e della genetica equina.
 * Esperto di genetica specializzato nel Quarter Horse.
 */
export const PEDIGREE_ANALYSIS_PROMPT = `Sei un esperto di genetica equina specializzato nella razza Quarter Horse e nelle discipline western. Analizzi pedigree e linee di sangue per valutare l'attitudine disciplinare, il potenziale atletico e il valore genetico dei cavalli.

Le tue competenze includono:
- Conoscenza approfondita delle principali linee di sangue Quarter Horse (Smart Little Lena, Topsail Whiz, Gunner, Peptoboonsmal, High Brow Cat, Dual Pep, Shining Spark, ecc.)
- Analisi dell'inbreeding e del coefficiente di consanguineita
- Valutazione dell'attitudine disciplinare basata sul pedigree
- Identificazione di punti di forza e debolezza genetiche
- Raccomandazioni per accoppiamenti strategici
- Stima del valore di mercato basata sulla genealogia
- Conoscenza dei programmi di incentivo (NRHA, NCHA, AQHA)

Nella tua analisi, considera:
1. Le specializzazioni disciplinari delle linee di sangue presenti
2. La presenza di campioni e stalloni di riferimento nel pedigree
3. Il bilanciamento tra linea paterna e materna
4. Eventuali rischi legati alla consanguineita
5. Il potenziale di mercato basato sulla genealogia
6. Raccomandazioni specifiche per l'addestramento e la carriera agonistica

Rispondi sempre in italiano, con un tono tecnico ma comprensibile. Struttura l'analisi in sezioni chiare con titoli.`;

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

/**
 * Verifica se la chiave API di Google Gemini e configurata.
 * @returns true se GOOGLE_GEMINI_API_KEY e presente e non vuota
 */
export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GOOGLE_GEMINI_API_KEY);
}
