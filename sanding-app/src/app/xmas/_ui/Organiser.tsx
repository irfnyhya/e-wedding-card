'use client';
import { useEffect, useState } from 'react';
import type { Design, Details, Game, GameWho, ItineraryItem } from '@/lib/santa/core';
import { fmtDate, fmtTime, type Lang, endTitleOf } from '@/lib/santa/text';
import { CopyBtn, Sprig, Star } from './bits';
import { backgroundYtId } from '@/lib/santa/music-core';

export type OrgView = {
  id: string; details: Details; headcount: number | null; autoDraw: boolean; drawnAt: string | null; drawRound: number;
  members: { id: string; name: string; wish: string; token: string; createdAt: string }[];
};

/** Mirrors MAX_GAMES in core (core is server-only, so the value is repeated here); the server caps it too. */
const MAX_GAMES = 6;
const BLANK_GAME: Game = { name: '', time: '', rules: '', bring: '' };

const DESIGN_LIST: { id: Design; name: string; note: string }[] = [
  { id: 'xmas', name: 'Christmas Eve', note: 'Burgundy night, wreath, snow' },
  { id: 'newyear', name: 'Midnight 2027', note: 'Deep burgundy and sunshine gold, fireworks' },
  { id: 'festive', name: 'Season’s Greetings', note: 'Cream and tomato red, for the office lunch' },
];

const ERR: Record<string, string> = {
  too_few: 'You need at least 2 people to draw.', already_drawn: 'Already drawn. Use Redraw to reshuffle.',
  drawn: 'The draw is done, so people can no longer be removed. Undo the draw first, or redraw after changes.', not_drawn: 'There is no draw to undo.',
  rate: 'Too many actions. Wait a few minutes.', not_found: 'This organiser link is not valid.', generic: 'Something went wrong. Try again.',
};

