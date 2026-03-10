// =============================================================================
// WesternItalia — Centralized Query Functions
// =============================================================================
//
// Ogni funzione interroga Supabase se le variabili d'ambiente sono configurate,
// altrimenti restituisce i dati mock da lib/data/*.
//
// =============================================================================

import { supabase } from "./supabase";
import type {
  Event,
  Discipline,
  Horse,
  Rider,
  Brand,
  Ranch,
  MarketplaceListing,
  Restaurant,
  TravelDestination,
  CompetitionResult,
} from "./types";

// ---------------------------------------------------------------------------
// Helper: check if Supabase is configured
// ---------------------------------------------------------------------------
function isSupabaseConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_SUPABASE_URL;
}

// ---------------------------------------------------------------------------
// EVENTS
// ---------------------------------------------------------------------------
export async function getEvents(
  filters?: { discipline?: string; region?: string; type?: string }
): Promise<Event[]> {
  if (!isSupabaseConfigured()) {
    const { events } = await import("./data/events");
    let result = [...events];
    if (filters?.discipline)
      result = result.filter((e) => e.discipline === filters.discipline);
    if (filters?.region)
      result = result.filter((e) => e.region === filters.region);
    if (filters?.type)
      result = result.filter((e) => e.type === filters.type);
    return result;
  }

  let query = supabase.from("events").select("*");
  if (filters?.discipline) query = query.eq("discipline", filters.discipline);
  if (filters?.region) query = query.eq("region", filters.region);
  if (filters?.type) query = query.eq("type", filters.type);
  query = query.order("date", { ascending: true });

  const { data, error } = await query;
  if (error) {
    console.error("[getEvents]", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    date: row.date,
    endDate: row.end_date ?? undefined,
    location: row.location,
    region: row.region,
    type: row.type,
    discipline: row.discipline ?? undefined,
    description: row.description ?? undefined,
    imageUrl: row.image_url ?? undefined,
    link: row.link ?? undefined,
    lat: row.lat ?? undefined,
    lng: row.lng ?? undefined,
  }));
}

// ---------------------------------------------------------------------------
// DISCIPLINES
// ---------------------------------------------------------------------------
export async function getDisciplines(): Promise<Discipline[]> {
  if (!isSupabaseConfigured()) {
    const { disciplines } = await import("./data/disciplines");
    return disciplines;
  }

  const { data, error } = await supabase
    .from("disciplines")
    .select("*, discipline_glossary(term, definition)")
    .order("name");

  if (error) {
    console.error("[getDisciplines]", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    slug: row.slug,
    name: row.name,
    description: row.description,
    rules: row.rules ?? undefined,
    videoUrl: row.video_url ?? undefined,
    glossary: (row.discipline_glossary ?? []).map(
      (g: { term: string; definition: string }) => ({
        term: g.term,
        definition: g.definition,
      })
    ),
  }));
}

