// Christmas party card + Secret Santa (2026-12-11): the draw, the lock, and who can see what.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  drawCycle, isValidDraw, cycleLength, shuffle, memoryStore, createEvent, signup, publicView, organiserView,
  organiserDraw, saveDetails, removeMember, resetSanta, reveal, updateMyWish, updateMyWish2027, songEmbed, cleanDetails, rsvpClosed, TOKEN_RE, hashKey, gamesOf, MAX_GAMES,
} from '../src/lib/santa/core.ts';

const ids = (n) => Array.from({ length: n }, (_, i) => `p${i}`);
const seeded = (seed) => { let s = seed >>> 0; return (n) => { s = (s * 1664525 + 1013904223) >>> 0; return s % n; }; };
const day = new Date('2026-12-12T10:00:00+08:00');

// ---------------------------------------------------------------- matching
test('draw: everyone gives once, receives once, nobody draws themselves, one single cycle (n = 2..40)', () => {
  for (let n = 2; n <= 40; n++) {
    for (let run = 0; run < 25; run++) {
      const list = ids(n), pairs = drawCycle(list, seeded(n * 1000 + run));
      assert.ok(isValidDraw(list, pairs), `n=${n}`);
      assert.ok(pairs.every((p) => p.giverId !== p.receiverId));
      assert.deepEqual(new Set(pairs.map((p) => p.giverId)), new Set(list));
      assert.deepEqual(new Set(pairs.map((p) => p.receiverId)), new Set(list));
      assert.equal(cycleLength(pairs), n, 'single cycle');
    }
  }
});

test('draw: 2 people swap with each other', () => {
  const pairs = drawCycle(['a', 'b']);
  assert.deepEqual(pairs.map((p) => p.giverId + '>' + p.receiverId).sort(), ['a>b', 'b>a']);
});

test('draw: 3 people form a triangle, never a swap plus a self-match', () => {
  for (let s = 0; s < 200; s++) {
    const pairs = drawCycle(['a', 'b', 'c'], seeded(s));
    assert.equal(cycleLength(pairs), 3);
    assert.ok(isValidDraw(['a', 'b', 'c'], pairs));
  }
});

test('draw: 3 people, both triangles turn up (the draw is not fixed)', () => {
  const seen = new Set();
  for (let s = 0; s < 200; s++) seen.add(drawCycle(['a', 'b', 'c']).find((p) => p.giverId === 'a').receiverId);
  assert.deepEqual(seen, new Set(['b', 'c']));
});

test('draw: refuses fewer than 2 people and duplicate ids', () => {
  assert.throws(() => drawCycle([]));
  assert.throws(() => drawCycle(['solo']));
  assert.throws(() => drawCycle(['a', 'a', 'b']));
});

test('isValidDraw catches self-matches, double receivers and missing people', () => {
  assert.equal(isValidDraw(['a', 'b'], [{ giverId: 'a', receiverId: 'a' }, { giverId: 'b', receiverId: 'b' }]), false);
  assert.equal(isValidDraw(['a', 'b', 'c'], [{ giverId: 'a', receiverId: 'b' }, { giverId: 'b', receiverId: 'a' }, { giverId: 'c', receiverId: 'a' }]), false);
  assert.equal(isValidDraw(['a', 'b', 'c'], [{ giverId: 'a', receiverId: 'b' }, { giverId: 'b', receiverId: 'a' }]), false);
});

test('shuffle keeps every item and does not touch the input', () => {
  const list = ids(10), out = shuffle(list, seeded(7));
  assert.deepEqual([...out].sort(), [...list].sort());
  assert.deepEqual(list, ids(10));
});

// ---------------------------------------------------------------- event flow
async function party(n, opts = {}) {
  const store = memoryStore();
  const { id, key } = await createEvent(store, { rsvpBy: '2026-12-16', ...opts.details });
  if (opts.headcount !== undefined) await saveDetails(store, key, { headcount: opts.headcount, autoDraw: opts.autoDraw ?? true });
  const tokens = [];
  for (let i = 0; i < n; i++) tokens.push((await signup(store, id, { name: `Person ${i}`, wish: `wish ${i}`, wish2027: `hope ${i}` }, day)).token);
  return { store, id, key, tokens };
}

