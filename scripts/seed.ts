// =============================================================================
// WesternItalia — Database Seed Script
// =============================================================================
//
// Popola il database Supabase con i dati mock da lib/data/*.
//
// Uso:
//   npx tsx scripts/seed.ts
//
// Requisiti:
//   - NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY in .env.local
//
// =============================================================================

import { createClient } from "@supabase/supabase-js";
import type { Database } from "../lib/supabase";

// Import mock data
import { disciplines } from "../lib/data/disciplines";
import { events } from "../lib/data/events";
import { horses } from "../lib/data/horses";
import { riders } from "../lib/data/riders";
import { brands } from "../lib/data/brands";
import { ranches } from "../lib/data/ranches";
import { restaurants } from "../lib/data/restaurants";
import { destinations } from "../lib/data/travel";

// ---------------------------------------------------------------------------
// Load environment variables (support dotenv if available)
// ---------------------------------------------------------------------------
async function loadEnv() {
  try {
    const dotenv = await import("dotenv");
    dotenv.config({ path: ".env.local" });
  } catch {
    // dotenv not installed — rely on process.env
  }
}

// ---------------------------------------------------------------------------
// Marketplace mock data (from app/marketplace/page.tsx)
// ---------------------------------------------------------------------------
const marketplaceListings = [
  {
    id: "ml-001",
    type: "cavallo" as const,
    title: "Smart Chic Olena — Quarter Horse Reining",
    description:
      "Castrone di 7 anni, figlio di Smart Chic Olena. Training avanzato in reining, punteggi oltre 70 in NRHA. Carattere docile, adatto anche a cavalieri intermedi. Visibile su appuntamento.",
    price: 25000,
    location: "Cremona",
    region: "Lombardia",
    discipline: "Reining",
    contact: "+39 333 1234567",
    created_at: "2026-03-01T00:00:00Z",
  },
  {
    id: "ml-002",
    type: "cavallo" as const,
    title: "Miss Dual Peppy — Giumenta Cutting",
    description:
      "Giumenta di 6 anni con record in gara di cutting regionale. Linea di sangue Dual Pep x Peptoboonsmal. AQHA registrata. Eccellente predisposizione al lavoro con il bestiame.",
    price: 18000,
    location: "Arezzo",
    region: "Toscana",
    discipline: "Cutting",
    contact: "+39 347 9876543",
    created_at: "2026-02-25T00:00:00Z",
  },
  {
    id: "ml-003",
    type: "cavallo" as const,
    title: "Whizard Jac — Stallone Prospect",
    description:
      "Puledro di 3 anni da Topsail Whiz. Inizio doma, mostra grande talento e atletismo. Ideale per chi cerca un progetto futurity. Radiografato, tutto in regola.",
    price: 12000,
    location: "Padova",
    region: "Veneto",
    discipline: "Reining",
    contact: "+39 340 5551234",
    created_at: "2026-03-05T00:00:00Z",
  },
  {
    id: "ml-004",
    type: "cavallo" as const,
    title: "Spark N Whiz — Quarter Horse Barrel",
    description:
      "Giumenta di 8 anni, esperta di barrel racing. Tempi competitivi a livello regionale. Molto veloce e reattiva. Perfetta per cavaliere esperto in speed event.",
    price: 15000,
    location: "Grosseto",
    region: "Toscana",
    discipline: "Barrel Racing",
    contact: "+39 320 6789012",
    created_at: "2026-02-18T00:00:00Z",
  },
  {
    id: "ml-005",
    type: "cavallo" as const,
    title: "Colonel Freckles Son — Trail Horse",
    description:
      "Castrone di 12 anni, perfetto cavallo da trail e passeggiata. Tranquillissimo, adatto a principianti e famiglie. AQHA registrato. Ferrato e vaccinato.",
    price: 8000,
    location: "Perugia",
    region: "Umbria",
    discipline: "Trail",
    contact: "+39 338 4443322",
    created_at: "2026-02-10T00:00:00Z",
  },
  {
    id: "ml-006",
    type: "cavallo" as const,
    title: "Lenas Sugarman — Working Cow Horse",
    description:
      "Castrone di 9 anni con esperienza in working cow horse e ranch sorting. Versatile e affidabile. Ottima bocca, collo morbido. Ideale per un cavaliere all-around.",
    price: 20000,
    location: "Brescia",
    region: "Lombardia",
    discipline: "Working Cow Horse",
    contact: "+39 335 7778899",
    created_at: "2026-03-07T00:00:00Z",
  },
  {
    id: "ml-007",
    type: "sella" as const,
    title: "Cactus Saddlery Reining Pro — Come Nuova",
    description:
      'Sella Cactus Saddlery da reining, taglia 16". Usata pochissimo, condizioni eccellenti. Albero in legno ricoperto, sedile in pelle scamosciata. Include cinghia e sottosella.',
    price: 3200,
    location: "Bologna",
    region: "Emilia-Romagna",
    contact: "+39 348 1112233",
    created_at: "2026-02-28T00:00:00Z",
  },
  {
    id: "ml-008",
    type: "attrezzatura" as const,
    title: "Set Completo Protezioni Classic Equine",
    description:
      "Set di 4 protezioni Classic Equine Legacy taglia media: due anteriori e due posteriori. Colore cioccolato. Usate una stagione, ottimo stato. Vendo per cambio taglia.",
    price: 180,
    location: "Verona",
    region: "Veneto",
    contact: "+39 342 5556677",
    created_at: "2026-03-02T00:00:00Z",
  },
  {
    id: "ml-009",
    type: "sella" as const,
    title: 'Circle Y Trail — Flex2 Tree 17"',
    description:
      "Sella Circle Y da trail con sistema Flex2 Tree. Molto comoda per lunghe passeggiate. Pelle lavorata con motivo floreale. Buone condizioni generali.",
    price: 1800,
    location: "Torino",
    region: "Piemonte",
    contact: "+39 331 8889900",
    created_at: "2026-02-15T00:00:00Z",
  },
  {
    id: "ml-010",
    type: "stallone" as const,
    title: "Gunners Special Nite — Monta 2026",
    description:
      "Stallone NRHA Money Earner, figlio di Gunner. Disponibile per la stagione di monta 2026. LFG garantita. Seme fresco e congelato disponibile. Contattare per informazioni e tariffe.",
    price: 1500,
    location: "Cremona",
    region: "Lombardia",
    discipline: "Reining",
    contact: "+39 333 2223344",
    created_at: "2026-01-15T00:00:00Z",
  },
  {
    id: "ml-011",
    type: "stallone" as const,
    title: "Dual Smart Rey — Monta Cutting",
    description:
      "Stallone con record in cutting: NCHA earner oltre $50.000. Linea di sangue Dual Rey x Smart Little Lena. Seme congelato disponibile per spedizione in tutta Italia.",
    price: 2000,
    location: "Arezzo",
    region: "Toscana",
    discipline: "Cutting",
    contact: "+39 347 6665544",
    created_at: "2026-02-01T00:00:00Z",
  },
  {
    id: "ml-012",
    type: "stallone" as const,
    title: "French Streaktovegas — Barrel Sire",
    description:
      "Stallone specializzato in speed event con prodotti vincenti in barrel racing. Disponibile per monta naturale e IA. Tariffe agevolate per giumente con record in gara.",
    price: 1200,
    location: "Roma",
    region: "Lazio",
    discipline: "Barrel Racing",
    contact: "+39 339 3334455",
    created_at: "2026-02-20T00:00:00Z",
  },
];

