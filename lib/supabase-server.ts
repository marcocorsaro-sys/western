// =============================================================================
// WesternItalia — Supabase Server-Side Admin Client
// =============================================================================
//
// Client Supabase con la chiave di servizio (service_role) per operazioni
// server-side nelle API routes di Next.js. Questo client bypassa le
// Row Level Security (RLS) policies ed e destinato ESCLUSIVAMENTE
// all'uso lato server (API routes, server components).
//
// Variabili d'ambiente necessarie:
//   - NEXT_PUBLIC_SUPABASE_URL: URL del progetto Supabase
//   - SUPABASE_SERVICE_ROLE_KEY: Chiave service_role (MAI esporre al client)
//
// =============================================================================

import { createClient, SupabaseClient } from '@supabase/supabase-js';

let _supabaseAdmin: SupabaseClient | null = null;

/**
 * Client Supabase con permessi admin (service_role).
 * Usare SOLO nelle API routes e nei server components.
 * Inizializzazione lazy per evitare errori durante il build senza env vars.
 */
export const supabaseAdmin: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    if (!_supabaseAdmin) {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (!supabaseUrl || !supabaseServiceRoleKey) {
        console.warn(
          '[WesternItalia] Variabili Supabase server mancanti. ' +
            'Assicurati che NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY siano configurate.'
        );
        // Crea un client dummy che non crasherà in build
        _supabaseAdmin = createClient(
          'https://placeholder.supabase.co',
          'placeholder-key',
          { auth: { autoRefreshToken: false, persistSession: false } }
        );
      } else {
        _supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
          auth: { autoRefreshToken: false, persistSession: false },
        });
      }
    }
    return (_supabaseAdmin as unknown as Record<string, unknown>)[prop as string];
  },
});
