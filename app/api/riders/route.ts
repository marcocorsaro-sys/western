// =============================================================================
// WesternItalia — Riders API
// =============================================================================
//
// API di sola lettura per i cavalieri/rider registrati.
//
// GET /api/riders?region=Lombardia
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-server';
import type { Rider } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const region = searchParams.get('region');

    let query = supabaseAdmin
      .from('riders')
      .select(`
        *,
        rider_sponsors ( sponsor_name ),
        rider_horses ( horse_name ),
        rider_social_links ( platform, url ),
        competition_results ( event_name, date, discipline, placement, score, location )
      `)
      .order('name', { ascending: true });

    if (region) {
      query = query.eq('region', region);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Riders API] Errore query:', error);
      return NextResponse.json(
        { error: 'Errore nel recupero dei cavalieri', details: error.message },
        { status: 500 }
      );
    }

    // Trasforma i dati nel formato Rider
    const riders: Rider[] = (data || []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      name: row.name as string,
      bio: (row.bio as string) || undefined,
      imageUrl: (row.image_url as string) || undefined,
      region: (row.region as string) || undefined,
      sponsors: Array.isArray(row.rider_sponsors)
        ? (row.rider_sponsors as { sponsor_name: string }[]).map((s) => s.sponsor_name)
        : [],
      horses: Array.isArray(row.rider_horses)
        ? (row.rider_horses as { horse_name: string }[]).map((h) => h.horse_name)
        : [],
      results: Array.isArray(row.competition_results)
        ? (row.competition_results as Record<string, unknown>[]).map((r) => ({
            eventName: r.event_name as string,
            date: r.date as string,
            discipline: r.discipline as string,
            placement: r.placement as number,
            score: (r.score as number) || undefined,
            location: r.location as string,
          }))
        : [],
      socialLinks: Array.isArray(row.rider_social_links)
        ? (row.rider_social_links as { platform: string; url: string }[]).map((l) => ({
            platform: l.platform,
            url: l.url,
          }))
        : undefined,
    }));

    return NextResponse.json(riders);
  } catch (error) {
    console.error('[Riders API] Errore GET:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
