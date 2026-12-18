import 'server-only';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { DEFAULT_DETAILS, memoryStore, type Details, type EventRow, type MemoryData, type Member, type SantaStore } from './core';

type EvDb = { id: string; key_hash: string; details: Partial<Details>; headcount: number | null; auto_draw: boolean; drawn_at: string | null; draw_round: number; created_at: string };
type MemDb = { id: string; event_id: string; name: string; wish: string; wish_2027?: string; token: string; receiver_id: string | null; created_at: string };
const ev = (r: EvDb): EventRow => ({
  id: r.id, keyHash: r.key_hash, details: { ...DEFAULT_DETAILS, ...r.details }, headcount: r.headcount, autoDraw: r.auto_draw,
  drawnAt: r.drawn_at, drawRound: r.draw_round, createdAt: r.created_at,
});
const mem = (r: MemDb): Member => ({ id: r.id, eventId: r.event_id, name: r.name, wish: r.wish, wish2027: r.wish_2027 ?? '', token: r.token, receiverId: r.receiver_id, createdAt: r.created_at });

/** Production store: two service-role tables (migrations 20261211000000_xmas_santa, 20261214000000_xmas_wish_2027). */
function supabaseStore(): SantaStore {
  const db = supabaseAdmin();
  const must = <T>(r: { data: T; error: unknown }) => { if (r.error) throw r.error; return r.data; };
  return {
    async insertEvent(e) {
      must(await db.from('xmas_events').insert({ id: e.id, key_hash: e.keyHash, details: e.details, headcount: e.headcount, auto_draw: e.autoDraw }));
    },
    async eventById(id) { const d = must(await db.from('xmas_events').select('*').eq('id', id).maybeSingle()); return d ? ev(d as EvDb) : null; },
    async eventByKeyHash(h) { const d = must(await db.from('xmas_events').select('*').eq('key_hash', h).maybeSingle()); return d ? ev(d as EvDb) : null; },
    async updateDetails(id, details, headcount, autoDraw) {
      must(await db.from('xmas_events').update({ details, headcount, auto_draw: autoDraw }).eq('id', id));
    },
    async members(eventId) {
      return (must(await db.from('xmas_members').select('*').eq('event_id', eventId).order('created_at')) as MemDb[]).map(mem);
    },
    async insertMember(m) {
      const r = must(await db.rpc('xmas_join', { p_id: m.id, p_event: m.eventId, p_name: m.name, p_wish: m.wish, p_token: m.token })) as 'ok' | 'dup' | 'drawn';
      if (r === 'ok' && m.wish2027) {
        // Column from migration 20261214000000. If it is not applied yet the join still counts; log it loudly.
        const { error } = await db.from('xmas_members').update({ wish_2027: m.wish2027 }).eq('id', m.id);
        if (error) console.error('xmas: wish for 2027 not saved (is migration 20261214000000_xmas_wish_2027 applied?)', error);
      }
      return r;
    },
    async memberByToken(t) { const d = must(await db.from('xmas_members').select('*').eq('token', t).maybeSingle()); return d ? mem(d as MemDb) : null; },
    async updateWish(id, wish) { must(await db.from('xmas_members').update({ wish }).eq('id', id)); },
    async updateWish2027(id, w) { must(await db.from('xmas_members').update({ wish_2027: w }).eq('id', id)); },
    async deleteMember(eventId, id) {
      if (!/^[0-9a-f-]{36}$/.test(id)) return false;
      const d = must(await db.from('xmas_members').delete().eq('event_id', eventId).eq('id', id).select('id')) as unknown[];
      return d.length > 0;
    },
    async resetEvent(eventId) {
      // Members first: while drawn_at is still set nobody can join in between, so the party really ends up empty.
      must(await db.from('xmas_members').delete().eq('event_id', eventId));
      must(await db.from('xmas_events').update({ drawn_at: null, draw_round: 0 }).eq('id', eventId));
    },
    async undoDraw(eventId) {
      // Receivers first: while drawn_at is still set nobody can join in between, so no half-cleared draw is ever open.
      must(await db.from('xmas_members').update({ receiver_id: null }).eq('event_id', eventId));
      must(await db.from('xmas_events').update({ drawn_at: null, draw_round: 0 }).eq('id', eventId));
    },
    async applyDraw(eventId, pairs, drawnAt, expect) {
      return !!must(await db.rpc('xmas_apply_draw', { p_event: eventId, p_pairs: pairs, p_drawn_at: drawnAt, p_expect: expect }));
    },
    async rateOk(key, max, windowS) {
      return !!must(await db.rpc('rate_hit', { p_key: 'xmas:' + key, max_hits: max, window_s: windowS }));
    },
  };
}

/** Local dev without Supabase (SANTA_STORE=file): one JSON file, read fresh per request (dev routes
 *  are separate bundles, so an in-memory copy would go stale). Never used on Vercel. */
function localFileStore(): SantaStore {
  const path = process.env.SANTA_FILE || join(tmpdir(), 'sanding-xmas', 'santa.json');
  let data: MemoryData = { events: [], members: [], hits: {} };
  if (existsSync(path)) { try { data = JSON.parse(readFileSync(path, 'utf8')); } catch { /* start fresh */ } }
  mkdirSync(dirname(path), { recursive: true });
  return memoryStore(data, (d) => writeFileSync(path, JSON.stringify(d, null, 1)));
}

export function santaStore(): SantaStore {
  if (process.env.SANTA_STORE === 'file' && process.env.VERCEL !== '1') return localFileStore();
  return supabaseStore();
}
