// src/lib/directus.ts

const DIRECTUS_URL = (process.env.DIRECTUS_URL || '').replace(/\/+$/, '');
const DIRECTUS_TOKEN = process.env.DIRECTUS_STATIC_TOKEN || '';

export interface DirectusResponse<T> {
  data: T;
}

export interface AppSettings {
  id: number;
  monetization_stage: 'BETA_FREE' | 'PAID_LEADS' | 'FULL_HYBRID';
  b2c_lead_price: number;
  b2b_lead_price: number;
  max_unlocks_per_tender: number;
  iban_payment_info?: string | null;
}

export async function directusRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!DIRECTUS_URL || !DIRECTUS_TOKEN) {
    throw new Error('DIRECTUS_URL or DIRECTUS_STATIC_TOKEN is not configured');
  }

  const url = `${DIRECTUS_URL}${path.startsWith('/') ? path : `/${path}`}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${DIRECTUS_TOKEN}`,
      ...(options.headers || {}),
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    throw new Error(`Directus API ${res.status}: ${errorText || res.statusText}`);
  }

  const json = (await res.json()) as DirectusResponse<T>;
  return json.data;
}

export async function getAppSettings(): Promise<AppSettings> {
  try {
    const data = await directusRequest<AppSettings | AppSettings[]>(
      '/items/app_settings/1'
    );
    return Array.isArray(data) ? data[0] : data;
  } catch {
    // Безопасный фолбэк, если таблица временно недоступна
    return {
      id: 1,
      monetization_stage: 'BETA_FREE',
      b2c_lead_price: 65,
      b2b_lead_price: 500,
      max_unlocks_per_tender: 4,
    };
  }
}