export async function getDisciplineBySlug(
  slug: string
): Promise<Discipline | null> {
  if (!isSupabaseConfigured()) {
    const { disciplines } = await import("./data/disciplines");
    return disciplines.find((d) => d.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("disciplines")
    .select("*, discipline_glossary(term, definition)")
    .eq("slug", slug)
    .single();

  if (error || !data) {
    if (error && error.code !== "PGRST116") {
      console.error("[getDisciplineBySlug]", error.message);
    }
    return null;
  }

  return {
    slug: data.slug,
    name: data.name,
    description: data.description,
    rules: data.rules ?? undefined,
    videoUrl: data.video_url ?? undefined,
    glossary: (data.discipline_glossary ?? []).map(
      (g: { term: string; definition: string }) => ({
        term: g.term,
        definition: g.definition,
      })
    ),
  };
}

// ---------------------------------------------------------------------------
// HORSES
// ---------------------------------------------------------------------------
export async function getHorses(
  filters?: {
    discipline?: string;
    sex?: string;
    minAge?: number;
    maxAge?: number;
  }
): Promise<Horse[]> {
  if (!isSupabaseConfigured()) {
    const { horses } = await import("./data/horses");
    let result = [...horses];
    if (filters?.discipline)
      result = result.filter((h) =>
        h.disciplines.includes(filters.discipline!)
      );
    if (filters?.sex)
      result = result.filter((h) => h.sex === filters.sex);
    if (filters?.minAge) {
      const maxBirthYear = new Date().getFullYear() - filters.minAge;
      result = result.filter((h) => h.birthYear <= maxBirthYear);
    }
    if (filters?.maxAge) {
      const minBirthYear = new Date().getFullYear() - filters.maxAge;
      result = result.filter((h) => h.birthYear >= minBirthYear);
    }
    return result;
  }

  // Build query with joins
  let query = supabase
    .from("horses")
    .select(
      "*, horse_disciplines(discipline_slug), horse_badges(badge), competition_results(event_name, date, discipline, placement, score, location)"
    );

  if (filters?.sex) query = query.eq("sex", filters.sex);
  if (filters?.minAge) {
    const maxBirthYear = new Date().getFullYear() - filters.minAge;
    query = query.lte("birth_year", maxBirthYear);
  }
  if (filters?.maxAge) {
    const minBirthYear = new Date().getFullYear() - filters.maxAge;
    query = query.gte("birth_year", minBirthYear);
  }

  query = query.order("name");

  const { data, error } = await query;
  if (error) {
    console.error("[getHorses]", error.message);
    return [];
  }

  let horses = (data ?? []).map((row) => mapHorseRow(row));

  // Filter by discipline after fetching (needs junction table data)
  if (filters?.discipline) {
    horses = horses.filter((h) => h.disciplines.includes(filters.discipline!));
  }

  return horses;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapHorseRow(row: any): Horse {
  return {
    id: row.id,
    name: row.name,
    sex: row.sex,
    birthYear: row.birth_year,
    color: row.color,
    microchip: row.microchip ?? undefined,
    sire: row.sire ?? undefined,
    dam: row.dam ?? undefined,
    owner: row.owner ?? undefined,
    breeder: row.breeder ?? undefined,
    trainer: row.trainer ?? undefined,
    disciplines: (row.horse_disciplines ?? []).map(
      (hd: { discipline_slug: string }) => hd.discipline_slug
    ),
    results: (row.competition_results ?? []).map(
      (r: {
        event_name: string;
        date: string;
        discipline: string;
        placement: number;
        score: number | null;
        location: string;
      }): CompetitionResult => ({
        eventName: r.event_name,
        date: r.date,
        discipline: r.discipline,
        placement: r.placement,
        score: r.score ?? undefined,
        location: r.location,
      })
    ),
    imageUrl: row.image_url ?? undefined,
    badges: (row.horse_badges ?? []).map(
      (hb: { badge: string }) => hb.badge
    ),
    estimatedValue:
      row.estimated_value_min != null && row.estimated_value_max != null
        ? { min: row.estimated_value_min, max: row.estimated_value_max }
        : undefined,
  };
}

// ---------------------------------------------------------------------------
// RIDERS
// ---------------------------------------------------------------------------
export async function getRiders(
  filters?: { discipline?: string }
): Promise<Rider[]> {
  if (!isSupabaseConfigured()) {
    const { riders } = await import("./data/riders");
    let result = [...riders];
    if (filters?.discipline) {
      result = result.filter((r) =>
        r.results.some((res) => res.discipline === filters.discipline)
      );
    }
    return result;
  }

  const { data, error } = await supabase
    .from("riders")
    .select(
      "*, rider_sponsors(sponsor), rider_horses(horse_id), rider_social_links(platform, url), competition_results(event_name, date, discipline, placement, score, location)"
    )
    .order("name");

  if (error) {
    console.error("[getRiders]", error.message);
    return [];
  }

  let riders = (data ?? []).map((row) => mapRiderRow(row));

  if (filters?.discipline) {
    riders = riders.filter((r) =>
      r.results.some((res) => res.discipline === filters.discipline)
    );
  }

  return riders;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRiderRow(row: any): Rider {
  return {
    id: row.id,
    name: row.name,
    bio: row.bio ?? undefined,
    imageUrl: row.image_url ?? undefined,
    region: row.region ?? undefined,
    sponsors: (row.rider_sponsors ?? []).map(
      (s: { sponsor: string }) => s.sponsor
    ),
    horses: (row.rider_horses ?? []).map(
      (rh: { horse_id: string }) => rh.horse_id
    ),
    results: (row.competition_results ?? []).map(
      (r: {
        event_name: string;
        date: string;
        discipline: string;
        placement: number;
        score: number | null;
        location: string;
      }): CompetitionResult => ({
        eventName: r.event_name,
        date: r.date,
        discipline: r.discipline,
        placement: r.placement,
        score: r.score ?? undefined,
        location: r.location,
      })
    ),
    socialLinks:
      row.rider_social_links && row.rider_social_links.length > 0
        ? row.rider_social_links.map(
            (sl: { platform: string; url: string }) => ({
              platform: sl.platform,
              url: sl.url,
            })
          )
        : undefined,
  };
}

// ---------------------------------------------------------------------------
// BRANDS
// ---------------------------------------------------------------------------
export async function getBrands(
  filters?: { category?: string }
): Promise<Brand[]> {
  if (!isSupabaseConfigured()) {
    const { brands } = await import("./data/brands");
    let result = [...brands];
    if (filters?.category)
      result = result.filter((b) => b.category === filters.category);
    return result;
  }

  let query = supabase
    .from("brands")
    .select("*, brand_stores(store)");
  if (filters?.category) query = query.eq("category", filters.category);
  query = query.order("name");

  const { data, error } = await query;
  if (error) {
    console.error("[getBrands]", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description,
    priceRange: row.price_range,
    whereToBy: (row.brand_stores ?? []).map(
      (bs: { store: string }) => bs.store
    ),
    rating: row.rating ?? undefined,
    imageUrl: row.image_url ?? undefined,
  }));
}

// ---------------------------------------------------------------------------
// RANCHES
// ---------------------------------------------------------------------------
export async function getRanches(
  filters?: { region?: string; discipline?: string; level?: string }
): Promise<Ranch[]> {
  if (!isSupabaseConfigured()) {
    const { ranches } = await import("./data/ranches");
    let result = [...ranches];
    if (filters?.region)
      result = result.filter((r) => r.region === filters.region);
    if (filters?.discipline)
      result = result.filter((r) =>
        r.disciplines.includes(filters.discipline!)
      );
    if (filters?.level)
      result = result.filter((r) =>
        r.level.includes(
          filters.level as "principiante" | "intermedio" | "avanzato"
        )
      );
    return result;
  }

  let query = supabase
    .from("ranches")
    .select(
      "*, ranch_disciplines(discipline_slug), ranch_levels(level), ranch_services(service), ranch_badges(badge)"
    );
  if (filters?.region) query = query.eq("region", filters.region);
  query = query.order("name");

  const { data, error } = await query;
  if (error) {
    console.error("[getRanches]", error.message);
    return [];
  }

  let ranches = (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    region: row.region,
    description: row.description,
    disciplines: (row.ranch_disciplines ?? []).map(
      (rd: { discipline_slug: string }) => rd.discipline_slug
    ),
    level: (row.ranch_levels ?? []).map(
      (rl: { level: string }) => rl.level
    ) as ("principiante" | "intermedio" | "avanzato")[],
    services: (row.ranch_services ?? []).map(
      (rs: { service: string }) => rs.service
    ),
    priceRange: row.price_range ?? undefined,
    imageUrl: row.image_url ?? undefined,
    lat: row.lat ?? undefined,
    lng: row.lng ?? undefined,
    rating: row.rating ?? undefined,
    badges: (row.ranch_badges ?? []).map(
      (rb: { badge: string }) => rb.badge
    ),
  }));

  if (filters?.discipline) {
    ranches = ranches.filter((r) =>
      r.disciplines.includes(filters.discipline!)
    );
  }
  if (filters?.level) {
    ranches = ranches.filter((r) =>
      r.level.includes(
        filters.level as "principiante" | "intermedio" | "avanzato"
      )
    );
  }

  return ranches;
}

// ---------------------------------------------------------------------------
// MARKETPLACE LISTINGS
// ---------------------------------------------------------------------------
export async function getMarketplaceListings(
  filters?: { type?: string; region?: string }
): Promise<MarketplaceListing[]> {
  if (!isSupabaseConfigured()) {
    // No mock data file for marketplace — return empty array
    return [];
  }

  let query = supabase
    .from("marketplace_listings")
    .select("*")
    .eq("is_active", true);
  if (filters?.type) query = query.eq("type", filters.type);
  if (filters?.region) query = query.eq("region", filters.region);
  query = query.order("created_at", { ascending: false });

  const { data, error } = await query;
  if (error) {
    console.error("[getMarketplaceListings]", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    type: row.type,
    title: row.title,
    description: row.description,
    price: row.price ?? undefined,
    location: row.location,
    region: row.region,
    discipline: row.discipline ?? undefined,
    contact: row.contact ?? undefined,
    imageUrl: row.image_url ?? undefined,
    createdAt: row.created_at,
  }));
}

