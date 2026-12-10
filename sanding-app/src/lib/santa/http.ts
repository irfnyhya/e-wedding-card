import 'server-only';
import type { NextRequest } from 'next/server';
import { fail, ipHash, json, sameOrigin } from '@/lib/api';
import { SantaError } from './core';

const STATUS: Record<string, number> = { not_found: 404, rate: 429, drawn: 409, full: 409, deadline: 409, already_drawn: 409, dup: 409 };

/** Shared wrapper for the xmas routes: same-origin POST, JSON body, SantaError → { error: code }. */
export async function handle(req: NextRequest, fn: (body: Record<string, unknown>, ip: string) => Promise<unknown>) {
  if (!sameOrigin(req)) return fail('bad_origin', 403);
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail('bad_request');
  if ((body as Record<string, unknown>).website) return json({ ok: true }); // honeypot
  try {
    return json((await fn(body as Record<string, unknown>, ipHash(req))) ?? { ok: true });
  } catch (e) {
    if (e instanceof SantaError) return fail(e.code, STATUS[e.code] || 400);
    console.error(e);
    return fail('generic', 500);
  }
}
export { SantaError };
