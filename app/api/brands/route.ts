// =============================================================================
// WesternItalia — Brands API
// =============================================================================
//
// API di sola lettura per i brand/marchi di attrezzatura western.
//
// GET /api/brands?category=selle
//
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-server';
import type { Brand } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    let query = supabaseAdmin
      .from('brands')
      .select(`
        *,
        brand_stores ( store_name )
      `)
      .order('name', { ascending: true });

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Brands API] Errore query:', error);
      return NextResponse.json(
        { error: 'Errore nel recupero dei brand', details: error.message },
        { status: 500 }
      );
    }

    // Trasforma i dati nel formato Brand
    const brands: Brand[] = (data || []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      name: row.name as string,
      category: row.category as string,
      description: row.description as string,
      priceRange: row.price_range as string,
      whereToBy: Array.isArray(row.brand_stores)
        ? (row.brand_stores as { store_name: string }[]).map((s) => s.store_name)
        : [],
      rating: (row.rating as number) || undefined,
      imageUrl: (row.image_url as string) || undefined,
    }));

    return NextResponse.json(brands);
  } catch (error) {
    console.error('[Brands API] Errore GET:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
