// Christmas party card with a Secret Santa exchange (2026-12-11). A card type of its own: it shares
// nothing with the wedding cards (orders, rsvps, designs), so no saved wedding card can change.
//
// Who sees what:
//  - public card  /xmas/<id>         : event details and how many have joined. No names, no pairings.
//  - organiser    /xmas/o/<key>      : names, wishes and each person's private link. Never who drew whom.
//  - participant  /xmas/s/<token>    : their own receiver (name + wish + wish for 2027) once drawn. Nothing else.
//    The wish for 2027 is seen only by the person themselves and by their Santa; the organiser never gets it.
// The organiser key is stored only as a hash. Tokens are 32 random letters/digits (~190 bits).
//
// Server only (node:crypto). No other imports, so the node tests can load it directly.
import { createHash, randomBytes, randomInt } from 'node:crypto';

// ---------------------------------------------------------------- types
/** `sub` is an optional numbered list under the row (speakers in order, the games…); left out when empty */
export type ItineraryItem = { time: string; item: string; sub?: string[] };
export const MAX_ITIN_SUB = 12;
/** who a game is shown to when the card asks "Are you in Malaysia?": 'my' = guests at the venue, 'online' = online guests */
export type GameWho = 'all' | 'my' | 'online';
/** `who` is left out for 'all', so games saved before it existed mean everyone */
export type Game = { name: string; time: string; rules: string; bring: string; who?: GameWho };
export const MAX_GAMES = 6;
export type Details = {
  title: string; host: string; date: string; start: string; end: string;
  /** the party's times for online guests (askWhere cards), Malaysia time like start/end; '' = the same as start/end */
  startOnline: string; endOnline: string;
  /** show online guests every time in German time too (Europe/Berlin, summer time handled by the date) */
  deTime: boolean;
  venue: string; address: string; mapUrl: string; dress: string;
  itinerary: ItineraryItem[];
  /** the itinerary online guests see instead (askWhere cards); [] = the same one as everybody */
  itineraryOnline: ItineraryItem[];
  song: string; rsvpBy: string; budget: string; note: string;
  /** background music: a built-in carol, or the organiser's YouTube link played by a hidden player */
  music: boolean; musicYt: string;
  lang: 'en' | 'ms';
  /** the card's look, picked by the organiser; cards saved before designs existed are 'xmas' */
  design: Design;
  /** the party games, in order, filled in later by whoever has the organiser link; [] until then */
  games: Game[];
  /** ask guests "Are you in Malaysia?": yes shows the venue, no shows the online invitation (meeting link). Off on older cards. */
  askWhere: boolean;
  /** what the gift hint asks for: 'wish' = hint or wishlist (default), 'theme' = an interest or theme the Santa shops around */
  hintMode: 'wish' | 'theme';
  /** the gold script line above the forest (Christmas Eve design); '' = the default from the date (see endTitleOf) */
  endTitle: string;
  /** @deprecated single-game fields from before the list (commit 8b9e747); read once by gamesOf(), never written */
  gameName?: string; gameTime?: string; gameRules?: string; gameBring?: string;
  /** optional online meeting link (Meet, Teams, Zoom…), https only, shown on the card as a button */
  meetUrl: string;
};
export const DESIGNS = ['xmas', 'newyear', 'festive'] as const;
export type Design = (typeof DESIGNS)[number];
export type EventRow = {
  id: string; keyHash: string; details: Details; headcount: number | null; autoDraw: boolean;
  drawnAt: string | null; drawRound: number; createdAt: string;
};
export type Member = {
  id: string; eventId: string; name: string; wish: string;
  /** what they hope for in 2027; only they and their Santa see it ('' on members who joined before it existed) */
  wish2027: string;
  token: string;
  receiverId: string | null; createdAt: string;
};
export type Pair = { giverId: string; receiverId: string };