// ---------------------------------------------------------------------------
// RESTAURANTS
// ---------------------------------------------------------------------------
export async function getRestaurants(
  filters?: { type?: string }
): Promise<Restaurant[]> {
  if (!isSupabaseConfigured()) {
    const { restaurants } = await import("./data/restaurants");
    let result = [...restaurants];
    if (filters?.type)
      result = result.filter((r) => r.type === filters.type);
    return result;
  }

  let query = supabase.from("restaurants").select("*");
  if (filters?.type) query = query.eq("type", filters.type);
  query = query.order("name");

  const { data, error } = await query;
  if (error) {
    console.error("[getRestaurants]", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    type: row.type,
    region: row.region,
    description: row.description,
    priceRange: row.price_range,
    lat: row.lat ?? undefined,
    lng: row.lng ?? undefined,
    rating: row.rating ?? undefined,
  }));
}

// ---------------------------------------------------------------------------
// TRAVEL DESTINATIONS
// ---------------------------------------------------------------------------
export async function getDestinations(
  filters?: { country?: string }
): Promise<TravelDestination[]> {
  if (!isSupabaseConfigured()) {
    const { destinations } = await import("./data/travel");
    let result = [...destinations];
    if (filters?.country)
      result = result.filter((d) => d.country === filters.country);
    return result;
  }

  let query = supabase
    .from("travel_destinations")
    .select("*, travel_highlights(highlight, sort_order)");
  if (filters?.country) query = query.eq("country", filters.country);
  query = query.order("name");

  const { data, error } = await query;
  if (error) {
    console.error("[getDestinations]", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    country: row.country,
    description: row.description,
    highlights: (row.travel_highlights ?? [])
      .sort(
        (a: { sort_order: number }, b: { sort_order: number }) =>
          a.sort_order - b.sort_order
      )
      .map((th: { highlight: string }) => th.highlight),
    budget: row.budget ?? undefined,
    bestSeason: row.best_season ?? undefined,
    imageUrl: row.image_url ?? undefined,
  }));
}
