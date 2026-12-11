// RSVP side (groom's / bride's) from the guest form to the dashboard list, pax totals and CSV (bug 2026-12-11:
// every reply showed "—" and both totals were 0 because the side was dropped without a trace).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pickSide, saveRsvp, sideCsv, sideLabel, sidePax } from '../src/lib/rsvpSide.ts';

// A stand-in for submit_rsvp. withSide=false is a database where the rsvp_side migration never ran.
function fakeDb(withSide) {
  const rows = [];
  const rpc = async (fn, a) => {
    assert.equal(fn, 'submit_rsvp');
    if ('p_side' in a && !withSide) return { data: null, error: { code: 'PGRST202', message: 'Could not find the function' } };
    const row = { id: String(rows.length + 1), attending: a.p_attending, pax: a.p_attending ? a.p_pax : 0, note: a.p_note, side: withSide ? (a.p_side || '') : undefined };
    rows.push(row);
    return { data: { id: row.id, pax: row.pax }, error: null };
  };
  return { rows, rpc };
}
const args = (attending, pax) => ({ p_slug: 's', p_guest_token: '', p_name: 'G', p_phone: '0123456789', p_attending: attending, p_pax: pax, p_note: 'n', p_ip_hash: 'h' });

test('the side the guest picked reaches the list, the pax totals and the CSV', async () => {
  const db = fakeDb(true), log = [];
  await saveRsvp(db.rpc, args(true, 3), pickSide('groom'), (...m) => log.push(m));
  await saveRsvp(db.rpc, args(true, 2), pickSide('bride'), (...m) => log.push(m));
  await saveRsvp(db.rpc, args(true, 4), pickSide('groom'), (...m) => log.push(m));
  await saveRsvp(db.rpc, args(false, 0), pickSide('bride'), (...m) => log.push(m));
  assert.deepEqual(db.rows.map((r) => r.side), ['groom', 'bride', 'groom', 'bride']);
  assert.deepEqual(db.rows.map((r) => sideLabel(r.side)), ['Groom’s side', 'Bride’s side', 'Groom’s side', 'Bride’s side']);
  assert.equal(sidePax(db.rows, 'groom'), 7);
  assert.equal(sidePax(db.rows, 'bride'), 2); // a guest who can't attend adds no pax
  assert.deepEqual(db.rows.map((r) => sideCsv(r.side)), ['Groom', 'Bride', 'Groom', 'Bride']);
  assert.equal(log.length, 0);
});

test('without the migration the reply still saves, but the lost side is logged, not silent', async () => {
  const db = fakeDb(false), log = [];
  const res = await saveRsvp(db.rpc, args(true, 2), 'groom', (...m) => log.push(m));
  assert.equal(res.error, null);
  assert.equal(res.sideLost, true);
  assert.equal(db.rows.length, 1);
  assert.equal(log.length, 1);
  assert.match(String(log[0][0]), /rsvp_side/);
  assert.equal(sideLabel(db.rows[0].side), '—'); // exactly what the customer saw
});

test('no side picked: the older function is called and nothing is logged', async () => {
  const db = fakeDb(false), log = [];
  const res = await saveRsvp(db.rpc, args(true, 1), pickSide(''), (...m) => log.push(m));
  assert.equal(res.sideLost, false);
  assert.equal(log.length, 0);
});

test('only groom or bride is accepted as a side', () => {
  for (const v of ['groom', 'bride']) assert.equal(pickSide(v), v);
  for (const v of ['', 'Groom', 'both', null, undefined, 1]) assert.equal(pickSide(v), '');
  assert.equal(sideLabel(''), '—');
  assert.equal(sideCsv(null), '');
});

