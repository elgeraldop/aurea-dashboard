import type { AureaState } from '../types/aurea';

const SUPA_URL = 'https://rogdxrvsupqzgxfbkxsa.supabase.co';
const SUPA_KEY = 'sb_publishable_drx8ZB_3mD-W9lJbKT_JjQ_4t3HREZB';
const SUPA_ID = 'geraldo';

export type CloudSafeState = Omit<AureaState, 'apiKey'>;

export interface PullResult {
  data: Partial<CloudSafeState> | null;
  updatedAt?: string;
  ok: boolean;
  errorDetail?: string;
}

export interface PushResult {
  ok: boolean;
  errorDetail?: string;
}

/**
 * Supabase publishable keys (`sb_publishable_*`) are NOT JWTs.
 * Send ONLY the `apikey` header (never `Authorization: Bearer sb_publishable_*`,
 * which triggers 401 Invalid JWT on PostgREST).
 */
function buildHeaders(extra?: Record<string, string>): Record<string, string> {
  return {
    apikey: SUPA_KEY,
    ...extra,
  };
}

export async function pullCloudState(): Promise<PullResult> {
  try {
    const res = await fetch(
      `${SUPA_URL}/rest/v1/aurea_state?id=eq.${SUPA_ID}&select=data`,
      {
        method: 'GET',
        headers: buildHeaders({ Accept: 'application/json' }),
      }
    );

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      return {
        data: null,
        ok: false,
        errorDetail: `Supabase HTTP ${res.status}${body ? `: ${body.slice(0, 120)}` : ''}`,
      };
    }

    const rows = (await res.json()) as Array<{ data?: Partial<AureaState>; updated_at?: string }>;
    const row = rows?.[0];
    if (!row?.data) {
      return { data: null, ok: true };
    }

    // Never import apiKey from shared cloud payload
    const { apiKey: _ignored, ...safeData } = row.data;
    return {
      data: safeData,
      updatedAt: row.updated_at,
      ok: true,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Sin conexión';
    return {
      data: null,
      ok: false,
      errorDetail: `No se pudo contactar a Supabase (${msg}). Verifica internet o si el proyecto en Supabase está pausado.`,
    };
  }
}

export async function pushCloudState(state: AureaState): Promise<PushResult> {
  try {
    // SECURITY: Strip apiKey so Gemini credentials NEVER leave the user's browser
    const { apiKey: _stripped, ...cloudSafeData } = state;

    const doUpsert = async (includeUpdatedAt: boolean) => {
      const payload = includeUpdatedAt
        ? { id: SUPA_ID, data: cloudSafeData, updated_at: new Date().toISOString() }
        : { id: SUPA_ID, data: cloudSafeData };

      return fetch(`${SUPA_URL}/rest/v1/aurea_state`, {
        method: 'POST',
        headers: buildHeaders({
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates',
        }),
        body: JSON.stringify(payload),
      });
    };

    let res = await doUpsert(true);

    // Fallback if table does not have updated_at column
    if (res.status === 400) {
      res = await doUpsert(false);
    }

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      return {
        ok: false,
        errorDetail: `Supabase HTTP ${res.status}${body ? `: ${body.slice(0, 120)}` : ''}`,
      };
    }

    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Sin conexión';
    return {
      ok: false,
      errorDetail: `No se pudo subir a Supabase (${msg}). Verifica conexión o si el proyecto está activo en supabase.com.`,
    };
  }
}
