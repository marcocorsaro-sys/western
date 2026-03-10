// =============================================================================
// WesternItalia — Ranches API
// =============================================================================
//
// API di sola lettura per i ranch/centri ippici western.
//
// GET /api/ranches?region=Toscana&discipline=reining
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-server';
import type { Ranch } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const region = searchParams.get('region');
    const discipline = searchParams.get('discipline');

    let query = supabaseAdmin
      .from('ranches')
      .select(`
        *,
        ranch_disciplines ( discipline ),
        ranch_levels ( level ),
        ranch_services ( service ),
        ranch_badges ( badge )
      `)
      .order('name', { ascending: true });

    if (region) {
      query = query.eq('region', region);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Ranches API] Errore query:', error);
      return NextResponse.json(
        { error: 'Errore nel recupero dei ranch', details: error.message },
        { status: 500 }
      );
    }

    // Trasforma i dati nel formato Ranch
    const ranches: Ranch[] = (data || [])
      .map((row: Record<string, unknown>) => ({
        id: row.id as string,
        name: row.name as string,
        region: row.region as string,
        description: row.description as string,
        disciplines: Array.isArray(row.ranch_disciplines)
          ? (row.ranch_disciplines as { discipline: string }[]).map((d) => d.discipline)
          : [],
        level: Array.isArray(row.ranch_levels)
          ? (row.ranch_levels as { level: string }[]).map(
              (l) => l.level as 'principiante' | 'intermedio' | 'avanzato'
            )
          : [],
        services: Array.isArray(row.ranch_services)
          ? (row.ranch_services as { service: string }[]).map((s) => s.service)
          : [],
        priceRange: (row.price_range as string) || undefined,
        imageUrl: (row.image_url as string) || undefined,
        lat: (row.lat as number) || undefined,
        lng: (row.lng as number) || undefined,
        rating: (row.rating as number) || undefined,
        badges: Array.isArray(row.ranch_badges)
          ? (row.ranch_badges as { badge: string }[]).map((b) => b.badge)
          : [],
      }))
      .filter((ranch: Ranch) => {
        // Filtra per disciplina dopo il join se specificata
        if (discipline) {
          return ranch.disciplines.some(
            (d) => d.toLowerCase() === discipline.toLowerCase()
          );
        }
        return true;
      });

    return NextResponse.json(ranches);
  } catch (error) {
    console.error('[Ranches API] Errore GET:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
