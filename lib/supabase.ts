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
// Database type — matches supabase/schema.sql
// ---------------------------------------------------------------------------

export type Database = {
  public: {
    Tables: {
      // 1. DISCIPLINES
      disciplines: {
        Row: {
          slug: string;
          name: string;
          description: string;
          rules: string | null;
          video_url: string | null;
          created_at: string;
        };
        Insert: {
          slug: string;
          name: string;
          description: string;
          rules?: string | null;
          video_url?: string | null;
          created_at?: string;
        };
        Update: {
          slug?: string;
          name?: string;
          description?: string;
          rules?: string | null;
          video_url?: string | null;
        };
        Relationships: [];
      };

      discipline_glossary: {
        Row: {
          id: string;
          discipline_slug: string;
          term: string;
          definition: string;
        };
        Insert: {
          id?: string;
          discipline_slug: string;
          term: string;
          definition: string;
        };
        Update: {
          discipline_slug?: string;
          term?: string;
          definition?: string;
        };
        Relationships: [];
      };

      // 2. EVENTS
      events: {
        Row: {
          id: string;
          title: string;
          date: string;
          end_date: string | null;
          location: string;
          region: string;
          type: "competizione" | "fiera" | "clinic" | "spettacolo";
          discipline: string | null;
          description: string | null;
          image_url: string | null;
          link: string | null;
          lat: number | null;
          lng: number | null;
          created_at: string;
        };
        Insert: {
          id: string;
          title: string;
          date: string;
          end_date?: string | null;
          location: string;
          region: string;
          type: "competizione" | "fiera" | "clinic" | "spettacolo";
          discipline?: string | null;
          description?: string | null;
          image_url?: string | null;
          link?: string | null;
          lat?: number | null;
          lng?: number | null;
          created_at?: string;
        };
        Update: {
          title?: string;
          date?: string;
          end_date?: string | null;
          location?: string;
          region?: string;
          type?: "competizione" | "fiera" | "clinic" | "spettacolo";
          discipline?: string | null;
          description?: string | null;
          image_url?: string | null;
          link?: string | null;
          lat?: number | null;
          lng?: number | null;
        };
        Relationships: [];
      };

      // 3. HORSES
      horses: {
        Row: {
          id: string;
          name: string;
          sex: "stallone" | "castrone" | "giumenta";
          birth_year: number;
          color: string;
          microchip: string | null;
          sire: string | null;
          dam: string | null;
          owner: string | null;
          breeder: string | null;
          trainer: string | null;
          image_url: string | null;
          estimated_value_min: number | null;
          estimated_value_max: number | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          sex: "stallone" | "castrone" | "giumenta";
          birth_year: number;
          color: string;
          microchip?: string | null;
          sire?: string | null;
          dam?: string | null;
          owner?: string | null;
          breeder?: string | null;
          trainer?: string | null;
          image_url?: string | null;
          estimated_value_min?: number | null;
          estimated_value_max?: number | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          sex?: "stallone" | "castrone" | "giumenta";
          birth_year?: number;
          color?: string;
          microchip?: string | null;
          sire?: string | null;
          dam?: string | null;
          owner?: string | null;
          breeder?: string | null;
          trainer?: string | null;
          image_url?: string | null;
          estimated_value_min?: number | null;
          estimated_value_max?: number | null;
        };
        Relationships: [];
      };

      horse_disciplines: {
        Row: {
          horse_id: string;
          discipline_slug: string;
        };
        Insert: {
          horse_id: string;
          discipline_slug: string;
        };
        Update: {
          horse_id?: string;
          discipline_slug?: string;
        };
        Relationships: [];
      };

      horse_badges: {
        Row: {
          id: string;
          horse_id: string;
          badge: string;
        };
        Insert: {
          id?: string;
          horse_id: string;
          badge: string;
        };
        Update: {
          horse_id?: string;
          badge?: string;
        };
        Relationships: [];
      };

      // 4. RIDERS
      riders: {
        Row: {
          id: string;
          name: string;
          bio: string | null;
          image_url: string | null;
          region: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          bio?: string | null;
          image_url?: string | null;
          region?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          bio?: string | null;
          image_url?: string | null;
          region?: string | null;
        };
        Relationships: [];
      };

      rider_sponsors: {
        Row: {
          id: string;
          rider_id: string;
          sponsor: string;
        };
        Insert: {
          id?: string;
          rider_id: string;
          sponsor: string;
        };
        Update: {
          rider_id?: string;
          sponsor?: string;
        };
        Relationships: [];
      };

      rider_horses: {
        Row: {
          rider_id: string;
          horse_id: string;
        };
        Insert: {
          rider_id: string;
          horse_id: string;
        };
        Update: {
          rider_id?: string;
          horse_id?: string;
        };
        Relationships: [];
      };

      rider_social_links: {
        Row: {
          id: string;
          rider_id: string;
          platform: string;
          url: string;
        };
        Insert: {
          id?: string;
          rider_id: string;
          platform: string;
          url: string;
        };
        Update: {
          rider_id?: string;
          platform?: string;
          url?: string;
        };
        Relationships: [];
      };

      // 5. COMPETITION RESULTS
      competition_results: {
        Row: {
          id: string;
          horse_id: string | null;
          rider_id: string | null;
          event_name: string;
          date: string;
          discipline: string;
          placement: number;
          score: number | null;
          location: string;
        };
        Insert: {
          id?: string;
          horse_id?: string | null;
          rider_id?: string | null;
          event_name: string;
          date: string;
          discipline: string;
          placement: number;
          score?: number | null;
          location: string;
        };
        Update: {
          horse_id?: string | null;
          rider_id?: string | null;
          event_name?: string;
          date?: string;
          discipline?: string;
          placement?: number;
          score?: number | null;
          location?: string;
        };
        Relationships: [];
      };

      // 6. BRANDS
      brands: {
        Row: {
          id: string;
          name: string;
          category: string;
          description: string;
          price_range: string;
          rating: number | null;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          category: string;
          description: string;
          price_range: string;
          rating?: number | null;
          image_url?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          category?: string;
          description?: string;
          price_range?: string;
          rating?: number | null;
          image_url?: string | null;
        };
        Relationships: [];
      };

      brand_stores: {
        Row: {
          id: string;
          brand_id: string;
          store: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          store: string;
        };
        Update: {
          brand_id?: string;
          store?: string;
        };
        Relationships: [];
      };

      // 7. RANCHES
      ranches: {
        Row: {
          id: string;
          name: string;
          region: string;
          description: string;
          price_range: string | null;
          image_url: string | null;
          lat: number | null;
          lng: number | null;
          rating: number | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          region: string;
          description: string;
          price_range?: string | null;
          image_url?: string | null;
          lat?: number | null;
          lng?: number | null;
          rating?: number | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          region?: string;
          description?: string;
          price_range?: string | null;
          image_url?: string | null;
          lat?: number | null;
          lng?: number | null;
          rating?: number | null;
        };
        Relationships: [];
      };

      ranch_disciplines: {
        Row: {
          ranch_id: string;
          discipline_slug: string;
        };
        Insert: {
          ranch_id: string;
          discipline_slug: string;
        };
        Update: {
          ranch_id?: string;
          discipline_slug?: string;
        };
        Relationships: [];
      };

      ranch_levels: {
        Row: {
          id: string;
          ranch_id: string;
          level: "principiante" | "intermedio" | "avanzato";
        };
        Insert: {
          id?: string;
          ranch_id: string;
          level: "principiante" | "intermedio" | "avanzato";
        };
        Update: {
          ranch_id?: string;
          level?: "principiante" | "intermedio" | "avanzato";
        };
        Relationships: [];
      };

      ranch_services: {
        Row: {
          id: string;
          ranch_id: string;
          service: string;
        };
        Insert: {
          id?: string;
          ranch_id: string;
          service: string;
        };
        Update: {
          ranch_id?: string;
          service?: string;
        };
        Relationships: [];
      };

      ranch_badges: {
        Row: {
          id: string;
          ranch_id: string;
          badge: string;
        };
        Insert: {
          id?: string;
          ranch_id: string;
          badge: string;
        };
        Update: {
          ranch_id?: string;
          badge?: string;
        };
        Relationships: [];
      };

      // 8. MARKETPLACE LISTINGS
      marketplace_listings: {
        Row: {
          id: string;
          seller_id: string | null;
          type: "cavallo" | "sella" | "attrezzatura" | "stallone";
          title: string;
          description: string;
          price: number | null;
          location: string;
          region: string;
          discipline: string | null;
          contact: string | null;
          image_url: string | null;
          image_urls: string[];
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          seller_id?: string | null;
          type: "cavallo" | "sella" | "attrezzatura" | "stallone";
          title: string;
          description: string;
          price?: number | null;
          location: string;
          region: string;
          discipline?: string | null;
          contact?: string | null;
          image_url?: string | null;
          image_urls?: string[];
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          type?: "cavallo" | "sella" | "attrezzatura" | "stallone";
          title?: string;
          description?: string;
          price?: number | null;
          location?: string;
          region?: string;
          discipline?: string | null;
          contact?: string | null;
          image_url?: string | null;
          image_urls?: string[];
          is_active?: boolean;
        };
        Relationships: [];
      };

      // 9. RESTAURANTS
      restaurants: {
        Row: {
          id: string;
          name: string;
          type: string;
          region: string;
          description: string;
          price_range: string;
          lat: number | null;
          lng: number | null;
          rating: number | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          type: string;
          region: string;
          description: string;
          price_range: string;
          lat?: number | null;
          lng?: number | null;
          rating?: number | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          type?: string;
          region?: string;
          description?: string;
          price_range?: string;
          lat?: number | null;
          lng?: number | null;
          rating?: number | null;
        };
        Relationships: [];
      };

      // 10. TRAVEL DESTINATIONS
      travel_destinations: {
        Row: {
          id: string;
          name: string;
          country: string;
          description: string;
          budget: string | null;
          best_season: string | null;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          country: string;
          description: string;
          budget?: string | null;
          best_season?: string | null;
          image_url?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          country?: string;
          description?: string;
          budget?: string | null;
          best_season?: string | null;
          image_url?: string | null;
        };
        Relationships: [];
      };

      travel_highlights: {
        Row: {
          id: string;
          destination_id: string;
          highlight: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          destination_id: string;
          highlight: string;
          sort_order?: number;
        };
        Update: {
          destination_id?: string;
          highlight?: string;
          sort_order?: number;
        };
        Relationships: [];
      };

      // 11. PROFILES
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
          id?: string;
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
        Relationships: [];
      };

      // 12. FORUM TOPICS
      forum_topics: {
        Row: {
          id: string;
          author_id: string | null;
          title: string;
          body: string;
          discipline: string | null;
          reply_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_id?: string | null;
          title: string;
          body: string;
          discipline?: string | null;
          reply_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          body?: string;
          discipline?: string | null;
          reply_count?: number;
          updated_at?: string;
        };
        Relationships: [];
      };

      // 13. AI CHAT MESSAGES
      ai_chat_messages: {
        Row: {
          id: string;
          session_id: string;
          role: "user" | "assistant";
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          role: "user" | "assistant";
          content: string;
          created_at?: string;
        };
        Update: {
          session_id?: string;
          role?: "user" | "assistant";
          content?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};

// ---------------------------------------------------------------------------
// Client Supabase singleton (lazy per evitare errori in build senza env vars)
// ---------------------------------------------------------------------------
import { SupabaseClient } from "@supabase/supabase-js";

let _supabase: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient {
  if (!_supabase) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      console.warn(
        "[WesternItalia] Variabili Supabase mancanti. " +
          "Copia .env.local.example in .env.local e compila i valori."
      );
      _supabase = createClient(
        "https://placeholder.supabase.co",
        "placeholder-key"
      );
    } else {
      _supabase = createClient(supabaseUrl, supabaseAnonKey);
    }
  }
  return _supabase;
}

export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabaseClient() as unknown as Record<string, unknown>)[prop as string];
  },
});

// ---------------------------------------------------------------------------
// Helper: controlla se Supabase e configurato
// ---------------------------------------------------------------------------
export function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
