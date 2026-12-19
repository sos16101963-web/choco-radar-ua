// src/app/api/lead/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { directusRequest, getAppSettings } from '@/lib/directus';

export async function GET() {
  const directusConfigured = Boolean(
    process.env.DIRECTUS_URL?.trim() && process.env.DIRECTUS_STATIC_TOKEN?.trim()
  );
  return NextResponse.json({
    status: 'ok',
    directusConfigured,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot anti-spam trap (existing forms send `hp`)
    if (body.hp && String(body.hp).trim() !== '') {
      return NextResponse.json({ ok: true, delivered: 'ignored' });
    }

    const contact = String(body.contact ?? '').trim().slice(0, 160);
    const type = String(body.type ?? 'b2c').trim().toLowerCase().slice(0, 32);

    if (!contact) {
      return NextResponse.json(
        { error: 'contact is required' },
        { status: 400 }
      );
    }

    const settings = await getAppSettings();

    const isB2B = type.includes('b2b') || type.includes('corporate');
    const isFreeBeta = settings.monetization_stage === 'BETA_FREE';
    const lead_price = isFreeBeta
      ? 0
      : isB2B
      ? settings.b2b_lead_price
      : settings.b2c_lead_price;

    const brandName = body.brand_name ?? body.brandName;
    const eventDate = body.event_date ?? body.eventDate;
    const sourcePage = body.source_page ?? body.sourcePage;

    const payload = {
      type,
      brand_name: brandName ? String(brandName).trim().slice(0, 200) : null,
      category: body.category ? String(body.category).trim().slice(0, 120) : null,
      plan: body.plan ? String(body.plan).trim().slice(0, 120) : null,
      city: body.city ? String(body.city).trim().slice(0, 120) : null,
      event_date: eventDate ? String(eventDate).trim().slice(0, 120) : null,
      link: body.link ? String(body.link).trim().slice(0, 255) : null,
      description: body.description ? String(body.description).trim() : null,
      contact,
      lang: body.lang ? String(body.lang).trim().slice(0, 8) : 'uk',
      source_page: sourcePage ? String(sourcePage).trim().slice(0, 200) : '/',
      status: 'new',
      lead_price,
      max_unlocks: settings.max_unlocks_per_tender,
      unlocks_count: 0,
    };

    const created = await directusRequest<{ id: string }>('/items/leads', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    return NextResponse.json({
      ok: true,
      id: created?.id ?? null,
      lead_price,
      monetization_stage: settings.monetization_stage,
    });
  } catch (err) {
    console.error('[api/lead] error:', err);
    return NextResponse.json(
      { error: 'Failed to save lead' },
      { status: 500 }
    );
  }
}
