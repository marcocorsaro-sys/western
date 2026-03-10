// =============================================================================
// WesternItalia — Events API
// =============================================================================
//
// CRUD API per gli eventi del calendario western italiano.
//
// GET  /api/events?discipline=reining&region=Lombardia&type=competizione
// POST /api/events  { title, date, location, region, type, ... }
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const discipline = searchParams.get('discipline');
    const region = searchParams.get('region');
    const type = searchParams.get('type');

    let query = supabaseAdmin.from('events').select('*').order('date', { ascending: true });

    if (discipline) {
      query = query.eq('discipline', discipline);
    }

    if (region) {
      query = query.eq('region', region);
    }

    if (type) {
      query = query.eq('type', type);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Events API] Errore query:', error);
      return NextResponse.json(
        { error: 'Errore nel recupero degli eventi', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('[Events API] Errore GET:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { title, date, location, region, type, endDate, discipline, description, imageUrl, link, lat, lng } =
      body as {
        title?: string;
        date?: string;
        location?: string;
        region?: string;
        type?: string;
        endDate?: string;
        discipline?: string;
        description?: string;
        imageUrl?: string;
        link?: string;
        lat?: number;
        lng?: number;
      };

    // Validazione campi obbligatori
    const missingFields: string[] = [];
    if (!title) missingFields.push('title');
    if (!date) missingFields.push('date');
    if (!location) missingFields.push('location');
    if (!region) missingFields.push('region');
    if (!type) missingFields.push('type');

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

    // Validazione tipo evento
    const validTypes = ['competizione', 'fiera', 'clinic', 'spettacolo'];
    if (!validTypes.includes(type!)) {
      return NextResponse.json(
        {
          error: 'Tipo evento non valido',
          message: `Tipi validi: ${validTypes.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('events')
      .insert({
        id: `evt-${Date.now()}`,
        title: title!,
        date: date!,
        end_date: endDate || null,
        location: location!,
        region: region!,
        type: type!,
        discipline: discipline || null,
        description: description || null,
        image_url: imageUrl || null,
        link: link || null,
        lat: lat || null,
        lng: lng || null,
      })
      .select()
      .single();

    if (error) {
      console.error('[Events API] Errore inserimento:', error);
      return NextResponse.json(
        { error: 'Errore nella creazione dell\'evento', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('[Events API] Errore POST:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