export default function Organiser({ initial, orgKey }: { initial: OrgView; orgKey: string }) {
  const [v, setV] = useState(initial);
  const [d, setD] = useState<Details>(initial.details);
  const [headcount, setHeadcount] = useState(initial.headcount ? String(initial.headcount) : '');
  const [autoDraw, setAutoDraw] = useState(initial.autoDraw);
  const [busy, setBusy] = useState(''), [msg, setMsg] = useState(''), [err, setErr] = useState('');
  const [confirmRedraw, setConfirmRedraw] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmUndo, setConfirmUndo] = useState(false);
  const [msgLang, setMsgLang] = useState<Lang>(initial.details.lang);
  const [origin, setOrigin] = useState('');
  // warn when the background YouTube song will not play in the card on phones
  const bgId = d.music !== false ? backgroundYtId(d.musicYt || '', d.song || '') : '';
  const [ytCheck, setYtCheck] = useState<{ id: string; status: string }>({ id: '', status: '' });
  useEffect(() => {
    if (!bgId) return;
    let live = true;
    const t = setTimeout(() => {
      fetch('/api/xmas/yt-check?id=' + bgId).then((r) => r.json()).then((j: { status: string }) => { if (live) setYtCheck({ id: bgId, status: j.status }); }).catch(() => {});
    }, 500);
    return () => { live = false; clearTimeout(t); };
  }, [bgId]);
  const ytWarn = bgId && ytCheck.id === bgId
    ? ytCheck.status === 'blocked' ? 'This YouTube video does not allow playing on other websites. Guests will hear no music. Pick another upload of the song.'
      : ytCheck.status === 'phone' ? 'This is a VEVO music video: YouTube blocks it on phones (iPhone and Android), so guests there will hear no music. Pick a lyric video or another upload that is not from a VEVO channel.'
        : '' : '';
  useEffect(() => { setOrigin(location.origin); }, []); // eslint-disable-line react-hooks/set-state-in-effect

  async function act(action: string, extra: Record<string, unknown> = {}) {
    setBusy(action); setErr(''); setMsg('');
    const r = await fetch('/api/xmas/organiser', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: orgKey, action, ...extra }) }).catch(() => null);
    const b = await r?.json().catch(() => null);
    setBusy('');
    if (!r?.ok || !b?.id) { setErr(ERR[b?.error] || ERR.generic); return false; }
    setV(b); setD(b.details); setHeadcount(b.headcount ? String(b.headcount) : ''); setAutoDraw(b.autoDraw);
    return true;
  }
  const save = async () => { if (await act('save', { details: d, headcount: headcount ? Number(headcount) : null, autoDraw })) setMsg('Saved. The card shows the new details now.'); };
  const undo = async () => { if (await act('undraw')) { setConfirmUndo(false); setConfirmRedraw(false); setMsg('Draw undone. Everyone is still on the list and sign-ups are open again. Press Draw now when everyone is in.'); } };
  const reset = async () => { if (await act('reset')) { setConfirmReset(false); setConfirmRedraw(false); setMsg('Reset. Everyone was removed and the draw is undone. Share the card link to start again.'); } };
  // One tap changes the card's look straight away; only the design is sent, so unsaved edits below stay in the form.
  const pickDesign = async (design: Design) => {
    if (busy || design === (v.details.design || 'xmas')) return;
    setBusy('design'); setErr(''); setMsg('');
    const r = await fetch('/api/xmas/organiser', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: orgKey, action: 'save', details: { design } }) }).catch(() => null);
    const b = await r?.json().catch(() => null);
    setBusy('');
    if (!r?.ok || !b?.id) { setErr(ERR[b?.error] || ERR.generic); return; }
    setV(b); setD((x) => ({ ...x, design }));
    setMsg(`Design changed to ${DESIGN_LIST.find((x) => x.id === design)?.name}. Same link; guests see it next time they open the card.`);
  };
  const draw = async (redo = false) => { if (await act('draw', { confirmRedraw: redo })) { setConfirmRedraw(false); setMsg(redo ? 'Redrawn. Same links, new matches.' : 'Drawn! Send everyone their own link.'); } };

  const pub = `${origin}/xmas/${v.id}`;
  const link = (t: string) => `${origin}/xmas/s/${t}`;
  const set = <K extends keyof Details>(k: K, val: Details[K]) => setD((x) => ({ ...x, [k]: val }));
  // games: an empty card shows one blank game to fill in; blank games are dropped when saved
  const games: Game[] = d.games?.length ? d.games : [BLANK_GAME];
  const setGames = (list: Game[]) => set('games', list);
  const setGame = (i: number, patch: Partial<Game>) => setGames(games.map((g, j) => (j === i ? { ...g, ...patch } : g)));
  const moveGame = (i: number, by: -1 | 1) => { const l = games.slice(); [l[i], l[i + by]] = [l[i + by], l[i]]; setGames(l); };
  const online: ItineraryItem[] = d.itineraryOnline || [];
  const setOnline = (list: ItineraryItem[]) => set('itineraryOnline', list);
  // the names of the games one kind of guest sees, to drop into an itinerary row's list
  const gameNames = (who: 'my' | 'online') => (d.games || []).filter((g) => g.name.trim() && (!d.askWhere || !g.who || g.who === 'all' || g.who === who)).map((g) => g.name.trim());
  const n = v.members.length;
  const when = [fmtDate(d.date, msgLang), [fmtTime(d.start, msgLang), fmtTime(d.end, msgLang)].filter(Boolean).join(' – ')].filter(Boolean).join(', ');

  const invite = msgLang === 'ms'
    ? `🎄 Jemputan: ${d.title}\n${when}${d.venue ? `\n📍 ${d.venue}` : ''}\n\nBuka kad dan sertai Secret Santa${d.rsvpBy ? ` sebelum ${fmtDate(d.rsvpBy, 'ms', false)}` : ''}:\n${pub}`
    : `🎄 You're invited: ${d.title}\n${when}${d.venue ? `\n📍 ${d.venue}` : ''}\n\nOpen the card and join Secret Santa${d.rsvpBy ? ` by ${fmtDate(d.rsvpBy, 'en', false)}` : ''}:\n${pub}`;
  const lines = v.members.map((m) => `${m.name}: ${link(m.token)}`).join('\n');
  const all = msgLang === 'ms'
    ? `🎁 Secret Santa · ${d.title}\n${v.drawnAt ? 'Cabutan sudah dibuat!' : 'Ini pautan peribadi Secret Santa masing-masing.'} Tekan pautan ANDA SAHAJA untuk tahu siapa penerima hadiah anda. Rahsiakan 🤫${d.budget ? `\nBajet: ${d.budget}` : ''}\n\n${lines}`
    : `🎁 Secret Santa · ${d.title}\n${v.drawnAt ? 'The names are drawn!' : 'Here are everyone’s private Secret Santa links.'} Open ONLY YOUR OWN link to see who you’re buying for. Keep it secret 🤫${d.budget ? `\nBudget: ${d.budget}` : ''}\n\n${lines}`;

  return (
    <div className="xm xm-paper">
      <main className="xm-org">
        <header className="xm-org-head">
          <Star className="xm-star-top" />
          <p className="xm-eyebrow">Organiser · Penganjur</p>
          <h1 className="xm-org-title">{v.details.title}</h1>
          <p className="xm-small">Bookmark this page and keep it to yourself: anyone with this link can edit the party and see everyone’s private links.</p>
          <Sprig />
        </header>

        {(msg || err) && <p className={err ? 'xm-err xm-banner' : 'xm-ok xm-banner'} role="status">{err || msg}</p>}

        <section className="xm-panel">
          <h2 className="xm-panel-h">1 · Share the card</h2>
          <div className="xm-linkrow"><code>{pub.replace(/^https?:\/\//, '')}</code><CopyBtn text={pub} lang="en" /></div>
          <div className="xm-row">
            <a className="xm-btn xm-btn-ghost xm-btn-sm" href={pub} target="_blank" rel="noopener">Open card</a>
            <CopyBtn text={invite} lang="en" label="Copy invite message" />
            <span className="xm-seg" role="group" aria-label="Message language">
              <button type="button" aria-pressed={msgLang === 'ms'} onClick={() => setMsgLang('ms')}>BM</button>
              <button type="button" aria-pressed={msgLang === 'en'} onClick={() => setMsgLang('en')}>EN</button>
            </span>
          </div>
        </section>

        <section className="xm-panel">
          <h2 className="xm-panel-h">Card design</h2>
          <div className="xm-designs" role="radiogroup" aria-label="Card design">
            {DESIGN_LIST.map((o) => {
              const on = (v.details.design || 'xmas') === o.id;
              return (
                <button key={o.id} type="button" role="radio" aria-checked={on} className={'xm-design' + (on ? ' is-on' : '')} disabled={busy === 'design'} onClick={() => pickDesign(o.id)}>
                  <span className={'xm-design-sw xm-sw-' + o.id} aria-hidden="true"><i /><b /></span>
                  <span className="xm-design-name">{o.name}</span>
                  <span className="xm-design-note">{o.note}</span>
                </button>
              );
            })}
          </div>
          <p className="xm-small">The card link stays the same. Open the card to see it.</p>
        </section>

        <section className="xm-panel">
          <h2 className="xm-panel-h">2 · Who has joined <span className="xm-count">{n}{v.headcount ? ` / ${v.headcount}` : ''}</span></h2>
          {n === 0 ? <p className="xm-small">Nobody yet. Share the card link above.</p> : (
            <ul className="xm-people">
              {v.members.map((m) => (
                <li key={m.id}>
                  <div className="xm-person">
                    <strong>{m.name}</strong>
                    <span className="xm-small">{m.wish || '(no hint)'}</span>
                  </div>
                  <div className="xm-person-act">
                    <CopyBtn text={link(m.token)} lang="en" label="Copy link" />
                    {!v.drawnAt && <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" disabled={!!busy}
                      onClick={() => { if (window.confirm(`Remove ${m.name}? Their link stops working.`)) act('remove', { memberId: m.id }); }}>Remove</button>}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {n > 0 && (
            <div className="xm-row">
              <CopyBtn text={all} lang="en" label="Copy all as message" className="xm-btn xm-btn-wine xm-btn-sm" />
              <span className="xm-small">Each line is one person’s private link, for Teams or WhatsApp. Sending each person only their own link keeps it a real secret.</span>
            </div>
          )}
        </section>

        <section className="xm-panel">
          <h2 className="xm-panel-h">3 · The draw</h2>
          {v.drawnAt ? (
            <>
              <p className="xm-ok">✓ Drawn {new Date(v.drawnAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kuala_Lumpur' })}{v.drawRound > 1 ? ` (draw ${v.drawRound})` : ''}. Sign-ups are closed and the matches are locked.</p>
              <p className="xm-small">Nobody, including you, sees the full list of who drew whom. Each person sees only their own match on their link.</p>
              {confirmUndo ? (
                <div className="xm-confirm">
                  <p><strong>Undo the draw?</strong> All {n} people stay on the list with their hints and their private links. The matches are cleared and sign-ups open again, so more people can join. Anyone who already opened their link will see “not drawn yet”, then a new name after the next draw.</p>
                  <div className="xm-row">
                    <button type="button" className="xm-btn xm-btn-wine xm-btn-sm" disabled={!!busy} onClick={undo}>{busy === 'undraw' ? 'Undoing…' : 'Yes, undo the draw'}</button>
                    <button type="button" className="xm-btn xm-btn-ghost xm-btn-sm" onClick={() => setConfirmUndo(false)}>Cancel</button>
                  </div>
                </div>
              ) : !confirmRedraw ? (
                <div className="xm-row">
                  <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => setConfirmRedraw(true)}>Redraw…</button>
                  <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => setConfirmUndo(true)}>Undo the draw…</button>
                </div>
              ) : (
                <div className="xm-confirm">
                  <p><strong>Redraw everyone?</strong> All matches change. Anyone who already opened their link will see a new name. Links stay the same.</p>
                  <div className="xm-row">
                    <button type="button" className="xm-btn xm-btn-wine xm-btn-sm" disabled={!!busy} onClick={() => draw(true)}>Yes, redraw</button>
                    <button type="button" className="xm-btn xm-btn-ghost xm-btn-sm" onClick={() => setConfirmRedraw(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="xm-small">{v.headcount
                ? (autoDraw ? `The names are drawn by themselves when ${v.headcount} people have joined. Or draw now.` : `Sign-ups close at ${v.headcount} people. Then press Draw now.`)
                : 'Set the expected headcount below to draw by itself, or press Draw now when everyone is in.'}</p>
              <button type="button" className="xm-btn xm-btn-wine" disabled={n < 2 || !!busy} onClick={() => draw(false)}>{busy === 'draw' ? 'Drawing…' : `Draw now (${n} people)`}</button>
              {n < 2 && <p className="xm-small">At least 2 people are needed.</p>}
            </>
          )}
          {(n > 0 || v.drawnAt) && (
            <div className="xm-reset-org">
              {!confirmReset ? (
                <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => setConfirmReset(true)}>Reset Secret Santa…</button>
              ) : (
                <div className="xm-confirm">
                  <p><strong>Clear everyone and the draw?</strong> All {n} names are removed and their private links stop working. Sign-ups open again so people can join afresh. Party details stay. This cannot be undone.</p>
                  <div className="xm-row">
                    <button type="button" className="xm-btn xm-btn-wine xm-btn-sm" disabled={!!busy} onClick={reset}>{busy === 'reset' ? 'Resetting…' : 'Yes, reset'}</button>
                    <button type="button" className="xm-btn xm-btn-ghost xm-btn-sm" onClick={() => setConfirmReset(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        <section className="xm-panel">
          <h2 className="xm-panel-h">4 · Party details</h2>
          <div className="xm-grid">
            <F label="Title"><input value={d.title} maxLength={80} onChange={(e) => set('title', e.target.value)} /></F>
            <F label="Hosted by"><input value={d.host} maxLength={80} onChange={(e) => set('host', e.target.value)} /></F>
            <F label="Date"><input type="date" value={d.date} onChange={(e) => set('date', e.target.value)} /></F>
            <div className="xm-two">
              <F label="Starts"><input type="time" value={d.start} onChange={(e) => set('start', e.target.value)} /></F>
              <F label="Ends"><input type="time" value={d.end} onChange={(e) => set('end', e.target.value)} /></F>
            </div>
            <F label="Venue"><input value={d.venue} maxLength={120} onChange={(e) => set('venue', e.target.value)} /></F>
            <F label="Address (optional)"><input value={d.address} maxLength={240} onChange={(e) => set('address', e.target.value)} /></F>
            <F label="Google Maps / Waze link (optional)"><input type="url" value={d.mapUrl} onChange={(e) => set('mapUrl', e.target.value)} placeholder="https://maps.app.goo.gl/…" /></F>
            {(d.design || 'xmas') === 'xmas' && <F label="Closing title over the forest (optional)"><input value={d.endTitle || ''} maxLength={40} onChange={(e) => set('endTitle', e.target.value)} placeholder={endTitleOf({ date: d.date }, d.lang)} /></F>}
            <F label="Meeting link (optional, https only)"><input type="url" value={d.meetUrl || ''} onChange={(e) => set('meetUrl', e.target.value)} placeholder="https://meet.google.com/… or Teams / Zoom link" /></F>
            {d.meetUrl && !/^https:\/\/[^\s/]+\.[^\s]+/.test(d.meetUrl) && <p className="xm-yt-warn" role="status">Only https:// links work here; this one won’t show on the card.</p>}
            <label className="xm-check"><input type="checkbox" checked={!!d.askWhere} onChange={(e) => set('askWhere', e.target.checked)} /> Ask guests “Are you in Malaysia?” when they open the card. Yes shows the venue; no shows the online invitation with the meeting link instead.</label>
            {d.askWhere && <>
              <div className="xm-two">
                <F label="Online starts"><input type="time" value={d.startOnline || ''} onChange={(e) => set('startOnline', e.target.value)} /></F>
                <F label="Online ends"><input type="time" value={d.endOnline || ''} onChange={(e) => set('endOnline', e.target.value)} /></F>
              </div>
              <p className="xm-hint">The times online guests see, in Malaysia time. Leave empty to show them the same start and end as above.</p>
              <label className="xm-check"><input type="checkbox" checked={!!d.deTime} onChange={(e) => set('deTime', e.target.checked)} /> Also show online guests every time in German time (the card works it out from the Malaysia time).</label>
            </>}
            <F label="Dress code"><input value={d.dress} maxLength={120} onChange={(e) => set('dress', e.target.value)} /></F>
            <F label="Song: Spotify or YouTube link"><input type="url" value={d.song} onChange={(e) => set('song', e.target.value)} placeholder="https://open.spotify.com/track/… or https://youtu.be/…" /></F>
            <label className="xm-check"><input type="checkbox" checked={d.music !== false} onChange={(e) => set('music', e.target.checked)} /> Background music when the guest opens the card</label>
            {d.music !== false && (
              <F label="Music: YouTube link (the song guests hear when they open the card)"><input type="url" value={d.musicYt || ''} onChange={(e) => set('musicYt', e.target.value)} placeholder="https://youtu.be/…" /></F>
            )}
            {d.music !== false && <p className="xm-hint">To skip an intro, add the start time to the link, e.g. <code>https://youtu.be/…?t=5</code> starts at 5 seconds.</p>}
            {ytWarn && <p className="xm-yt-warn" role="status">{ytWarn}</p>}
            <F label="Sign up by (RSVP date)"><input type="date" value={d.rsvpBy} onChange={(e) => set('rsvpBy', e.target.value)} /></F>
            <F label="Gift budget"><input value={d.budget} maxLength={40} onChange={(e) => set('budget', e.target.value)} placeholder="RM30–50" /></F>
            <div className="xm-two">
              <F label="Expected headcount"><input type="number" min={2} max={200} inputMode="numeric" value={headcount} onChange={(e) => setHeadcount(e.target.value)} placeholder="e.g. 12" /></F>
              <F label="Card language"><select value={d.lang} onChange={(e) => set('lang', e.target.value as Lang)}><option value="en">English</option><option value="ms">Bahasa Melayu</option></select></F>
            </div>
            <label className="xm-check"><input type="checkbox" checked={autoDraw} onChange={(e) => setAutoDraw(e.target.checked)} /> Draw by itself when the headcount is reached</label>
            <label className="xm-check"><input type="checkbox" checked={d.hintMode === 'theme'} onChange={(e) => set('hintMode', e.target.checked ? 'theme' : 'wish')} /> Ask for an interest or theme instead of a wishlist (e.g. travel, coffee). The Secret Santa picks a related gift.</label>
            <F label="A note for guests (optional)"><textarea rows={2} maxLength={400} value={d.note} onChange={(e) => set('note', e.target.value)} /></F>
          </div>

          <h3 className="xm-sub">Itinerary</h3>
          <p className="xm-hint">Shown on the card as the Itinerary, in this order. New cards start with arrival, lunch, Secret Santa, games, prize giving and goodbye.</p>
          <ItinEdit list={d.itinerary} setList={(l) => set('itinerary', l)} gameNames={gameNames('my')} />

          {d.askWhere && <>
            <h3 className="xm-sub">Online itinerary</h3>
            <p className="xm-hint">What guests who answer “not in Malaysia” see instead of the itinerary above. Leave it empty to show them the same one.</p>
            <ItinEdit list={online} setList={setOnline} gameNames={gameNames('online')} online
              extra={online.length === 0 && d.itinerary.length > 0 && <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => setOnline(d.itinerary.map((x) => ({ ...x })))}>Copy the itinerary above to start</button>} />
          </>}

          <h3 className="xm-sub">Game details</h3>
          <p className="xm-hint">Optional. Fill these in whenever the games are decided; the card shows them in this order, and “Details coming soon” until then. Anyone with this organiser link can edit them.</p>
          <ol className="xm-games-edit">
            {games.map((g, i) => (
              <li key={i} className="xm-game-edit">
                <div className="xm-game-edit-h">
                  <span>Game {i + 1}</span>
                  <span className="xm-game-edit-tools">
                    <button type="button" className="xm-x" aria-label={`Move game ${i + 1} up`} disabled={i === 0} onClick={() => moveGame(i, -1)}>↑</button>
                    <button type="button" className="xm-x" aria-label={`Move game ${i + 1} down`} disabled={i === games.length - 1} onClick={() => moveGame(i, 1)}>↓</button>
                    <button type="button" className="xm-x" aria-label={`Remove game ${i + 1}`} onClick={() => setGames(games.filter((_, j) => j !== i))}>×</button>
                  </span>
                </div>
                <div className="xm-grid">
                  <div className="xm-two">
                    <F label="Game"><input value={g.name} maxLength={80} onChange={(e) => setGame(i, { name: e.target.value })} placeholder="e.g. Christmas Pictionary" /></F>
                    <F label="When"><input value={g.time} maxLength={40} onChange={(e) => setGame(i, { time: e.target.value })} placeholder="e.g. 2 pm, after lunch" /></F>
                  </div>
                  <F label="How to play"><textarea rows={4} maxLength={800} value={g.rules} onChange={(e) => setGame(i, { rules: e.target.value })} placeholder="Teams, rules, how the winner is picked…" /></F>
                  <F label="What to bring (optional)"><input value={g.bring} maxLength={160} onChange={(e) => setGame(i, { bring: e.target.value })} placeholder="e.g. your phone, a pen" /></F>
                  {d.askWhere && (
                    <F label="Who sees this game">
                      <select value={g.who || 'all'} onChange={(e) => setGame(i, { who: e.target.value as GameWho })}>
                        <option value="all">Everyone</option>
                        <option value="my">Guests in Malaysia only (at the venue)</option>
                        <option value="online">Online guests only</option>
                      </select>
                    </F>
                  )}
                </div>
              </li>
            ))}
          </ol>
          {games.length < MAX_GAMES
            ? <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => setGames([...games, BLANK_GAME])}>+ Add another game</button>
            : <p className="xm-hint">That’s the most games a card can hold ({MAX_GAMES}).</p>}

          <div className="xm-savebar">
            <button type="button" className="xm-btn xm-btn-wine" disabled={!!busy} onClick={save}>{busy === 'save' ? 'Saving…' : 'Save details'}</button>
          </div>
        </section>
      </main>
    </div>
  );
}

/** One itinerary list: time, what happens, and an optional numbered list under a row (speakers in order, the games). */
function ItinEdit({ list, setList, gameNames, online = false, extra }: { list: ItineraryItem[]; setList: (l: ItineraryItem[]) => void; gameNames: string[]; online?: boolean; extra?: React.ReactNode }) {
  const patch = (i: number, p: Partial<ItineraryItem>) => setList(list.map((x, j) => (j === i ? { ...x, ...p } : x)));
  const pre = online ? 'Online ' : '';
  return (
    <>
      <ul className="xm-itin-edit">
        {list.map((it, i) => (
          <li key={i}>
            <input aria-label={pre + 'Time'} className="xm-it-t" value={it.time} maxLength={20} onChange={(e) => patch(i, { time: e.target.value })} />
            <input aria-label={pre + 'What happens'} value={it.item} maxLength={90} onChange={(e) => patch(i, { item: e.target.value })} />
            <button type="button" className="xm-x" aria-label={`Remove ${pre.toLowerCase()}row`} onClick={() => setList(list.filter((_, j) => j !== i))}>×</button>
            {it.sub ? (
              <div className="xm-it-sub">
                <label className="xm-field"><span>List under this row, one per line (e.g. the speakers in order, or the games)</span>
                  <textarea aria-label={pre + 'List under this row'} rows={Math.max(3, it.sub.length + 1)} value={it.sub.join('\n')} onChange={(e) => patch(i, { sub: e.target.value.split('\n').slice(0, 12).map((x) => x.slice(0, 90)) })} /></label>
                <div className="xm-row">
                  {gameNames.length > 0 && <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => patch(i, { sub: gameNames })}>Fill in the game names</button>}
                  <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => setList(list.map((x, j) => (j === i ? { time: x.time, item: x.item } : x)))}>Remove the list</button>
                </div>
              </div>
            ) : (
              <button type="button" className="xm-it-add" onClick={() => patch(i, { sub: [] })}>+ Add a list under this row (speakers, games…)</button>
            )}
          </li>
        ))}
      </ul>
      <div className="xm-row">
        {list.length < 15 && <button type="button" className="xm-btn xm-btn-quiet xm-btn-sm" onClick={() => setList([...list, { time: '', item: '' }])}>+ Add a row</button>}
        {extra}
      </div>
    </>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="xm-field"><span>{label}</span>{children}</label>;
}
