// =============================================================================
// WesternItalia — Marketplace API
// =============================================================================
//
// API per gli annunci del marketplace.
//
// GET  /api/marketplace?type=cavallo&region=Lombardia&discipline=reining
// POST /api/marketplace  { type, title, description, price, location, region, ... }
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const region = searchParams.get('region');
    const discipline = searchParams.get('discipline');

    // Query solo annunci attivi
    let query = supabaseAdmin
      .from('marketplace_listings')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (type) {
      query = query.eq('type', type);
    }

    if (region) {
      query = query.eq('region', region);
    }

    if (discipline) {
      query = query.eq('discipline', discipline);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Marketplace API] Errore query:', error);
      return NextResponse.json(
        { error: 'Errore nel recupero degli annunci', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('[Marketplace API] Errore GET:', error);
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
      sellerId,
      type,
      title,
      description,
      price,
      location,
      region,
      discipline,
      contact,
      imageUrls,
    } = body as {
      sellerId?: string;
      type?: string;
      title?: string;
      description?: string;
      price?: number;
      location?: string;
      region?: string;
      discipline?: string;
      contact?: string;
      imageUrls?: string[];
    };

    // Validazione campi obbligatori
    const missingFields: string[] = [];
    if (!sellerId) missingFields.push('sellerId');
    if (!type) missingFields.push('type');
    if (!title) missingFields.push('title');
    if (!description) missingFields.push('description');
    if (!location) missingFields.push('location');
    if (!region) missingFields.push('region');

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

    // Validazione tipo annuncio
    const validTypes = ['cavallo', 'sella', 'attrezzatura', 'stallone'];
    if (!validTypes.includes(type!)) {
      return NextResponse.json(
        {
          error: 'Tipo annuncio non valido',
          message: `Tipi validi: ${validTypes.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('marketplace_listings')
      .insert({
        seller_id: sellerId!,
        type: type!,
        title: title!,
        description: description!,
        price: price || null,
        location: location!,
        region: region!,
        discipline: discipline || null,
        contact: contact || null,
        image_urls: imageUrls || [],
      })
      .select()
      .single();

    if (error) {
      console.error('[Marketplace API] Errore inserimento:', error);
      return NextResponse.json(
        { error: 'Errore nella creazione dell\'annuncio', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('[Marketplace API] Errore POST:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
