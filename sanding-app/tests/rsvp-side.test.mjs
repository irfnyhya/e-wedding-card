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
