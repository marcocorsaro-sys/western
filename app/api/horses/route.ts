// =============================================================================
// WesternItalia — Horses API
// =============================================================================
//
// API per la gestione dei cavalli registrati.
//
// GET  /api/horses?discipline=reining&sex=stallone
// POST /api/horses  { name, sex, birthYear, color, ... }
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-server';
import type { Horse } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const discipline = searchParams.get('discipline');
    const sex = searchParams.get('sex');
    const owner = searchParams.get('owner');

    // Query principale con join sulle tabelle correlate
    let query = supabaseAdmin
      .from('horses')
      .select(`
        *,
        horse_disciplines ( discipline_slug ),
        horse_badges ( badge ),
        competition_results ( event_name, date, discipline, placement, score, location )
      `)
      .order('name', { ascending: true });

    if (sex) {
      query = query.eq('sex', sex);
    }

    if (owner) {
      query = query.eq('owner', owner);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Horses API] Errore query:', error);
      return NextResponse.json(
        { error: 'Errore nel recupero dei cavalli', details: error.message },
        { status: 500 }
      );
    }

    // Trasforma i dati nel formato Horse
    const horses: Horse[] = (data || [])
      .map((row: Record<string, unknown>) => ({
        id: row.id as string,
        name: row.name as string,
        sex: row.sex as Horse['sex'],
        birthYear: row.birth_year as number,
        color: row.color as string,
        microchip: (row.microchip as string) || undefined,
        sire: (row.sire as string) || undefined,
        dam: (row.dam as string) || undefined,
        owner: (row.owner as string) || undefined,
        breeder: (row.breeder as string) || undefined,
        trainer: (row.trainer as string) || undefined,
        disciplines: Array.isArray(row.horse_disciplines)
          ? (row.horse_disciplines as { discipline_slug: string }[]).map((d) => d.discipline_slug)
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
        imageUrl: (row.image_url as string) || undefined,
        badges: Array.isArray(row.horse_badges)
          ? (row.horse_badges as { badge: string }[]).map((b) => b.badge)
          : [],
        estimatedValue: row.estimated_value_min && row.estimated_value_max
          ? { min: row.estimated_value_min as number, max: row.estimated_value_max as number }
          : undefined,
      }))
      .filter((horse: Horse) => {
        // Filtra per disciplina dopo il join se specificata
        if (discipline) {
          return horse.disciplines.some(
            (d) => d.toLowerCase() === discipline.toLowerCase()
          );
        }
        return true;
      });

    return NextResponse.json(horses);
  } catch (error) {
    console.error('[Horses API] Errore GET:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      sex,
      birthYear,
      color,
      microchip,
      sire,
      dam,
      owner,
      breeder,
      trainer,
      disciplines,
      badges,
      imageUrl,
      estimatedValue,
    } = body as {
      name?: string;
      sex?: string;
      birthYear?: number;
      color?: string;
      microchip?: string;
      sire?: string;
      dam?: string;
      owner?: string;
      breeder?: string;
      trainer?: string;
      disciplines?: string[];
      badges?: string[];
      imageUrl?: string;
      estimatedValue?: { min: number; max: number };
    };

    // Validazione campi obbligatori
    const missingFields: string[] = [];
    if (!name) missingFields.push('name');
    if (!sex) missingFields.push('sex');
    if (!birthYear) missingFields.push('birthYear');
    if (!color) missingFields.push('color');

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          error: 'Campi obbligatori mancanti',
          missingFields,
          message: `I seguenti campi sono obbligatori: ${missingFields.join(', ')}`,
        },
        { status: 400 }
      );
    }

    // Validazione sesso
    const validSex = ['stallone', 'castrone', 'giumenta'];
    if (!validSex.includes(sex!)) {
      return NextResponse.json(
        {
          error: 'Sesso non valido',
          message: `Valori validi: ${validSex.join(', ')}`,
        },
        { status: 400 }
      );
    }

    // 1. Inserisci il cavallo
    const { data: horseData, error: horseError } = await supabaseAdmin
      .from('horses')
      .insert({
        id: `horse-${Date.now()}`,
        name: name!,
        sex: sex!,
        birth_year: birthYear!,
        color: color!,
        microchip: microchip || null,
        sire: sire || null,
        dam: dam || null,
        owner: owner || null,
        breeder: breeder || null,
        trainer: trainer || null,
        image_url: imageUrl || null,
        estimated_value_min: estimatedValue?.min || null,
        estimated_value_max: estimatedValue?.max || null,
      })
      .select()
      .single();

    if (horseError) {
      console.error('[Horses API] Errore inserimento cavallo:', horseError);
      return NextResponse.json(
        { error: 'Errore nella creazione del cavallo', details: horseError.message },
        { status: 500 }
      );
    }

    const horseId = horseData.id;

    // 2. Inserisci le discipline (se presenti)
    if (disciplines && disciplines.length > 0) {
      const disciplineRows = disciplines.map((d) => ({
        horse_id: horseId,
        discipline_slug: d,
      }));

      const { error: discError } = await supabaseAdmin
        .from('horse_disciplines')
        .insert(disciplineRows);

      if (discError) {
        console.error('[Horses API] Errore inserimento discipline:', discError);
        // Non fallire l'intera operazione, logga e continua
      }
    }

    // 3. Inserisci i badges (se presenti)
    if (badges && badges.length > 0) {
      const badgeRows = badges.map((badge) => ({
        horse_id: horseId,
        badge,
      }));

      const { error: badgeError } = await supabaseAdmin
        .from('horse_badges')
        .insert(badgeRows);

      if (badgeError) {
        console.error('[Horses API] Errore inserimento badges:', badgeError);
      }
    }

    return NextResponse.json(
      { ...horseData, disciplines: disciplines || [], badges: badges || [] },
      { status: 201 }
    );
  } catch (error) {
    console.error('[Horses API] Errore POST:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
