// "Which side are you from?" on RSVPs (combined majlis). One place for how the side is saved, shown and totalled,
// so the guest form, the dashboard list, the pax totals and the CSV export can't drift apart.

export type Side = 'groom' | 'bride' | '';
export const pickSide = (v: unknown): Side => (v === 'groom' || v === 'bride' ? v : '');

type RpcResult = { data: { id?: string; pax?: number; error?: string } | null; error: { code?: string; message?: string } | null };
export type Rpc = (fn: string, args: Record<string, unknown>) => PromiseLike<RpcResult>;

// Saves a guest reply. The side needs the p_side overload of submit_rsvp (migration 20261117000000_rsvp_side).
// If the database doesn't have it yet (PGRST202), the reply is still saved so the guest isn't blocked, but the side
// is lost: that used to happen silently, so the couple saw "—" for every guest. Now it is logged as an error.
export async function saveRsvp(rpc: Rpc, args: Record<string, unknown>, side: Side, log: (...a: unknown[]) => void = console.error) {
  let res = await rpc('submit_rsvp', side ? { ...args, p_side: side } : args);
  let sideLost = false;
  if (res.error && side && res.error.code === 'PGRST202') {
    log('[rsvp] submit_rsvp(p_side) is missing in the database: the guest picked a side but it was NOT saved. Run supabase/migrations/20261117000000_rsvp_side.sql, then: notify pgrst, \'reload schema\';', { slug: args.p_slug });
    sideLost = true;
    res = await rpc('submit_rsvp', args);
  }
  return { ...res, sideLost };
}

type Row = { attending: boolean; pax: number | null; side?: string | null };
export const sideLabel = (s?: string | null) => (s === 'groom' ? 'Groom’s side' : s === 'bride' ? 'Bride’s side' : '—');
export const sideCsv = (s?: string | null) => (s === 'groom' ? 'Groom' : s === 'bride' ? 'Bride' : '');
export const sidePax = (rows: Row[], s: Side) => rows.filter((r) => r.attending && r.side === s).reduce((n, r) => n + (r.pax || 0), 0);

// The couple sets or clears a guest's side from the dashboard (also for replies saved before the side was asked or kept).
// Returns the cleaned request, or an error message. side '' clears it.
export function parseSideUpdate(b: unknown): { rsvpId: string; side: Side } | { error: string } {
  const o = (b && typeof b === 'object' ? b : {}) as Record<string, unknown>;
  const rsvpId = String(o.rsvpId || '');
  if (!/^[0-9a-f-]{36}$/.test(rsvpId)) return { error: 'Reply not found.' };
  if (!['groom', 'bride', ''].includes(o.side as string)) return { error: 'Choose the groom’s side, the bride’s side or none.' };
  return { rsvpId, side: o.side as Side };
}

type UpdateResult = { data: { id: string; side: string }[] | null; error: { code?: string; message?: string } | null };
// Updates one reply of this card only: the order id is always part of the filter, so another card's reply can't be changed.
export async function setRsvpSide(update: (orderId: string, rsvpId: string, side: Side) => PromiseLike<UpdateResult>, orderId: string, rsvpId: string, side: Side) {
  const { data, error } = await update(orderId, rsvpId, side);
  if (error) {
    // 42703: the rsvps.side column doesn't exist yet (migration 20261117000000_rsvp_side not run).
    if (error.code === '42703' || /column .*side/i.test(error.message || '')) return { error: 'Guest sides can’t be saved yet. Please try again later.', status: 503, missingColumn: true };
    return { error: 'Could not save. Please try again.', status: 500 };
  }
  if (!data || !data.length) return { error: 'Reply not found.', status: 404 };
  return { side: (data[0].side || '') as Side };
}