test('flow: organiser draws, each private link shows exactly one other person', async () => {
  const { store, key, tokens } = await party(5);
  for (const t of tokens) assert.equal((await reveal(store, t)).receiver, null, 'nothing before the draw');
  await organiserDraw(store, key);
  const got = [];
  for (const t of tokens) {
    const r = await reveal(store, t);
    assert.ok(r.drawn && r.receiver);
    assert.notEqual(r.receiver.name, r.me.name);
    assert.match(r.receiver.wish, /^wish \d$/);
    got.push(r.receiver.name);
  }
  assert.equal(new Set(got).size, 5, 'every person is someone\'s receiver once');
});

test('flow: the draw locks; a second draw needs the redraw confirmation', async () => {
  const { store, key, tokens } = await party(4);
  await organiserDraw(store, key);
  const before = (await reveal(store, tokens[0])).receiver.name;
  await assert.rejects(organiserDraw(store, key), { code: 'already_drawn' });
  assert.equal((await reveal(store, tokens[0])).receiver.name, before, 'refused redraw changes nothing');
  await organiserDraw(store, key, true);
  const r = await reveal(store, tokens[0]);
  assert.ok(r.redrawn && r.receiver, 'links keep working after a redraw');
});

test('flow: reset removes everyone and undoes the draw; details stay and sign-ups reopen', async () => {
  const { store, id, key, tokens } = await party(3);
  await organiserDraw(store, key);
  await assert.rejects(resetSanta(store, 'x'.repeat(32)), { code: 'not_found' });
  await resetSanta(store, key);
  const v = await organiserView(store, key);
  assert.equal(v.members.length, 0);
  assert.equal(v.drawnAt, null);
  assert.equal(v.drawRound, 0);
  assert.equal(v.details.title, (await organiserView(store, key)).details.title);
  for (const t of tokens) assert.equal(await reveal(store, t), null, 'old links stop working');
  await signup(store, id, { name: 'Person 0', wish: 'again', wish2027: 'again' }, day);
  assert.equal((await organiserView(store, key)).members.length, 1, 'the same name can join again');
});

test('flow: reaching the headcount draws by itself and closes sign-ups', async () => {
  const { store, id, tokens } = await party(3, { headcount: 3 });
  assert.ok((await reveal(store, tokens[2])).receiver, 'drawn on the 3rd sign-up');
  assert.equal((await publicView(store, id, day)).open, false);
  await assert.rejects(signup(store, id, { name: 'Late Comer' }, day), { code: 'drawn' });
});

test('flow: with auto-draw off, a full headcount closes sign-ups but waits for Draw now', async () => {
  const { store, id, key, tokens } = await party(3, { headcount: 3, autoDraw: false });
  assert.equal((await reveal(store, tokens[0])).receiver, null);
  await assert.rejects(signup(store, id, { name: 'Fourth' }, day), { code: 'full' });
  await organiserDraw(store, key);
  assert.ok((await reveal(store, tokens[0])).receiver);
});

test('flow: draw needs at least 2 people', async () => {
  const { store, key } = await party(1);
  await assert.rejects(organiserDraw(store, key), { code: 'too_few' });
});

test('flow: same name twice is refused; sign-ups close after the RSVP date', async () => {
  const { store, id } = await party(2);
  await assert.rejects(signup(store, id, { name: '  person 0 ', wish2027: 'a calm year' }, day), { code: 'dup' });
  await assert.rejects(signup(store, id, { name: 'X' }, day), { code: 'name' });
  await assert.rejects(signup(store, id, { name: 'After Deadline' }, new Date('2026-12-17T00:00:01+08:00')), { code: 'deadline' });
  assert.equal(rsvpClosed('2026-12-16', new Date('2026-12-16T23:59:00+08:00')), false);
});

test('flow: organiser can remove someone before the draw, not after', async () => {
  const { store, key } = await party(3);
  const v = await organiserView(store, key);
  await removeMember(store, key, v.members[0].id);
  assert.equal((await organiserView(store, key)).members.length, 2);
  await organiserDraw(store, key);
  await assert.rejects(removeMember(store, key, v.members[1].id), { code: 'drawn' });
});

test('flow: a participant can update their own wish and the giver sees it', async () => {
  const { store, key, tokens } = await party(2);
  await organiserDraw(store, key);
  await updateMyWish(store, tokens[0], 'Books, please');
  assert.equal((await reveal(store, tokens[1])).receiver.wish, 'Books, please');
});

// ---------------------------------------------------------------- privacy
test('privacy: tokens are ~190-bit letters and digits (safe in chat apps), unique, and unrelated to names or ids', async () => {
  const { store, tokens } = await party(30);
  assert.equal(new Set(tokens).size, 30);
  for (const t of tokens) { assert.match(t, TOKEN_RE); assert.doesNotMatch(t, /Person/); }
  for (const m of store.data.members) assert.ok(!m.token.includes(m.id.slice(0, 8)));
});

