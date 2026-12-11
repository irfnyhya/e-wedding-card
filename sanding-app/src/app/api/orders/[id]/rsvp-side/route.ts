import type { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { fail, json, ownOrder, sameOrigin } from '@/lib/api';
import { parseSideUpdate, setRsvpSide } from '@/lib/rsvpSide';

// POST { rsvpId, side: 'groom' | 'bride' | '' } -> the couple sets or clears one guest's side. Card owner only:
// family access is read only. Needs the rsvps.side column (migration 20261117000000_rsvp_side).
export async function POST(req: NextRequest, ctx: RouteContext<'/api/orders/[id]/rsvp-side'>) {
  if (!sameOrigin(req)) return fail('Bad origin.', 403);
  const r = await ownOrder((await ctx.params).id);
  if ('res' in r) return r.res;
  const p = parseSideUpdate(await req.json().catch(() => null));
  if ('error' in p) return fail(p.error);
  const admin = supabaseAdmin();
  const res = await setRsvpSide((orderId, rsvpId, side) => admin.from('rsvps').update({ side }).eq('order_id', orderId).eq('id', rsvpId).select('id, side'), r.order.id, p.rsvpId, p.side);
  if ('error' in res) {
    if (res.missingColumn) console.error('[rsvp-side] rsvps.side is missing: run supabase/migrations/20261117000000_rsvp_side.sql');
    return fail(res.error ?? 'Could not save. Please try again.', res.status ?? 500);
  }
  return json({ ok: true, side: res.side });
}