test('the guest form, the API route, the dashboard and the CSV all use the same side field', () => {
  const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.match(read('../../src/3d-render.js'), /<select id="r-side-\$\{uid\}" name="side"/);
  assert.match(read('../../src/3d-render.js'), /side:String\(fd\.get\('side'\)\|\|''\)/);
  assert.match(read('../src/app/api/i/[slug]/rsvp/route.ts'), /pickSide\(b\.side\)[\s\S]*saveRsvp\(/);
  assert.match(read('../src/app/dashboard/Dashboard.tsx'), /sideLabel\(r\.side\)/);
  assert.match(read('../src/app/api/orders/[id]/rsvps.csv/route.ts'), /sideCsv\(x\.side\)/);
  const mig = read('../supabase/migrations/20261117000000_rsvp_side.sql');
  assert.match(mig, /add column side text/);
  assert.match(mig, /p_ip_hash text, p_side text\)/);
});

// Dashboard "set side" (2026-12-11): the couple fixes or clears a guest's side, including old replies with no side.
import { parseSideUpdate, setRsvpSide } from '../src/lib/rsvpSide.ts';
const RID = '0b6f6a4e-1c1e-4c55-9b9e-5d0e7a3c2f11', OID = '9a1d2c3e-4f50-4a6b-8c7d-0e1f2a3b4c5d';

test('set side: only groom, bride or clear, and only a real reply id', () => {
  assert.deepEqual(parseSideUpdate({ rsvpId: RID, side: 'groom' }), { rsvpId: RID, side: 'groom' });
  assert.deepEqual(parseSideUpdate({ rsvpId: RID, side: '' }), { rsvpId: RID, side: '' });
  for (const b of [{ rsvpId: RID, side: 'both' }, { rsvpId: RID }, { rsvpId: 'x', side: 'bride' }, null, 'nope']) assert.ok('error' in parseSideUpdate(b));
});

test('set side on an old reply with no side updates the list, the totals and the CSV', async () => {
  const rows = [{ id: RID, order_id: OID, attending: true, pax: 4, side: '' }, { id: 'other', order_id: 'another-card', attending: true, pax: 9, side: '' }];
  const update = async (orderId, rsvpId, side) => {
    const hit = rows.filter((r) => r.order_id === orderId && r.id === rsvpId);
    hit.forEach((r) => { r.side = side; });
    return { data: hit.map((r) => ({ id: r.id, side: r.side })), error: null };
  };
  assert.deepEqual(await setRsvpSide(update, OID, RID, 'bride'), { side: 'bride' });
  const mine = rows.filter((r) => r.order_id === OID);
  assert.equal(sideLabel(mine[0].side), 'Bride’s side');
  assert.equal(sidePax(mine, 'bride'), 4);
  assert.equal(sideCsv(mine[0].side), 'Bride');
  assert.deepEqual(await setRsvpSide(update, OID, RID, ''), { side: '' });
  assert.equal(sidePax(mine, 'bride'), 0);
  // another card's reply can't be reached through this card
  assert.equal((await setRsvpSide(update, OID, 'other', 'groom')).status, 404);
  assert.equal(rows[1].side, '');
});

test('set side before the migration: a clear 503, not a crash', async () => {
  const res = await setRsvpSide(async () => ({ data: null, error: { code: '42703', message: 'column rsvps.side does not exist' } }), OID, RID, 'groom');
  assert.equal(res.status, 503);
  assert.equal(res.missingColumn, true);
});

test('the set-side route is owner only and same-origin, and family access stays read only in the dashboard', () => {
  const route = readFileSync(new URL('../src/app/api/orders/[id]/rsvp-side/route.ts', import.meta.url), 'utf8');
  assert.match(route, /sameOrigin\(req\)/);
  assert.match(route, /ownOrder\(/);
  assert.doesNotMatch(route, /readableOrder/);
  assert.match(route, /\.eq\('order_id', orderId\)\.eq\('id', rsvpId\)/);
  const dash = readFileSync(new URL('../src/app/dashboard/Dashboard.tsx', import.meta.url), 'utf8');
  assert.match(dash, /\{ro \? sideLabel\(r\.side\) : <select/);
});
