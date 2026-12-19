// src/app/api/analytics/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { directusRequest } from '@/lib/directus';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const maker_id = String(body.maker_id ?? body.makerId ?? '').trim().slice(0, 120);
    const event_type = String(body.event_type ?? body.eventType ?? body.type ?? '')
      .trim()
      .slice(0, 32);
    const category = body.category ? String(body.category).trim().slice(0, 120) : null;
    const city = body.city ? String(body.city).trim().slice(0, 120) : null;

    if (!maker_id || !event_type) {
      return NextResponse.json(
        { error: 'maker_id and event_type are required' },
        { status: 400 }
      );
    }

    const created = await directusRequest<{ id: number }>('/items/analytics_events', {
      method: 'POST',
      body: JSON.stringify({
        maker_id,
        event_type,
        category,
        city,
      }),
    });

    return NextResponse.json({ ok: true, id: created?.id ?? null });
  } catch (err) {
    console.error('[api/analytics] error:', err);
    return NextResponse.json(
      { error: 'Failed to record analytics event' },
      { status: 500 }
    );
  }
}
