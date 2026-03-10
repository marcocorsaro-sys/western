// =============================================================================
// WesternItalia — Supabase Client Setup
// =============================================================================
//
// Questo file configura il client Supabase per l'applicazione WesternItalia.
// Supabase viene utilizzato come backend per:
//   - Autenticazione utenti (email, Google OAuth)
//   - Database PostgreSQL (profili, forum, annunci, eventi)
//   - Storage per immagini (cavalli, profili, annunci)
//   - Real-time subscriptions (notifiche, chat community)
//
// Configurazione:
//   1. Crea un progetto su https://supabase.com
//   2. Copia l'URL del progetto e la chiave anon in .env.local
//   3. Esegui le migrazioni SQL per creare le tabelle necessarie
//
// Le variabili d'ambiente necessarie sono:
//   - NEXT_PUBLIC_SUPABASE_URL: URL del progetto Supabase
//   - NEXT_PUBLIC_SUPABASE_ANON_KEY: Chiave pubblica (anon) per il client
//
// =============================================================================

import { createClient } from "@supabase/supabase-js";

// ---------------------------------------------------------------------------
// Placeholder per il tipo Database generato da Supabase CLI
// ---------------------------------------------------------------------------
// Per generare i tipi automaticamente dal tuo schema:
//   npx supabase gen types typescript --project-id <ID_PROGETTO> > lib/database.types.ts
//
// Una volta generato, sostituisci questo placeholder con:
//   import type { Database } from "./database.types";
//
export type Database = {
  public: {
    Tables: {
      /** Profili utente della community */
      profiles: {
        Row: {
          id: string;
          username: string;
          full_name: string | null;
          avatar_url: string | null;
          region: string | null;
          specialty: string | null;
          horse_count: number;
          post_count: number;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          full_name?: string | null;
          avatar_url?: string | null;
          region?: string | null;
          specialty?: string | null;
          horse_count?: number;
          post_count?: number;
          created_at?: string;
        };
        Update: {
          username?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          region?: string | null;
          specialty?: string | null;
          horse_count?: number;
          post_count?: number;
        };
      };
      /** Discussioni del forum */
      forum_topics: {
        Row: {
          id: string;
          author_id: string;
          title: string;
          body: string;
          discipline: string | null;
          reply_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          author_id: string;
          title: string;
          body: string;
          discipline?: string | null;
        };
        Update: {
          title?: string;
          body?: string;
          discipline?: string | null;
        };
      };
      /** Annunci del marketplace */
      marketplace_listings: {
        Row: {
          id: string;
          seller_id: string;
          type: "cavallo" | "sella" | "attrezzatura" | "stallone";
          title: string;
          description: string;
          price: number | null;
          location: string;
          region: string;
          discipline: string | null;
          contact: string | null;
          image_urls: string[];
          created_at: string;
          is_active: boolean;
        };
        Insert: {
          seller_id: string;
          type: "cavallo" | "sella" | "attrezzatura" | "stallone";
          title: string;
          description: string;
          price?: number | null;
          location: string;
          region: string;
          discipline?: string | null;
          contact?: string | null;
          image_urls?: string[];
        };
        Update: {
          title?: string;
          description?: string;
          price?: number | null;
          is_active?: boolean;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};

// ---------------------------------------------------------------------------
// Recupera le variabili d'ambiente
// ---------------------------------------------------------------------------
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// In fase di sviluppo, avvisa se le variabili non sono configurate
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "[WesternItalia] Variabili Supabase mancanti. " +
      "Copia .env.local.example in .env.local e compila i valori."
  );
}

// ---------------------------------------------------------------------------
// Client Supabase singleton
// ---------------------------------------------------------------------------
// Utilizza il tipo Database per ottenere auto-completamento e type-safety
// su tutte le query (es. supabase.from("profiles").select("*"))
//
export const supabase = createClient<Database>(
  supabaseUrl ?? "",
  supabaseAnonKey ?? ""
);