/** Storage the service runs on: Supabase in production, a JSON file or memory locally and in tests. */
export interface SantaStore {
  insertEvent(e: EventRow): Promise<void>;
  eventById(id: string): Promise<EventRow | null>;
  eventByKeyHash(hash: string): Promise<EventRow | null>;
  updateDetails(id: string, details: Details, headcount: number | null, autoDraw: boolean): Promise<void>;
  members(eventId: string): Promise<Member[]>;
  /** Adds a member unless the draw is done or the name is taken; returns why not. */
  insertMember(m: Member): Promise<'ok' | 'dup' | 'drawn'>;
  memberByToken(token: string): Promise<Member | null>;
  updateWish(memberId: string, wish: string): Promise<void>;
  updateWish2027(memberId: string, wish2027: string): Promise<void>;
  deleteMember(eventId: string, memberId: string): Promise<boolean>;
  /** Removes every member and undoes the draw, so the party starts again with nobody joined. */
  resetEvent(eventId: string): Promise<void>;
  /** Clears every receiver and the draw time; everyone who joined stays, and sign-ups open again. */
  undoDraw(eventId: string): Promise<void>;
  /** Writes all receivers and the draw time in one step, only if drawn_at still equals `expect`. */
  applyDraw(eventId: string, pairs: Pair[], drawnAt: string, expect: string | null): Promise<boolean>;
  /** Rate limit: true when this hit is allowed. */
  rateOk(key: string, max: number, windowS: number): Promise<boolean>;
}

// ---------------------------------------------------------------- the draw
/** Random integer in [0, n). Swappable in tests. */
export type Rng = (n: number) => number;
export const cryptoRng: Rng = (n) => randomInt(n);

