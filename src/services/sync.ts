import type { AureaState } from '../types/aurea';

const SUPA_URL = 'https://rogdxrvsupqzgxfbkxsa.supabase.co';
const SUPA_KEY = 'sb_publishable_drx8ZB_3mD-W9lJbKT_JjQ_4t3HREZB';
const SUPA_ID = 'geraldo';

export type CloudSafeState = Omit<AureaState, 'apiKey'>;

export interface PullResult {
  data: Partial<CloudSafeState> | null;
  updatedAt?: string;
  ok: boolean;
}

export async function pullCloudState(): Promise<PullResult> {
  try {
    const res = await fetch(
      `${SUPA_URL}/rest/v1/aurea_state?id=eq.${SUPA_ID}&select=data,updated_at`,
      {
        headers: {
          apikey: SUPA_KEY,
          Authorization: `Bearer ${SUPA_KEY}`,
        },
      }
    );

    if (!res.ok) {
      return { data: null, ok: false };
    }

    const rows = (await res.json()) as Array<{ data?: Partial<AureaState>; updated_at?: string }>;
    const row = rows?.[0];
    if (!row?.data) {
      return { data: null, ok: true };
    }

    // Never trust or import apiKey from shared cloud payload
    const { apiKey: _ignored, ...safeData } = row.data;
    return {
      data: safeData,
      updatedAt: row.updated_at,
      ok: true,
    };
  } catch {
    return { data: null, ok: false };
  }
}

export async function pushCloudState(state: AureaState): Promise<boolean> {
  try {
    // SECURITY: Strip apiKey so Gemini credentials NEVER leave the user's browser
    const { apiKey: _stripped, ...cloudSafeData } = state;

    const res = await fetch(`${SUPA_URL}/rest/v1/aurea_state`, {
      method: 'POST',
      headers: {
        apikey: SUPA_KEY,
        Authorization: `Bearer ${SUPA_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        id: SUPA_ID,
        data: cloudSafeData,
        updated_at: new Date().toISOString(),
      }),
    });

    return res.ok;
  } catch {
    return false;
  }
}