test('privacy: the public view has no names, wishes, tokens or pairings', async () => {
  const { store, id, key } = await party(4);
  await organiserDraw(store, key);
  const json = JSON.stringify(await publicView(store, id, day));
  assert.doesNotMatch(json, /Person|wish \d|receiver/);
  for (const m of store.data.members) assert.ok(!json.includes(m.token) && !json.includes(m.id));
});

test('privacy: a participant\'s page names only themself and their own receiver', async () => {
  const { store, key, tokens } = await party(6);
  await organiserDraw(store, key);
  const r = await reveal(store, tokens[0]);
  const json = JSON.stringify(r);
  const others = store.data.members.filter((m) => m.name !== r.me.name && m.name !== r.receiver.name);
  assert.equal(others.length, 4);
  for (const m of others) assert.ok(!json.includes(m.name) && !json.includes(m.token), `leaks ${m.name}`);
  for (const m of store.data.members) assert.ok(!json.includes(m.id) && !json.includes(m.token), 'no ids or tokens, not even its own');
  assert.ok(!json.includes(key));
});

test('privacy: the organiser list shows links but never who drew whom', async () => {
  const { store, key } = await party(5);
  await organiserDraw(store, key);
  const v = await organiserView(store, key);
  assert.equal(v.members.length, 5);
  for (const m of v.members) assert.deepEqual(Object.keys(m).sort(), ['createdAt', 'id', 'name', 'token', 'wish']);
  assert.doesNotMatch(JSON.stringify(v), /receiver/i);
});

test('privacy: wrong, malformed or guessed keys and tokens get nothing', async () => {
  const { store, id, key, tokens } = await party(3);
  for (const bad of ['', 'x', key.slice(0, -1) + (key.endsWith('A') ? 'B' : 'A'), id, hashKey(key), tokens[0], null, undefined, '../' + key]) {
    await assert.rejects(organiserView(store, bad), { code: 'not_found' });
    await assert.rejects(organiserDraw(store, bad), { code: 'not_found' });
  }
  for (const bad of ['', 'abc', tokens[0].slice(0, -1) + (tokens[0].endsWith('A') ? 'B' : 'A'), key, id]) assert.equal(await reveal(store, bad), null);
  assert.ok(!JSON.stringify(store.data.events).includes(key), 'the organiser key is stored only as a hash');
  assert.equal(await publicView(store, 'nope'), null);
});

// ---------------------------------------------------------------- details
test('details: song links become players only for Spotify and YouTube', () => {
  assert.deepEqual(songEmbed('https://open.spotify.com/track/4PTG3Z6ehGkBFwjybzWkR8?si=x'), { kind: 'spotify', src: 'https://open.spotify.com/embed/track/4PTG3Z6ehGkBFwjybzWkR8' });
  assert.deepEqual(songEmbed('https://open.spotify.com/intl-id/playlist/37i9dQZF1DX0Yxoavh5qJV'), { kind: 'spotify', src: 'https://open.spotify.com/embed/playlist/37i9dQZF1DX0Yxoavh5qJV' });
  assert.equal(songEmbed('https://youtu.be/aAkMkVFwAoo').src, 'https://www.youtube-nocookie.com/embed/aAkMkVFwAoo');
  assert.equal(songEmbed('https://www.youtube.com/watch?v=aAkMkVFwAoo&t=3').src, 'https://www.youtube-nocookie.com/embed/aAkMkVFwAoo');
  for (const bad of ['https://evil.example/track/1', 'javascript:alert(1)', 'https://youtube.com/watch?v=<x>', 'nope']) assert.equal(songEmbed(bad), null);
  assert.equal(cleanDetails({ song: 'https://evil.example/x.mp3' }).song, '');
});

test('details: cleaning keeps only safe, bounded values', () => {
  const d = cleanDetails({ title: 'x'.repeat(500), date: '19/12/2026', start: '25:00', mapUrl: 'javascript:alert(1)', itinerary: Array(40).fill({ time: '7pm', item: 'Dinner' }), lang: 'xx' });
  assert.equal(d.title.length, 80);
  assert.equal(d.date, ''); assert.equal(d.start, ''); assert.equal(d.mapUrl, '');
  assert.equal(d.itinerary.length, 15); assert.equal(d.lang, 'en');
});