/** Fisher-Yates shuffle with the given random source. Returns a new array. */
export function shuffle<T>(list: readonly T[], rng: Rng = cryptoRng): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = rng(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/**
 * One single cycle through everyone: shuffle, then each person gives to the next one, the last to the first.
 * So everyone gives exactly once, receives exactly once, nobody draws themselves, and there are no
 * closed little loops (A gives B, B gives A) unless there are only two people.
 */
export function drawCycle(ids: readonly string[], rng: Rng = cryptoRng): Pair[] {
  if (new Set(ids).size !== ids.length) throw new Error('duplicate ids');
  if (ids.length < 2) throw new Error('need at least 2 people');
  const order = shuffle(ids, rng);
  return order.map((giverId, i) => ({ giverId, receiverId: order[(i + 1) % order.length] }));
}

/** True when pairs are a valid exchange for exactly these ids (used by tests and as a guard before saving). */
export function isValidDraw(ids: readonly string[], pairs: readonly Pair[]): boolean {
  if (pairs.length !== ids.length || ids.length < 2) return false;
  const want = new Set(ids), givers = new Set<string>(), receivers = new Set<string>();
  for (const p of pairs) {
    if (!want.has(p.giverId) || !want.has(p.receiverId) || p.giverId === p.receiverId) return false;
    givers.add(p.giverId); receivers.add(p.receiverId);
  }
  return givers.size === ids.length && receivers.size === ids.length;
}

/** Length of the cycle that starts at the first giver; equals the group size for a single cycle. */
export function cycleLength(pairs: readonly Pair[]): number {
  if (!pairs.length) return 0;
  const next = new Map(pairs.map((p) => [p.giverId, p.receiverId]));
  const start = pairs[0].giverId; let cur = next.get(start)!, n = 1;
  while (cur !== start && n <= pairs.length) { cur = next.get(cur)!; n++; }
  return n;
}

// ---------------------------------------------------------------- secrets
// Letters and digits only: chat apps turn _x_ into italics and can cut a trailing - or _ off a link.
const B62 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const b62 = (n: number) => Array.from({ length: n }, () => B62[randomInt(62)]).join('');
export const newToken = () => b62(32);                         // ~190 bits
export const newKey = () => b62(32);
export const hashKey = (key: string) => createHash('sha256').update('xmas-org:' + key).digest('hex');
const ID_ABC = 'abcdefghjkmnpqrstuvwxyz23456789';
export const newEventId = () => Array.from({ length: 10 }, () => ID_ABC[randomInt(ID_ABC.length)]).join('');
export const newId = () => {
  const h = randomBytes(16).toString('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
};
export const TOKEN_RE = /^[A-Za-z0-9]{32}$/;
export const EVENT_ID_RE = /^[a-z0-9]{10}$/;

// ---------------------------------------------------------------- cleaning input
const str = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);
const oneLine = (v: unknown, max: number) => str(v, max).replace(/\s+/g, ' ');
const isoDate = (v: unknown) => { const s = str(v, 10); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''; };
const hhmm = (v: unknown) => { const s = str(v, 5); return /^([01]\d|2[0-3]):[0-5]\d$/.test(s) ? s : ''; };
/** https only: for the meeting link, a button guests tap */
const httpsUrl = (v: unknown) => { const s = str(v, 400); try { const u = new URL(s); return u.protocol === 'https:' && u.hostname.includes('.') ? u.toString() : ''; } catch { return ''; } };
const httpUrl = (v: unknown) => { const s = str(v, 400); try { const u = new URL(s); return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : ''; } catch { return ''; } };

/** Spotify or YouTube link → embeddable player URL, or '' for anything else. */
export function songEmbed(url: string): { kind: 'spotify' | 'youtube'; src: string } | null {
  let u: URL; try { u = new URL(url); } catch { return null; }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  if (host === 'open.spotify.com') {
    const m = u.pathname.match(/^\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]{10,40})/);
    return m ? { kind: 'spotify', src: `https://open.spotify.com/embed/${m[1]}/${m[2]}` } : null;
  }
  let vid = '';
  if (host === 'youtu.be') vid = u.pathname.slice(1);
  else if (host === 'youtube.com' || host === 'music.youtube.com') vid = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] ?? '');
  return /^[A-Za-z0-9_-]{6,20}$/.test(vid) ? { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${vid}` } : null;
}

/** Placeholders until the organiser fills in the real details. */
export const DEFAULT_DETAILS: Details = {
  title: 'Team Christmas Party', host: 'The organiser', date: '2027-01-07', start: '12:00', end: '15:00',
  venue: 'Simply Sandwiches TTDI', address: 'Taman Tun Dr Ismail, Kuala Lumpur',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Simply+Sandwiches+TTDI', dress: 'Festive smart casual: red, green or gold',
  itinerary: [
    { time: '12:00', item: 'Arrival' },
    { time: '12:15', item: 'Lunch' },
    { time: '13:15', item: 'Secret Santa gift exchange' },
    { time: '14:00', item: 'Games' },
    { time: '14:40', item: 'Prize giving' },
    { time: '15:00', item: 'Photos & goodbye' },
  ],
  song: '', rsvpBy: '2027-01-04', budget: 'RM30–50', note: '', music: true, musicYt: '', lang: 'en', design: 'xmas',
  games: [], itineraryOnline: [], startOnline: '', endOnline: '', deTime: false, meetUrl: '', askWhere: false, hintMode: 'wish', endTitle: '',
};

/** A YouTube watch / youtu.be / shorts / embed / music.youtube.com link with an 11-character video id. */
export const YT_MUSIC_RE = /^https:\/\/(?:www\.|m\.|music\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))[\w-]{11}/;

export function cleanDetails(raw: unknown, base: Details = DEFAULT_DETAILS): Details {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const pick = <K extends keyof Details>(k: K, f: (v: unknown) => Details[K]) => (k in r ? f(r[k]) : base[k]);
  const itin = (v: unknown): ItineraryItem[] => (Array.isArray(v) ? v : []).slice(0, 15)
    .map((x) => {
      const raw = (x as ItineraryItem)?.sub;
      const sub = (Array.isArray(raw) ? raw : []).map((s) => oneLine(s, 90)).filter(Boolean).slice(0, MAX_ITIN_SUB);
      return { time: oneLine((x as ItineraryItem)?.time, 20), item: oneLine((x as ItineraryItem)?.item, 90), ...(sub.length ? { sub } : {}) };
    })
    .filter((x) => x.time || x.item || x.sub);
  return {
    title: pick('title', (v) => oneLine(v, 80) || base.title), host: pick('host', (v) => oneLine(v, 80)),
    date: pick('date', isoDate), start: pick('start', hhmm), end: pick('end', hhmm),
    venue: pick('venue', (v) => oneLine(v, 120)), address: pick('address', (v) => str(v, 240)), mapUrl: pick('mapUrl', httpUrl),
    dress: pick('dress', (v) => oneLine(v, 120)), itinerary: pick('itinerary', itin),
    itineraryOnline: pick('itineraryOnline', itin) ?? [],
    startOnline: pick('startOnline', hhmm) ?? '', endOnline: pick('endOnline', hhmm) ?? '', deTime: pick('deTime', (v) => v === true) ?? false,
    song: pick('song', (v) => { const u = httpUrl(v); return u && songEmbed(u) ? u : ''; }),
    rsvpBy: pick('rsvpBy', isoDate), budget: pick('budget', (v) => oneLine(v, 40)), note: pick('note', (v) => str(v, 400)),
    music: pick('music', (v) => v !== false && v !== 'off'),
    musicYt: pick('musicYt', (v) => { const u = httpUrl(v); return u && YT_MUSIC_RE.test(u) ? u : ''; }),
    lang: pick('lang', (v) => (v === 'ms' ? 'ms' : 'en')),
    design: (DESIGNS as readonly unknown[]).includes(r.design) ? (r.design as Design) : base.design || 'xmas',
    // a list sent from the organiser page wins; otherwise keep what was saved (an old single game becomes game 1)
    games: 'games' in r ? cleanGames(r.games) : gamesOf(base),
    askWhere: pick('askWhere', (v) => v === true) ?? false,
    hintMode: pick('hintMode', (v) => (v === 'theme' ? 'theme' : 'wish')) ?? 'wish',
    endTitle: pick('endTitle', (v) => oneLine(v, 40)) ?? '',
    meetUrl: pick('meetUrl', httpsUrl) ?? '',
  };
}
const cleanGame = (x: unknown): Game => {
  const g = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>;
  const who = g.who === 'my' || g.who === 'online' ? { who: g.who as GameWho } : {};
  return { name: oneLine(g.name, 80), time: oneLine(g.time, 40), rules: str(g.rules, 800), bring: oneLine(g.bring, 160), ...who };
};
const cleanGames = (v: unknown): Game[] => (Array.isArray(v) ? v : []).slice(0, MAX_GAMES).map(cleanGame)
  .filter((g) => g.name || g.time || g.rules || g.bring);

/** The games of a card: the list, or the one game a card saved before the list existed, or none. */
export function gamesOf(d: Partial<Details>): Game[] {
  if (Array.isArray(d.games) && d.games.length) return d.games;
  const legacy = cleanGame({ name: d.gameName, time: d.gameTime, rules: d.gameRules, bring: d.gameBring });
  return legacy.name || legacy.time || legacy.rules || legacy.bring ? [legacy] : [];
}
/** Details as the pages get them: games always as a list, the old single-game fields gone. */
function viewDetails(d: Details): Details {
  const { gameName: _a, gameTime: _b, gameRules: _c, gameBring: _d, ...rest } = d; // eslint-disable-line @typescript-eslint/no-unused-vars
  return { ...rest, games: gamesOf(d) };
}
const cleanHeadcount = (v: unknown) => { const n = Math.floor(Number(v)); return Number.isFinite(n) && n >= 2 && n <= 200 ? n : null; };

/** Sign-ups close at the end of the RSVP day, Malaysia time (UTC+8, no DST). */
export function rsvpClosed(rsvpBy: string, now = new Date()) {
  if (!rsvpBy) return false;
  return now.getTime() > Date.parse(`${rsvpBy}T23:59:59+08:00`);
}

// ---------------------------------------------------------------- service
export class SantaError extends Error { code: string; constructor(code: string) { super(code); this.code = code; } }

/** What anyone with the public link may see. */
export async function publicView(store: SantaStore, id: string, now = new Date()) {
  if (!EVENT_ID_RE.test(id)) return null;
  const ev = await store.eventById(id); if (!ev) return null;
  const joined = (await store.members(id)).length;
  const full = ev.headcount != null && joined >= ev.headcount;
  return {
    id: ev.id, details: viewDetails(ev.details), joined, headcount: ev.headcount, drawn: !!ev.drawnAt,
    open: !ev.drawnAt && !full && !rsvpClosed(ev.details.rsvpBy, now),
    closedWhy: ev.drawnAt ? 'drawn' : full ? 'full' : rsvpClosed(ev.details.rsvpBy, now) ? 'deadline' : null,
  };
}

export async function createEvent(store: SantaStore, details?: unknown) {
  const key = newKey();
  const ev: EventRow = {
    id: newEventId(), keyHash: hashKey(key), details: cleanDetails(details), headcount: null, autoDraw: true,
    drawnAt: null, drawRound: 0, createdAt: new Date().toISOString(),
  };
  await store.insertEvent(ev);
  return { id: ev.id, key };
}

/** Joins the exchange. Returns the person's private token; runs the draw when the headcount is reached. */
export async function signup(store: SantaStore, id: string, input: { name?: unknown; wish?: unknown; wish2027?: unknown }, now = new Date()) {
  const view = await publicView(store, id, now);
  if (!view) throw new SantaError('not_found');
  if (!view.open) throw new SantaError(view.closedWhy || 'closed');
  const name = oneLine(input.name, 40);
  if (name.length < 2) throw new SantaError('name');
  const wish2027 = str(input.wish2027, 300);
  if (wish2027.length < 2) throw new SantaError('wish2027'); // everyone writes one
  const m: Member = { id: newId(), eventId: id, name, wish: str(input.wish, 300), wish2027, token: newToken(), receiverId: null, createdAt: now.toISOString() };
  const r = await store.insertMember(m);
  if (r === 'dup') throw new SantaError('dup');
  if (r === 'drawn') throw new SantaError('drawn');
  let drew = false;
  const ev = (await store.eventById(id))!;
  if (ev.autoDraw && ev.headcount != null && !ev.drawnAt) {
    const n = (await store.members(id)).length;
    if (n >= ev.headcount) drew = await runDraw(store, ev, null).then(() => true, () => false);
  }
  return { token: m.token, drew };
}

async function runDraw(store: SantaStore, ev: EventRow, expect: string | null) {
  const list = await store.members(ev.id);
  if (list.length < 2) throw new SantaError('too_few');
  const ids = list.map((m) => m.id);
  const pairs = drawCycle(ids);
  if (!isValidDraw(ids, pairs)) throw new SantaError('bad_draw'); // cannot happen; belt and braces
  const ok = await store.applyDraw(ev.id, pairs, new Date().toISOString(), expect);
  if (!ok) throw new SantaError('already_drawn');
}

async function organiserEvent(store: SantaStore, key: unknown) {
  const k = String(key || '');
  if (!TOKEN_RE.test(k)) throw new SantaError('not_found');
  const ev = await store.eventByKeyHash(hashKey(k));
  if (!ev) throw new SantaError('not_found');
  return ev;
}

/** The organiser's list: names, gift hints and private links. Deliberately no receivers and no wishes for 2027. */
export async function organiserView(store: SantaStore, key: unknown) {
  const ev = await organiserEvent(store, key);
  const list = await store.members(ev.id);
  return {
    id: ev.id, details: viewDetails(ev.details), headcount: ev.headcount, autoDraw: ev.autoDraw, drawnAt: ev.drawnAt, drawRound: ev.drawRound,
    members: list.map((m) => ({ id: m.id, name: m.name, wish: m.wish, token: m.token, createdAt: m.createdAt })),
  };
}

export async function saveDetails(store: SantaStore, key: unknown, body: { details?: unknown; headcount?: unknown; autoDraw?: unknown }) {
  const ev = await organiserEvent(store, key);
  const details = cleanDetails(body.details ?? {}, ev.details);
  const headcount = 'headcount' in body ? cleanHeadcount(body.headcount) : ev.headcount;
  const autoDraw = 'autoDraw' in body ? body.autoDraw !== false : ev.autoDraw;
  await store.updateDetails(ev.id, details, headcount, autoDraw);
  // Lowering the headcount to the number already in also triggers the draw.
  if (autoDraw && headcount != null && !ev.drawnAt && (await store.members(ev.id)).length >= headcount) {
    await runDraw(store, ev, null).catch(() => {});
  }
}

/** "Draw now". A second draw needs confirmRedraw; it reshuffles everyone, links stay the same. */
export async function organiserDraw(store: SantaStore, key: unknown, confirmRedraw = false) {
  const ev = await organiserEvent(store, key);
  if (ev.drawnAt && !confirmRedraw) throw new SantaError('already_drawn');
  await runDraw(store, ev, ev.drawnAt);
}

export async function removeMember(store: SantaStore, key: unknown, memberId: unknown) {
  const ev = await organiserEvent(store, key);
  if (ev.drawnAt) throw new SantaError('drawn'); // would break the cycle; redraw instead
  if (!(await store.deleteMember(ev.id, String(memberId || '')))) throw new SantaError('not_found');
}

/** "Reset": everyone who joined is removed (their links stop working) and the draw is undone. Party details stay. */
export async function resetSanta(store: SantaStore, key: unknown) {
  const ev = await organiserEvent(store, key);
  await store.resetEvent(ev.id);
}

/** "Undo the draw": the matches are cleared and sign-ups open again. Everyone who joined stays, with their hints and links. */
export async function undoDraw(store: SantaStore, key: unknown) {
  const ev = await organiserEvent(store, key);
  if (!ev.drawnAt) throw new SantaError('not_drawn');
  await store.undoDraw(ev.id);
}

/** A participant's own page: their receiver once drawn, and nothing about anyone else. */
export async function reveal(store: SantaStore, token: unknown) {
  const t = String(token || '');
  if (!TOKEN_RE.test(t)) return null;
  const me = await store.memberByToken(t); if (!me) return null;
  const ev = await store.eventById(me.eventId); if (!ev) return null;
  let receiver: { name: string; wish: string; wish2027: string } | null = null;
  if (ev.drawnAt && me.receiverId) {
    const r = (await store.members(ev.id)).find((m) => m.id === me.receiverId);
    if (r) receiver = { name: r.name, wish: r.wish, wish2027: r.wish2027 || '' };
  }
  const d = ev.details;
  return {
    me: { name: me.name, wish: me.wish, wish2027: me.wish2027 || '' }, receiver, drawn: !!ev.drawnAt, redrawn: ev.drawRound > 1,
    event: { id: ev.id, title: d.title, date: d.date, start: d.start, end: d.end, venue: d.venue, budget: d.budget, lang: d.lang, design: d.design || 'xmas', hintMode: (d.hintMode === 'theme' ? 'theme' : 'wish') as 'wish' | 'theme', endTitle: d.endTitle || '' },
  };
}

export async function updateMyWish(store: SantaStore, token: unknown, wish: unknown) {
  const t = String(token || '');
  if (!TOKEN_RE.test(t)) throw new SantaError('not_found');
  const me = await store.memberByToken(t); if (!me) throw new SantaError('not_found');
  await store.updateWish(me.id, str(wish, 300));
}

/** From their private page, before or after the draw. Clearing it is allowed; the join form is where it is required. */
export async function updateMyWish2027(store: SantaStore, token: unknown, wish2027: unknown) {
  const t = String(token || '');
  if (!TOKEN_RE.test(t)) throw new SantaError('not_found');
  const me = await store.memberByToken(t); if (!me) throw new SantaError('not_found');
  await store.updateWish2027(me.id, str(wish2027, 300));
}

// ---------------------------------------------------------------- in-memory store (tests, local dev)
export type MemoryData = { events: EventRow[]; members: Member[]; hits: Record<string, number[]> };
export function memoryStore(data: MemoryData = { events: [], members: [], hits: {} }, onChange?: (d: MemoryData) => void): SantaStore & { data: MemoryData } {
  const save = () => onChange?.(data);
  const clone = <T>(x: T): T => structuredClone(x);
  return {
    data,
    async insertEvent(e) { data.events.push(clone(e)); save(); },
    async eventById(id) { const e = data.events.find((x) => x.id === id); return e ? clone(e) : null; },
    async eventByKeyHash(h) { const e = data.events.find((x) => x.keyHash === h); return e ? clone(e) : null; },
    async updateDetails(id, details, headcount, autoDraw) {
      const e = data.events.find((x) => x.id === id); if (e) Object.assign(e, { details: clone(details), headcount, autoDraw }); save();
    },
    async members(eventId) {
      return clone(data.members.filter((m) => m.eventId === eventId).sort((a, b) => a.createdAt.localeCompare(b.createdAt)));
    },
    async insertMember(m) {
      const e = data.events.find((x) => x.id === m.eventId);
      if (!e || e.drawnAt) return 'drawn';
      if (data.members.some((x) => x.eventId === m.eventId && x.name.toLowerCase() === m.name.toLowerCase())) return 'dup';
      data.members.push(clone(m)); save(); return 'ok';
    },
    async memberByToken(t) { const m = data.members.find((x) => x.token === t); return m ? clone(m) : null; },
    async updateWish(id, wish) { const m = data.members.find((x) => x.id === id); if (m) m.wish = wish; save(); },
    async updateWish2027(id, w) { const m = data.members.find((x) => x.id === id); if (m) m.wish2027 = w; save(); },
    async deleteMember(eventId, id) {
      const i = data.members.findIndex((x) => x.eventId === eventId && x.id === id);
      if (i < 0) return false; data.members.splice(i, 1); save(); return true;
    },
    async resetEvent(eventId) {
      data.members = data.members.filter((m) => m.eventId !== eventId);
      const e = data.events.find((x) => x.id === eventId); if (e) Object.assign(e, { drawnAt: null, drawRound: 0 });
      save();
    },
    async undoDraw(eventId) {
      data.members.forEach((m) => { if (m.eventId === eventId) m.receiverId = null; });
      const e = data.events.find((x) => x.id === eventId); if (e) Object.assign(e, { drawnAt: null, drawRound: 0 });
      save();
    },
    async applyDraw(eventId, pairs, drawnAt, expect) {
      const e = data.events.find((x) => x.id === eventId);
      if (!e || e.drawnAt !== expect) return false;
      const to = new Map(pairs.map((p) => [p.giverId, p.receiverId]));
      const list = data.members.filter((m) => m.eventId === eventId);
      if (list.length !== pairs.length || list.some((m) => !to.has(m.id))) return false; // someone joined or left meanwhile
      list.forEach((m) => { m.receiverId = to.get(m.id)!; });
      e.drawnAt = drawnAt; e.drawRound += 1; save(); return true;
    },
    async rateOk(key, max, windowS) {
      const now = Date.now(), list = (data.hits[key] || []).filter((t) => t > now - windowS * 1000);
      if (list.length >= max) { data.hits[key] = list; return false; }
      list.push(now); data.hits[key] = list; return true;
    },
  };
}