// ---------------------------------------------------------------------------
// Main seed function
// ---------------------------------------------------------------------------
async function seed() {
  await loadEnv();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    console.error(
      "Errore: NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY sono richiesti.\n" +
        "Configura queste variabili in .env.local prima di eseguire il seed."
    );
    process.exit(1);
  }

  const supabase = createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  console.log("=== WesternItalia Database Seed ===\n");

  // -----------------------------------------------------------------------
  // 1. DISCIPLINES
  // -----------------------------------------------------------------------
  console.log("1/10  Seeding disciplines...");
  const { error: discErr } = await supabase.from("disciplines").upsert(
    disciplines.map((d) => ({
      slug: d.slug,
      name: d.name,
      description: d.description,
      rules: d.rules ?? null,
      video_url: d.videoUrl ?? null,
    })),
    { onConflict: "slug" }
  );
  if (discErr) throw new Error(`disciplines: ${discErr.message}`);

  // Glossary: delete existing then insert fresh
  console.log("       Seeding discipline_glossary...");
  const glossaryRows: { discipline_slug: string; term: string; definition: string }[] = [];
  for (const d of disciplines) {
    if (d.glossary) {
      for (const g of d.glossary) {
        glossaryRows.push({
          discipline_slug: d.slug,
          term: g.term,
          definition: g.definition,
        });
      }
    }
  }
  // Delete existing glossary entries for these disciplines
  const disciplineSlugs = disciplines.map((d) => d.slug);
  await supabase
    .from("discipline_glossary")
    .delete()
    .in("discipline_slug", disciplineSlugs);
  if (glossaryRows.length > 0) {
    const { error: glossErr } = await supabase
      .from("discipline_glossary")
      .insert(glossaryRows);
    if (glossErr) throw new Error(`discipline_glossary: ${glossErr.message}`);
  }
  console.log(`       ${disciplines.length} disciplines, ${glossaryRows.length} glossary terms`);

  // -----------------------------------------------------------------------
  // 2. EVENTS
  // -----------------------------------------------------------------------
  console.log("2/10  Seeding events...");
  const { error: evtErr } = await supabase.from("events").upsert(
    events.map((e) => ({
      id: e.id,
      title: e.title,
      date: e.date,
      end_date: e.endDate ?? null,
      location: e.location,
      region: e.region,
      type: e.type,
      discipline: e.discipline ?? null,
      description: e.description ?? null,
      image_url: e.imageUrl ?? null,
      link: e.link ?? null,
      lat: e.lat ?? null,
      lng: e.lng ?? null,
    })),
    { onConflict: "id" }
  );
  if (evtErr) throw new Error(`events: ${evtErr.message}`);
  console.log(`       ${events.length} events`);

  // -----------------------------------------------------------------------
  // 3. HORSES
  // -----------------------------------------------------------------------
  console.log("3/10  Seeding horses...");
  const { error: horseErr } = await supabase.from("horses").upsert(
    horses.map((h) => ({
      id: h.id,
      name: h.name,
      sex: h.sex,
      birth_year: h.birthYear,
      color: h.color,
      microchip: h.microchip ?? null,
      sire: h.sire ?? null,
      dam: h.dam ?? null,
      owner: h.owner ?? null,
      breeder: h.breeder ?? null,
      trainer: h.trainer ?? null,
      image_url: h.imageUrl ?? null,
      estimated_value_min: h.estimatedValue?.min ?? null,
      estimated_value_max: h.estimatedValue?.max ?? null,
    })),
    { onConflict: "id" }
  );
  if (horseErr) throw new Error(`horses: ${horseErr.message}`);

  // Horse disciplines (junction)
  console.log("       Seeding horse_disciplines...");
  const horseDiscRows: { horse_id: string; discipline_slug: string }[] = [];
  for (const h of horses) {
    for (const d of h.disciplines) {
      horseDiscRows.push({ horse_id: h.id, discipline_slug: d });
    }
  }
  const horseIds = horses.map((h) => h.id);
  await supabase.from("horse_disciplines").delete().in("horse_id", horseIds);
  if (horseDiscRows.length > 0) {
    const { error: hdErr } = await supabase
      .from("horse_disciplines")
      .insert(horseDiscRows);
    if (hdErr) throw new Error(`horse_disciplines: ${hdErr.message}`);
  }

  // Horse badges
  console.log("       Seeding horse_badges...");
  const horseBadgeRows: { horse_id: string; badge: string }[] = [];
  for (const h of horses) {
    for (const b of h.badges) {
      horseBadgeRows.push({ horse_id: h.id, badge: b });
    }
  }
  await supabase.from("horse_badges").delete().in("horse_id", horseIds);
  if (horseBadgeRows.length > 0) {
    const { error: hbErr } = await supabase
      .from("horse_badges")
      .insert(horseBadgeRows);
    if (hbErr) throw new Error(`horse_badges: ${hbErr.message}`);
  }
  console.log(`       ${horses.length} horses, ${horseDiscRows.length} discipline links, ${horseBadgeRows.length} badges`);

  // -----------------------------------------------------------------------
  // 4. RIDERS
  // -----------------------------------------------------------------------
  console.log("4/10  Seeding riders...");
  const { error: riderErr } = await supabase.from("riders").upsert(
    riders.map((r) => ({
      id: r.id,
      name: r.name,
      bio: r.bio ?? null,
      image_url: r.imageUrl ?? null,
      region: r.region ?? null,
    })),
    { onConflict: "id" }
  );
  if (riderErr) throw new Error(`riders: ${riderErr.message}`);

  // Rider sponsors
  console.log("       Seeding rider_sponsors...");
  const riderIds = riders.map((r) => r.id);
  const sponsorRows: { rider_id: string; sponsor: string }[] = [];
  for (const r of riders) {
    for (const s of r.sponsors) {
      sponsorRows.push({ rider_id: r.id, sponsor: s });
    }
  }
  await supabase.from("rider_sponsors").delete().in("rider_id", riderIds);
  if (sponsorRows.length > 0) {
    const { error: spErr } = await supabase
      .from("rider_sponsors")
      .insert(sponsorRows);
    if (spErr) throw new Error(`rider_sponsors: ${spErr.message}`);
  }

  // Rider horses (junction)
  console.log("       Seeding rider_horses...");
  const riderHorseRows: { rider_id: string; horse_id: string }[] = [];
  for (const r of riders) {
    for (const hId of r.horses) {
      riderHorseRows.push({ rider_id: r.id, horse_id: hId });
    }
  }
  await supabase.from("rider_horses").delete().in("rider_id", riderIds);
  if (riderHorseRows.length > 0) {
    const { error: rhErr } = await supabase
      .from("rider_horses")
      .insert(riderHorseRows);
    if (rhErr) throw new Error(`rider_horses: ${rhErr.message}`);
  }

  // Rider social links
  console.log("       Seeding rider_social_links...");
  const socialRows: { rider_id: string; platform: string; url: string }[] = [];
  for (const r of riders) {
    if (r.socialLinks) {
      for (const sl of r.socialLinks) {
        socialRows.push({
          rider_id: r.id,
          platform: sl.platform,
          url: sl.url,
        });
      }
    }
  }
  await supabase.from("rider_social_links").delete().in("rider_id", riderIds);
  if (socialRows.length > 0) {
    const { error: slErr } = await supabase
      .from("rider_social_links")
      .insert(socialRows);
    if (slErr) throw new Error(`rider_social_links: ${slErr.message}`);
  }
  console.log(
    `       ${riders.length} riders, ${sponsorRows.length} sponsors, ` +
      `${riderHorseRows.length} horse links, ${socialRows.length} social links`
  );

  // -----------------------------------------------------------------------
  // 5. COMPETITION RESULTS (for both horses and riders)
  // -----------------------------------------------------------------------
  console.log("5/10  Seeding competition_results...");

  // Delete existing results for these horses and riders
  await supabase.from("competition_results").delete().in("horse_id", horseIds);
  await supabase.from("competition_results").delete().in("rider_id", riderIds);

  const resultRows: {
    horse_id: string | null;
    rider_id: string | null;
    event_name: string;
    date: string;
    discipline: string;
    placement: number;
    score: number | null;
    location: string;
  }[] = [];

  // Build a lookup: horse results keyed by (eventName, date, discipline, location)
  // so we can match horse and rider results into a single row
  const resultKey = (r: {
    eventName: string;
    date: string;
    discipline: string;
    location: string;
  }) => `${r.eventName}|${r.date}|${r.discipline}|${r.location}`;

  // Map: key -> { horse_id, rider_id, ... }
  const resultMap = new Map<
    string,
    {
      horse_id: string | null;
      rider_id: string | null;
      event_name: string;
      date: string;
      discipline: string;
      placement: number;
      score: number | null;
      location: string;
    }
  >();

  // Insert horse results first
  for (const h of horses) {
    for (const r of h.results) {
      const key = `${resultKey(r)}|${r.placement}`;
      resultMap.set(key, {
        horse_id: h.id,
        rider_id: null,
        event_name: r.eventName,
        date: r.date,
        discipline: r.discipline,
        placement: r.placement,
        score: r.score ?? null,
        location: r.location,
      });
    }
  }

  // Try to merge rider results with existing horse results
  for (const rider of riders) {
    for (const r of rider.results) {
      const key = `${resultKey(r)}|${r.placement}`;
      const existing = resultMap.get(key);
      if (existing) {
        // Same result — attach rider
        existing.rider_id = rider.id;
      } else {
        // Rider-only result
        resultMap.set(key + `|rider-${rider.id}`, {
          horse_id: null,
          rider_id: rider.id,
          event_name: r.eventName,
          date: r.date,
          discipline: r.discipline,
          placement: r.placement,
          score: r.score ?? null,
          location: r.location,
        });
      }
    }
  }

  resultMap.forEach((row) => {
    resultRows.push(row);
  });

  if (resultRows.length > 0) {
    const { error: resErr } = await supabase
      .from("competition_results")
      .insert(resultRows);
    if (resErr) throw new Error(`competition_results: ${resErr.message}`);
  }
  console.log(`       ${resultRows.length} competition results`);

  // -----------------------------------------------------------------------
  // 6. BRANDS
  // -----------------------------------------------------------------------
  console.log("6/10  Seeding brands...");
  const { error: brandErr } = await supabase.from("brands").upsert(
    brands.map((b) => ({
      id: b.id,
      name: b.name,
      category: b.category,
      description: b.description,
      price_range: b.priceRange,
      rating: b.rating ?? null,
      image_url: b.imageUrl ?? null,
    })),
    { onConflict: "id" }
  );
  if (brandErr) throw new Error(`brands: ${brandErr.message}`);

  // Brand stores
  console.log("       Seeding brand_stores...");
  const brandIds = brands.map((b) => b.id);
  const storeRows: { brand_id: string; store: string }[] = [];
  for (const b of brands) {
    for (const s of b.whereToBy) {
      storeRows.push({ brand_id: b.id, store: s });
    }
  }
  await supabase.from("brand_stores").delete().in("brand_id", brandIds);
  if (storeRows.length > 0) {
    const { error: bsErr } = await supabase
      .from("brand_stores")
      .insert(storeRows);
    if (bsErr) throw new Error(`brand_stores: ${bsErr.message}`);
  }
  console.log(`       ${brands.length} brands, ${storeRows.length} stores`);

  // -----------------------------------------------------------------------
  // 7. RANCHES
  // -----------------------------------------------------------------------
  console.log("7/10  Seeding ranches...");
  const { error: ranchErr } = await supabase.from("ranches").upsert(
    ranches.map((r) => ({
      id: r.id,
      name: r.name,
      region: r.region,
      description: r.description,
      price_range: r.priceRange ?? null,
      image_url: r.imageUrl ?? null,
      lat: r.lat ?? null,
      lng: r.lng ?? null,
      rating: r.rating ?? null,
    })),
    { onConflict: "id" }
  );
  if (ranchErr) throw new Error(`ranches: ${ranchErr.message}`);

  const ranchIds = ranches.map((r) => r.id);

  // Ranch disciplines
  console.log("       Seeding ranch_disciplines...");
  const ranchDiscRows: { ranch_id: string; discipline_slug: string }[] = [];
  for (const r of ranches) {
    for (const d of r.disciplines) {
      ranchDiscRows.push({ ranch_id: r.id, discipline_slug: d });
    }
  }
  await supabase.from("ranch_disciplines").delete().in("ranch_id", ranchIds);
  if (ranchDiscRows.length > 0) {
    const { error: rdErr } = await supabase
      .from("ranch_disciplines")
      .insert(ranchDiscRows);
    if (rdErr) throw new Error(`ranch_disciplines: ${rdErr.message}`);
  }

  // Ranch levels
  console.log("       Seeding ranch_levels...");
  const ranchLevelRows: {
    ranch_id: string;
    level: "principiante" | "intermedio" | "avanzato";
  }[] = [];
  for (const r of ranches) {
    for (const l of r.level) {
      ranchLevelRows.push({ ranch_id: r.id, level: l });
    }
  }
  await supabase.from("ranch_levels").delete().in("ranch_id", ranchIds);
  if (ranchLevelRows.length > 0) {
    const { error: rlErr } = await supabase
      .from("ranch_levels")
      .insert(ranchLevelRows);
    if (rlErr) throw new Error(`ranch_levels: ${rlErr.message}`);
  }

  // Ranch services
  console.log("       Seeding ranch_services...");
  const ranchServiceRows: { ranch_id: string; service: string }[] = [];
  for (const r of ranches) {
    for (const s of r.services) {
      ranchServiceRows.push({ ranch_id: r.id, service: s });
    }
  }
  await supabase.from("ranch_services").delete().in("ranch_id", ranchIds);
  if (ranchServiceRows.length > 0) {
    const { error: rsErr } = await supabase
      .from("ranch_services")
      .insert(ranchServiceRows);
    if (rsErr) throw new Error(`ranch_services: ${rsErr.message}`);
  }

  // Ranch badges
  console.log("       Seeding ranch_badges...");
  const ranchBadgeRows: { ranch_id: string; badge: string }[] = [];
  for (const r of ranches) {
    for (const b of r.badges) {
      ranchBadgeRows.push({ ranch_id: r.id, badge: b });
    }
  }
  await supabase.from("ranch_badges").delete().in("ranch_id", ranchIds);
  if (ranchBadgeRows.length > 0) {
    const { error: rbErr } = await supabase
      .from("ranch_badges")
      .insert(ranchBadgeRows);
    if (rbErr) throw new Error(`ranch_badges: ${rbErr.message}`);
  }
  console.log(
    `       ${ranches.length} ranches, ${ranchDiscRows.length} disciplines, ` +
      `${ranchLevelRows.length} levels, ${ranchServiceRows.length} services, ` +
      `${ranchBadgeRows.length} badges`
  );

  // -----------------------------------------------------------------------
  // 8. MARKETPLACE LISTINGS
  // -----------------------------------------------------------------------
  console.log("8/10  Seeding marketplace_listings...");
  const { error: mlErr } = await supabase.from("marketplace_listings").upsert(
    marketplaceListings.map((ml) => ({
      id: ml.id,
      type: ml.type,
      title: ml.title,
      description: ml.description,
      price: ml.price ?? null,
      location: ml.location,
      region: ml.region,
      discipline: ml.discipline ?? null,
      contact: ml.contact ?? null,
      is_active: true,
      created_at: ml.created_at,
    })),
    { onConflict: "id" }
  );
  if (mlErr) throw new Error(`marketplace_listings: ${mlErr.message}`);
  console.log(`       ${marketplaceListings.length} marketplace listings`);

  // -----------------------------------------------------------------------
  // 9. RESTAURANTS
  // -----------------------------------------------------------------------
  console.log("9/10  Seeding restaurants...");
  const { error: restErr } = await supabase.from("restaurants").upsert(
    restaurants.map((r) => ({
      id: r.id,
      name: r.name,
      type: r.type,
      region: r.region,
      description: r.description,
      price_range: r.priceRange,
      lat: r.lat ?? null,
      lng: r.lng ?? null,
      rating: r.rating ?? null,
    })),
    { onConflict: "id" }
  );
  if (restErr) throw new Error(`restaurants: ${restErr.message}`);
  console.log(`       ${restaurants.length} restaurants`);

  // -----------------------------------------------------------------------
  // 10. TRAVEL DESTINATIONS
  // -----------------------------------------------------------------------
  console.log("10/10 Seeding travel_destinations...");
  const { error: travErr } = await supabase
    .from("travel_destinations")
    .upsert(
      destinations.map((d) => ({
        id: d.id,
        name: d.name,
        country: d.country,
        description: d.description,
        budget: d.budget ?? null,
        best_season: d.bestSeason ?? null,
        image_url: d.imageUrl ?? null,
      })),
      { onConflict: "id" }
    );
  if (travErr) throw new Error(`travel_destinations: ${travErr.message}`);

  // Travel highlights
  console.log("       Seeding travel_highlights...");
  const destIds = destinations.map((d) => d.id);
  const highlightRows: {
    destination_id: string;
    highlight: string;
    sort_order: number;
  }[] = [];
  for (const d of destinations) {
    d.highlights.forEach((h, idx) => {
      highlightRows.push({
        destination_id: d.id,
        highlight: h,
        sort_order: idx,
      });
    });
  }
  await supabase
    .from("travel_highlights")
    .delete()
    .in("destination_id", destIds);
  if (highlightRows.length > 0) {
    const { error: thErr } = await supabase
      .from("travel_highlights")
      .insert(highlightRows);
    if (thErr) throw new Error(`travel_highlights: ${thErr.message}`);
  }
  console.log(
    `       ${destinations.length} destinations, ${highlightRows.length} highlights`
  );

  // -----------------------------------------------------------------------
  // Done
  // -----------------------------------------------------------------------
  console.log("\n=== Seed completato con successo! ===");
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------
seed().catch((err) => {
  console.error("\nErrore durante il seed:", err);
  process.exit(1);
});