test('background music: on by default, only YouTube links kept, can be switched off', () => {
  assert.equal(cleanDetails({}).music, true);
  assert.equal(cleanDetails({}).musicYt, '');
  assert.equal(cleanDetails({ music: false }).music, false);
  assert.equal(cleanDetails({ musicYt: 'https://youtu.be/dQw4w9WgXcQ' }).musicYt, 'https://youtu.be/dQw4w9WgXcQ');
  assert.equal(cleanDetails({ musicYt: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10' }).musicYt, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10');
  assert.equal(cleanDetails({ musicYt: 'https://evil.example/watch?v=dQw4w9WgXcQ' }).musicYt, '');
  assert.equal(cleanDetails({ musicYt: 'javascript:alert(1)' }).musicYt, '');
  assert.equal(cleanDetails({ musicYt: 'https://open.spotify.com/track/abc' }).musicYt, '');
});

test('designs: old cards stay Christmas, the organiser can switch, unknown values are ignored', async () => {
  assert.equal(cleanDetails({}).design, 'xmas', 'new cards start as Christmas');
  const old = { ...cleanDetails({}) }; delete old.design;
  assert.equal(cleanDetails({ title: 'x' }, old).design, 'xmas', 'a card saved before designs existed keeps the Christmas look');
  const ny = cleanDetails({ design: 'newyear' });
  assert.equal(ny.design, 'newyear');
  assert.equal(cleanDetails({ title: 'Lunch' }, ny).design, 'newyear', 'saving other details keeps the chosen design');
  assert.equal(cleanDetails({ design: 'disco' }, ny).design, 'newyear', 'an unknown design changes nothing');
  assert.equal(cleanDetails({ design: 'festive' }, ny).design, 'festive');
  const { store, key, tokens } = await party(2);
  await saveDetails(store, key, { details: { design: 'festive' } });
  assert.equal((await organiserView(store, key)).details.design, 'festive');
  assert.equal((await reveal(store, tokens[0])).event.design, 'festive', 'the private Secret Santa page follows the design');
});

test('games: optional list, cleaned and capped, saved from the organiser page, shown to guests in order', async () => {
  assert.deepEqual(cleanDetails({}).games, [], 'no games until someone adds one');
  const old = { ...cleanDetails({ title: 'Team Christmas Celebration', budget: 'RM50' }) }; delete old.games;
  const resaved = cleanDetails({ venue: 'Office' }, old);
  assert.deepEqual(resaved.games, [], 'a card saved before games existed gets an empty list');
  assert.equal(resaved.title, 'Team Christmas Celebration'); assert.equal(resaved.budget, 'RM50', 'nothing else is lost');
  const g = cleanDetails({ games: [
    { name: '  Christmas   Pictionary ', time: '14:00', rules: 'Two teams.\nDraw, no words.\u0007', bring: 'Your phone' },
    { name: '', time: '', rules: '', bring: '' },                        // blank rows are dropped
    { name: 'Gift Bingo', rules: 'x'.repeat(2000), extra: 'ignored' },
    'not a game',
  ] }).games;
  assert.equal(g.length, 2);
  assert.deepEqual(g[0], { name: 'Christmas Pictionary', time: '14:00', rules: 'Two teams.\nDraw, no words.', bring: 'Your phone' });
  assert.equal(g[1].rules.length, 800, 'rules are capped'); assert.ok(!('extra' in g[1]));
  const many = Array.from({ length: 10 }, (_, i) => ({ name: `G${i}` }));
  assert.equal(cleanDetails({ games: many }).games.length, MAX_GAMES, `at most ${MAX_GAMES} games`);
  const { store, key, id } = await party(2);
  await saveDetails(store, key, { details: { games: [{ name: 'Gift Bingo' }, { name: 'Pictionary', time: '2 pm' }] } });
  await saveDetails(store, key, { details: { design: 'newyear' } });
  const pub = await publicView(store, id, day);
  assert.deepEqual(pub.details.games.map((x) => x.name), ['Gift Bingo', 'Pictionary'], 'guests see every game in order; switching design keeps them');
  await saveDetails(store, key, { details: { games: [{ name: 'Pictionary', time: '2 pm' }, { name: 'Gift Bingo' }] } });
  assert.deepEqual((await publicView(store, id, day)).details.games.map((x) => x.name), ['Pictionary', 'Gift Bingo'], 'reordered');
  await saveDetails(store, key, { details: { games: [] } });
  assert.deepEqual((await publicView(store, id, day)).details.games, [], 'removing every game goes back to "coming soon"');
});

test('games: a card that saved one game before the list existed keeps it as game 1', async () => {
  const { store, key, id } = await party(0);
  const ev = store.data.events.find((e) => e.id === id);
  delete ev.details.games;                                          // what the single-game version stored
  Object.assign(ev.details, { gameName: 'Christmas Pictionary', gameTime: '14:00', gameRules: 'Two teams.\nDraw.', gameBring: 'A pen' });
  const want = [{ name: 'Christmas Pictionary', time: '14:00', rules: 'Two teams.\nDraw.', bring: 'A pen' }];
  assert.deepEqual((await publicView(store, id, day)).details.games, want, 'the card shows it before anyone re-saves');
  const org = await organiserView(store, key);
  assert.deepEqual(org.details.games, want, 'the organiser form starts with it as game 1');
  assert.ok(!('gameName' in org.details), 'the old fields are not sent to pages');
  await saveDetails(store, key, { details: { title: 'Lunch' } });
  const saved = store.data.events.find((e) => e.id === id).details;
  assert.deepEqual(saved.games, want, 'saving other details moves it into the list');
  assert.ok(!('gameName' in saved), 'and the old single-game fields are gone from storage');
  await saveDetails(store, key, { details: { games: [...want, { name: 'Gift Bingo' }] } });
  assert.deepEqual((await publicView(store, id, day)).details.games.map((x) => x.name), ['Christmas Pictionary', 'Gift Bingo'], 'then a second game can be added');
  // the Supabase store merges DEFAULT_DETAILS (games: []) over old rows; the old game must still win
  assert.deepEqual(gamesOf({ ...cleanDetails({}), games: [], gameName: 'Old one' }).map((x) => x.name), ['Old one']);
});

test('wish for 2027: required to join, seen by your Santa and yourself, never by the organiser', async () => {
  const { store, id, key, tokens } = await party(3);
  await assert.rejects(signup(store, id, { name: 'No Wish' }, day), { code: 'wish2027' }, 'everyone must write one');
  await assert.rejects(signup(store, id, { name: 'Blank Wish', wish2027: '   ' }, day), { code: 'wish2027' });
  const org = await organiserView(store, key);
  assert.ok(org.members.every((m) => !('wish2027' in m)), 'the organiser list has no 2027 wishes');
  assert.ok(!JSON.stringify(org).includes('hope '), 'not even inside another field');
  assert.ok(!JSON.stringify(await publicView(store, id, day)).includes('hope '), 'the public card never has them');
  const before = await reveal(store, tokens[0]);
  assert.equal(before.me.wish2027, 'hope 0', 'you see your own');
  assert.equal(before.receiver, null, 'nobody else before the draw');
  await organiserDraw(store, key);
  for (const t of tokens) {
    const r = await reveal(store, t);
    const recv = store.data.members.find((m) => m.name === r.receiver.name);
    assert.equal(r.receiver.wish2027, recv.wish2027, 'your Santa sees exactly your wish for 2027');
    const others = store.data.members.filter((m) => m.name !== r.me.name && m.name !== r.receiver.name);
    for (const o of others) assert.ok(!JSON.stringify(r).includes(o.wish2027), 'nobody else’s wish leaks');
  }
});

test('wish for 2027: members who joined before it existed can add it later from their private page', async () => {
  const { store, key, tokens } = await party(2);
  for (const m of store.data.members) delete m.wish2027; // joined before the field existed
  const r0 = await reveal(store, tokens[0]);
  assert.equal(r0.me.wish2027, '', 'missing reads as empty, not undefined');
  await updateMyWish2027(store, tokens[1], '  Travel more\nand read  ');
  await organiserDraw(store, key);
  const santaOf1 = (await reveal(store, tokens[0])).receiver;
  assert.equal(santaOf1.wish2027, 'Travel more\nand read');
  await assert.rejects(updateMyWish2027(store, 'x'.repeat(32), 'hi'), { code: 'not_found' });
  await updateMyWish2027(store, tokens[1], 'y'.repeat(900));
  assert.equal(store.data.members.find((m) => m.token === tokens[1]).wish2027.length, 300, 'capped');
});

test('meeting link: https only, optional, kept when other details are saved', async () => {
  assert.equal(cleanDetails({}).meetUrl, '');
  assert.equal(cleanDetails({ meetUrl: 'https://meet.google.com/abc-defg-hij' }).meetUrl, 'https://meet.google.com/abc-defg-hij');
  for (const bad of ['http://meet.google.com/abc', 'javascript:alert(1)', 'meet.google.com/abc', 'https://localhost/x', 'ftp://x.com']) {
    assert.equal(cleanDetails({ meetUrl: bad }).meetUrl, '', `rejects ${bad}`);
  }
  const { store, id, key } = await party(0);
  await saveDetails(store, key, { details: { meetUrl: 'https://teams.microsoft.com/l/meetup-join/xyz' } });
  await saveDetails(store, key, { details: { title: 'Lunch' } });
  assert.equal((await publicView(store, id, day)).details.meetUrl, 'https://teams.microsoft.com/l/meetup-join/xyz');
  const old = { ...cleanDetails({}) }; delete old.meetUrl;
  assert.equal(cleanDetails({ venue: 'x' }, old).meetUrl, '', 'old cards get an empty link');
});

test('itinerary: new cards include prize giving; saved itineraries are left as they are', async () => {
  const items = cleanDetails({}).itinerary.map((x) => x.item);
  assert.ok(items.includes('Prize giving'));
  for (const want of ['Arrival', 'Lunch', 'Secret Santa gift exchange', 'Games']) assert.ok(items.includes(want), want);
  const saved = cleanDetails({ itinerary: [{ time: '12:00', item: 'Arrival & lunch' }] });
  assert.deepEqual(cleanDetails({ title: 'x' }, saved).itinerary, [{ time: '12:00', item: 'Arrival & lunch' }], 'an existing card keeps its own list');
});

test('askWhere: off by default and on old cards, only true turns it on, kept across other saves', async () => {
  assert.equal(cleanDetails({}).askWhere, false);
  const old = cleanDetails({ title: 'Lunch' }); delete old.askWhere;
  assert.equal(cleanDetails({ venue: 'TBC' }, old).askWhere, false, 'a card saved before the question existed does not ask');
  assert.equal(cleanDetails({ askWhere: 'yes' }).askWhere, false, 'only a real true switches it on');
  const { store, key, id } = await party(0);
  await saveDetails(store, key, { details: { askWhere: true, meetUrl: 'https://meet.google.com/abc-defg-hij' } });
  await saveDetails(store, key, { details: { venue: 'TBC' } });
  const pub = await publicView(store, id, day);
  assert.equal(pub.details.askWhere, true, 'kept when other details are saved');
  assert.equal(pub.details.meetUrl, 'https://meet.google.com/abc-defg-hij');
  await saveDetails(store, key, { details: { askWhere: false } });
  assert.equal((await publicView(store, id, day)).details.askWhere, false, 'can be switched off');
});

test('hintMode: wishlist by default and on old cards; theme only when set, and the Santa page knows it', async () => {
  assert.equal(cleanDetails({}).hintMode, 'wish');
  const old = cleanDetails({ title: 'Lunch' }); delete old.hintMode;
  assert.equal(cleanDetails({ venue: 'TBC' }, old).hintMode, 'wish', 'cards saved before this keep the wishlist wording');
  assert.equal(cleanDetails({ hintMode: 'anything' }).hintMode, 'wish');
  const { store, key, id } = await party(2);
  await saveDetails(store, key, { details: { hintMode: 'theme' } });
  await saveDetails(store, key, { details: { venue: 'TBC' } });
  assert.equal((await publicView(store, id, day)).details.hintMode, 'theme', 'kept across other saves');
  const tok = store.data.members.find((m) => m.eventId === id).token;
  assert.equal((await reveal(store, tok)).event.hintMode, 'theme', 'the Secret Santa page gets it too');
});

test('closing title: per-card text, else New Year for a January party, else Merry Christmas', async () => {
  const { endTitleOf } = await import('../src/lib/santa/text.ts');
  assert.equal(endTitleOf({ date: '2027-01-07' }, 'en'), 'Happy New Year 2027');
  assert.equal(endTitleOf({ date: '2027-01-07' }, 'ms'), 'Selamat Tahun Baru 2027');
  assert.equal(endTitleOf({ date: '2026-12-19' }, 'en'), 'Merry Christmas', 'December parties keep Merry Christmas');
  assert.equal(endTitleOf({ date: '' }, 'en'), 'Merry Christmas');
  assert.equal(endTitleOf({ date: '2027-01-07', endTitle: 'Selamat Bercuti' }, 'en'), 'Selamat Bercuti');
  assert.equal(cleanDetails({}).endTitle, '');
  const capped = cleanDetails({ endTitle: '  Happy   2027 ' + 'x'.repeat(60) }).endTitle;
  assert.ok(capped.startsWith('Happy 2027 x') && capped.length <= 40, 'one line, capped');
  const old = cleanDetails({}); delete old.endTitle;
  assert.equal(cleanDetails({ venue: 'TBC' }, old).endTitle, '', 'older cards get the default');
});

test('two invitations: online guests get their own itinerary and only the games meant for them', async () => {
  const { forGuest } = await import('../src/lib/santa/text.ts');
  assert.deepEqual(cleanDetails({}).itineraryOnline, [], 'no online itinerary until someone writes one');
  const old = { ...cleanDetails({}) }; delete old.itineraryOnline;
  assert.deepEqual(cleanDetails({ title: 'x' }, old).itineraryOnline, [], 'a card saved before it existed gets an empty list');
  const { store, key, id } = await party(2);
  await saveDetails(store, key, { details: {
    askWhere: true, itinerary: [{ time: '12:00', item: 'Lunch' }],
    games: [{ name: 'Gift exchange', who: 'my' }, { name: 'Online quiz', who: 'online' }, { name: 'Carols', who: 'all' }, { name: 'Bingo', who: 'nobody' }],
  } });
  let d = (await publicView(store, id, day)).details;
  assert.deepEqual(d.games.map((g) => g.who), ['my', 'online', undefined, undefined], 'everyone is stored as no value; unknown values mean everyone');
  assert.deepEqual(forGuest(d, false).games.map((g) => g.name), ['Gift exchange', 'Carols', 'Bingo']);
  assert.deepEqual(forGuest(d, true).games.map((g) => g.name), ['Online quiz', 'Carols', 'Bingo']);
  assert.deepEqual(forGuest(d, true).itinerary, [{ time: '12:00', item: 'Lunch' }], 'no online itinerary: online guests see the main one');
  await saveDetails(store, key, { details: { itineraryOnline: [{ time: '13:00', item: 'Join the call' }, { time: '', item: '' }] } });
  d = (await publicView(store, id, day)).details;
  assert.deepEqual(forGuest(d, true).itinerary, [{ time: '13:00', item: 'Join the call' }], 'blank rows are dropped');
  assert.deepEqual(forGuest(d, false).itinerary, [{ time: '12:00', item: 'Lunch' }], 'guests at the venue keep the main one');
  assert.deepEqual(d.games.map((g) => g.name), ['Gift exchange', 'Online quiz', 'Carols', 'Bingo'], 'saving the itinerary keeps the games');
});

test('online guests: own start and end, and German time worked out from Malaysia time', async () => {
  const { forGuest, asHHMM, germanTime, germanText } = await import('../src/lib/santa/text.ts');
  const d = cleanDetails({ start: '12:00', end: '15:30', startOnline: '14:30', endOnline: '25:00', deTime: true });
  assert.equal(d.endOnline, '', 'a bad time is dropped'); assert.equal(d.deTime, true);
  assert.equal(cleanDetails({}).deTime, false); assert.equal(cleanDetails({}).startOnline, '');
  assert.deepEqual([forGuest(d, true).start, forGuest(d, true).end], ['14:30', '15:30'], 'an empty online time falls back to the main one');
  assert.deepEqual([forGuest(d, false).start, forGuest(d, false).end], ['12:00', '15:30']);
  assert.equal(asHHMM('14.30'), '14:30'); assert.equal(asHHMM('9:05'), '09:05'); assert.equal(asHHMM('2 pm'), ''); assert.equal(asHHMM('24:00'), '');
  assert.equal(germanTime('14:30', '2027-01-07'), '07:30', 'winter: 7 hours behind Malaysia');
  assert.equal(germanTime('14:30', '2027-07-07'), '08:30', 'summer: 6 hours behind');
  assert.equal(germanTime('05:00', '2027-01-07'), '22:00', 'wraps to the evening before');
  assert.equal(germanTime('later', '2027-01-07'), '');
  assert.equal(germanText('13:45 - 14:00', '2027-01-07', 'en'), '6:45 am - 7 am');
  assert.equal(germanText('after lunch', '2027-01-07', 'en'), '');
});

test('itinerary: a row can carry a numbered list (speakers in order, the games)', () => {
  const d = cleanDetails({ itinerary: [
    { time: '13:45', item: 'Games', sub: ['Heads Up!', '  ', 'Who is most\nlikely to?', 'x'.repeat(200)] },
    { time: '14:45', item: 'Management speech', sub: [] },
    { time: '15:00', item: 'Closing', sub: 'not a list' },
    { time: '', item: '', sub: ['Only a list'] },
    { time: '16:00', item: 'Long', sub: Array(30).fill('a') },
  ] }).itinerary;
  assert.deepEqual(d[0].sub.slice(0, 2), ['Heads Up!', 'Who is most likely to?'], 'blank lines go, each entry is one line');
  assert.equal(d[0].sub[2].length, 90);
  assert.deepEqual(d[1], { time: '14:45', item: 'Management speech' }, 'an empty list is not stored');
  assert.deepEqual(d[2], { time: '15:00', item: 'Closing' });
  assert.deepEqual(d[3].sub, ['Only a list'], 'a row with only a list is kept');
  assert.equal(d[4].sub.length, 12, 'at most 12 entries');
  assert.deepEqual(cleanDetails({ itineraryOnline: [{ time: '14:30', item: 'Online game', sub: ['Quiz'] }] }).itineraryOnline[0].sub, ['Quiz'], 'the online itinerary takes lists too');
});

test('calendar: Outlook / Teams link and .ics file carry the guest\'s own times in Malaysia time', async () => {
  const { outlookUrl, icsFile } = await import('../src/lib/santa/text.ts');
  const e = { uid: 'abc-online@xmas-card', title: 'Party, 2027; fun', date: '2027-01-07', start: '14:30', end: '15:30', location: 'https://teams.example/meet', lines: ['Join: https://teams.example/meet', '', '2:30 pm  Quiz <b>'] };
  const u = new URL(outlookUrl(e));
  assert.equal(u.origin + u.pathname, 'https://outlook.office.com/calendar/0/deeplink/compose');
  assert.equal(u.searchParams.get('startdt'), '2027-01-07T14:30:00+08:00'); assert.equal(u.searchParams.get('enddt'), '2027-01-07T15:30:00+08:00');
  assert.equal(u.searchParams.get('subject'), 'Party, 2027; fun'); assert.equal(u.searchParams.get('location'), 'https://teams.example/meet');
  assert.ok(u.searchParams.get('body').includes('Quiz &lt;b&gt;'), 'the body is escaped');
  const ics = icsFile(e, new Date('2026-12-18T00:00:00Z'));
  assert.ok(ics.includes('DTSTART:20270107T063000Z') && ics.includes('DTEND:20270107T073000Z'), '14:30 in Malaysia is 06:30 UTC');
  assert.ok(ics.includes('SUMMARY:Party\\, 2027\\; fun') && ics.includes('UID:abc-online@xmas-card') && ics.endsWith('END:VCALENDAR\r\n'));
  assert.ok(ics.split('\r\n').every((l) => Buffer.byteLength(l) <= 75), 'long lines are folded');
  assert.equal(new URL(outlookUrl({ ...e, end: '' })).searchParams.get('enddt'), '2027-01-07T15:30:00+08:00', 'no end time means one hour');
  assert.equal(new URL(outlookUrl({ ...e, start: '23:30', end: '' })).searchParams.get('enddt'), '2027-01-08T00:30:00+08:00', 'and it can run past midnight');
  assert.equal(outlookUrl({ ...e, date: '' }), ''); assert.equal(icsFile({ ...e, start: '' }), '');
});

test('flow: undoing the draw keeps everyone, clears the matches and reopens sign-ups', async () => {
  const { undoDraw } = await import('../src/lib/santa/core.ts');
  const { store, key, id, tokens } = await party(4);
  await assert.rejects(undoDraw(store, key), { code: 'not_drawn' }, 'nothing to undo before a draw');
  await organiserDraw(store, key);
  await assert.rejects(undoDraw(store, 'A'.repeat(32)), { code: 'not_found' }, 'needs the organiser key');
  const before = await organiserView(store, key);
  await undoDraw(store, key);
  const after = await organiserView(store, key);
  assert.equal(after.drawnAt, null); assert.equal(after.drawRound, 0);
  assert.deepEqual(after.members, before.members, 'same people, hints and private links');
  assert.ok(store.data.members.every((m) => m.receiverId === null), 'no match is left behind');
  for (const t of tokens) { const r = await reveal(store, t); assert.equal(r.drawn, false); assert.equal(r.receiver, null); }
  assert.equal((await publicView(store, id, day)).open, true, 'sign-ups are open again');
  await signup(store, id, { name: 'Latecomer', wish: '', wish2027: 'more time' }, day);
  await removeMember(store, key, after.members[0].id);
  await organiserDraw(store, key);
  const again = await organiserView(store, key);
  assert.equal(again.members.length, 4); assert.equal(again.drawRound, 1, 'the next draw counts as a first draw');
  const ids = store.data.members.map((m) => m.id);
  assert.ok(isValidDraw(ids, store.data.members.map((m) => ({ giverId: m.id, receiverId: m.receiverId }))), 'and it is a valid draw of the new group');
});
