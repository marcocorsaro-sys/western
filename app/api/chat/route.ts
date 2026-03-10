// =============================================================================
// WesternItalia — Chatbot API (Streaming SSE)
// =============================================================================
//
// Endpoint per il chatbot assistente western riding.
// Utilizza Google Gemini per generare risposte in streaming (SSE).
// Salva opzionalmente i messaggi su Supabase (non bloccante).
//
// POST /api/chat
//   Body: { messages: { role: string, content: string }[], sessionId?: string }
//   Response: text/event-stream con chunks SSE
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { geminiModel, isGeminiConfigured, CHATBOT_SYSTEM_PROMPT } from '@/lib/gemini';
import { supabaseAdmin } from '@/lib/supabase-server';

// Helper: salva un messaggio chat su Supabase (fire-and-forget)
function saveChatMessage(sessionId: string, role: 'user' | 'assistant', content: string) {
  supabaseAdmin
    .from('ai_chat_messages')
    .insert({ session_id: sessionId, role, content })
    .then(
      () => {},
      (err: unknown) => {
        console.error(`[Chat API] Errore salvataggio messaggio ${role}:`, err);
      }
    );
}

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  // Verifica che Gemini sia configurato
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        error: 'Servizio AI non disponibile',
        message: 'La chiave API di Google Gemini non e configurata. Contatta l\'amministratore.',
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const { messages, sessionId } = body as {
      messages: { role: string; content: string }[];
      sessionId?: string;
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Il campo "messages" e obbligatorio e deve essere un array non vuoto.' },
        { status: 400 }
      );
    }

    // Costruisci la history per Gemini.
    // Il system prompt viene iniettato come primo scambio (user + model).
    const geminiHistory: { role: 'user' | 'model'; parts: { text: string }[] }[] = [
      {
        role: 'user',
        parts: [{ text: CHATBOT_SYSTEM_PROMPT }],
      },
      {
        role: 'model',
        parts: [
          {
            text: 'Capito! Sono WesternItalia AI, il tuo assistente esperto di monta western, Quarter Horse e la scena western italiana. Come posso aiutarti oggi?',
          },
        ],
      },
    ];

    // Aggiungi i messaggi della conversazione precedente (escluso l'ultimo, che sara il prompt corrente)
    const previousMessages = messages.slice(0, -1);
    for (const msg of previousMessages) {
      geminiHistory.push({
        role: msg.role === 'assistant' || msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      });
    }

    // L'ultimo messaggio e il prompt corrente dell'utente
    const currentMessage = messages[messages.length - 1];

    // Avvia la chat con history
    const chat = geminiModel.startChat({
      history: geminiHistory,
    });

    // Genera risposta in streaming
    const result = await chat.sendMessageStream(currentMessage.content);

    // Salva il messaggio utente su Supabase (non bloccante)
    if (sessionId) {
      saveChatMessage(sessionId, 'user', currentMessage.content);
    }

    // Crea lo stream SSE
    let fullResponse = '';

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();

        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              fullResponse += text;
              const data = JSON.stringify({ text });
              controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            }
          }

          // Segnale di fine stream
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();

          // Salva la risposta dell'assistente su Supabase (non bloccante)
          if (sessionId && fullResponse) {
            saveChatMessage(sessionId, 'assistant', fullResponse);
          }
        } catch (streamError) {
          console.error('[Chat API] Errore durante lo streaming:', streamError);
          const errorData = JSON.stringify({
            text: '\n\n[Errore: la generazione della risposta e stata interrotta. Riprova.]',
          });
          controller.enqueue(encoder.encode(`data: ${errorData}\n\n`));
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (error) {
    console.error('[Chat API] Errore:', error);
    return NextResponse.json(
      {
        error: 'Errore interno del server',
        message: 'Si e verificato un errore durante l\'elaborazione della richiesta.',
      },
      { status: 500 }
    );
  }
}
