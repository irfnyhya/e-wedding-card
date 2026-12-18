'use client';
import { useEffect, useState } from 'react';
import type { Details } from '@/lib/santa/core';
import { asHHMM, endTitleOf, fmtDate, fmtTime, forGuest, germanText, germanTime, icsFile, outlookUrl, TX, type CalEvent } from '@/lib/santa/text';
import { CopyBtn, LangToggle, Snow, Sprig, useLang } from './bits';
import { Baubles, Bokeh, Gifts, Intro, useReveal } from './motion';
import { MusicButton, useCardMusic } from './music';
import { DecorDefs, Forest, HollyG, HollyH, Ico, Snowflake, TnexSeal, TreeRow } from './decor';
import { DecoCorner, DecoFan, DecoRule, designOf, FestiveCrest, FestiveSpray, Fireworks, NewYearCrest, PineSprig, RibbonBow, type Design } from './themes';

export type CardView = {
  id: string; details: Details; joined: number; headcount: number | null; open: boolean; closedWhy: string | null;
};

// the song plays from the music button; there is no visible player any more
export default function XmasCard({ v, preview = false }: { v: CardView; preview?: boolean }) {
  const [lang, setLang] = useLang(v.details.lang);
  const L = TX[lang];
  // "Are you in Malaysia?": online guests see the meeting link where the venue was
  const [where, setWhereState] = useState<'my' | 'away' | null>(null);
  // asked every time the link is opened, so the answer is not saved
  const setWhere = (w: 'my' | 'away') => setWhereState(w);
  const ask = !!v.details.askWhere;
  const away = ask && where === 'away';
  const meetOk = !!v.details.meetUrl && /^https:\/\//.test(v.details.meetUrl);
  // an askWhere card has two versions: each guest gets their own itinerary and only the games meant for them
  const mine = ask ? forGuest(v.details, away) : { itinerary: v.details.itinerary, games: v.details.games || [], start: v.details.start, end: v.details.end };
  const d = { ...(away ? { ...v.details, venue: L.online, address: meetOk ? v.details.meetUrl : '', mapUrl: '' } : v.details), ...mine };
  // games exist, but none for this guest: leave the section out instead of saying "coming soon"
  const noGamesForMe = mine.games.length === 0 && (v.details.games || []).length > 0;
  const time = [fmtTime(d.start, lang), fmtTime(d.end, lang)].filter(Boolean).join(' – ');
  // online guests can get every time in German time as well
  const de = away && !!v.details.deTime;
  const clock = (t: string) => fmtTime(asHHMM(t) || t, lang);
  // Malay times are long ("12:10 tengah hari") and the time column is narrow: the part of the day goes on a line of its own
  const itinTime = (t: string) => {
    const s = clock(t), cut = lang === 'ms' && asHHMM(t) ? s.indexOf(' ') : -1;
    return cut < 0 ? s : <>{s.slice(0, cut)}<span className="xm-itin-de">{s.slice(cut + 1)}</span></>;
  };
  const timeDe = de ? [d.start, d.end].map((t) => fmtTime(germanTime(t, d.date), lang)).filter(Boolean).join(' – ') : '';
  // one calendar entry per kind of guest: the venue and its times, or the meeting link and the online times
  const online = away || (!ask && !d.venue && meetOk);
  const calEvent: CalEvent = {
    uid: `${v.id}-${online ? 'online' : 'venue'}@xmas-card`, title: d.title, date: d.date, start: d.start, end: d.end,
    location: online ? (meetOk ? v.details.meetUrl : L.online) : [v.details.venue, v.details.address].filter(Boolean).join(', '),
    lines: [
      ...(online || !ask ? (meetOk ? [`${L.calJoin}: ${v.details.meetUrl}`] : []) : []),
      ...(!online && v.details.mapUrl ? [`${L.calMap}: ${v.details.mapUrl}`] : []),
      ...(d.dress ? [`${L.dress}: ${d.dress}`] : []),
      ...(d.itinerary.length ? ['', `${L.itinerary}:`] : []),
      ...d.itinerary.flatMap((it) => [[clock(it.time), it.item].filter(Boolean).join('  '), ...(it.sub || []).map((x, k) => `   ${k + 1}. ${x}`)]),
    ],
  };
  const calUrl = outlookUrl(calEvent);
  const saveIcs = () => {
    const url = URL.createObjectURL(new Blob([icsFile(calEvent)], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = (d.title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'party') + '.ics';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const [opened, setOpened] = useState(preview);
  const ref = useReveal(opened);
  const music = useCardMusic(!preview && d.music !== false, d.musicYt || '', d.song || '');
  const design = designOf(d.design);
  const xm = design === 'xmas', ny = design === 'newyear', fe = design === 'festive';

  return (
    <div className={`xm xm-night xm-cardpage xm-t-${design}` + (opened ? ' is-opened' : '')} ref={ref}>
      <DecorDefs />
      {!preview && <Intro design={design} title={d.title} lang={lang} onOpen={() => { setOpened(true); music.startFromTap(); }} />}
      {!fe && <Bokeh />}
      {xm && <Snow />}
      {ny && <><Fireworks /><Snow gold density={0.45} /></>}
      <LangToggle lang={lang} set={setLang} />
      {/* asked first, as soon as the link opens, before the envelope */}
      {ask && !where && !preview && (
        <div className="xm-where" role="dialog" aria-modal="true" aria-labelledby="xm-where-h">
          <div className="xm-where-card">
            <h2 id="xm-where-h" className="xm-where-h">{L.where}</h2>
            <p className="xm-where-lead">{L.whereLead}</p>
            <div className="xm-where-btns">
              <button type="button" className="xm-btn xm-btn-wine" onClick={() => setWhere('my')} autoFocus>{L.whereYes}</button>
              <button type="button" className="xm-btn xm-btn-quiet" onClick={() => setWhere('away')}>{L.whereNo}</button>
            </div>
          </div>
        </div>
      )}
      {music.enabled && opened && <MusicButton playing={music.playing} wanted={music.wanted} onToggle={music.toggle} lang={lang} />}
      {xm && <Baubles ready={opened} />}
      <main className="xm-main">
        <article className="xm-card" aria-labelledby="xm-title">
          {xm && <>
            <div className="xm-wreath-wrap" aria-hidden="true"><TnexSeal /></div>
            <Snowflake className="xm-flake-a" /><Snowflake className="xm-flake-b" /><Snowflake className="xm-flake-c" />
            <svg className="xm-corner xm-corner-l" viewBox="-40 -40 80 80" aria-hidden="true"><HollyG s={1.1} r={-30} /></svg>
            <svg className="xm-corner xm-corner-r" viewBox="-40 -40 80 80" aria-hidden="true"><HollyG s={1.1} r={210} /></svg>
          </>}
          {ny && <>
            <DecoCorner className="xm-dc xm-dc-tl" /><DecoCorner className="xm-dc xm-dc-tr" /><DecoCorner className="xm-dc xm-dc-bl" /><DecoCorner className="xm-dc xm-dc-br" />
            <DecoFan className="xm-ny-water" />
          </>}
          {fe && <>
            <span className="xm-ribbon" aria-hidden="true" /><RibbonBow className="xm-card-bow" />
            <FestiveSpray className="xm-fspray-bl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="xm-card-holly" src="/assets/xmas/pd-prang-holly.webp" alt="" aria-hidden="true" width={600} height={1021} />
          </>}
          <div className="xm-arch">
            {ny ? <NewYearCrest lang={lang} /> : fe ? <FestiveCrest lang={lang} /> : <p className="xm-script">{lang === 'ms' ? 'Jemputan' : 'You’re invited'}</p>}
            <h1 id="xm-title" className="xm-title">{d.title}</h1>
            {d.host && <p className="xm-host">{L.host} {d.host}</p>}
            {ny ? <DecoRule /> : <Sprig />}
          </div>
          {/* a real print on the card, framed like a plate in a book (public domain, The Met) */}
          {xm && <Plate src="/assets/xmas/gifts-2027.svg" w={1200} h={854} credit="Wrapped gifts under gold New Year fireworks, 2027" source="" />}
          {ny && <Plate src="/assets/xmas/pd-kiyochika-fireworks.webp" w={1400} h={915} credit="Kobayashi Kiyochika, Fireworks at Ikenohata, 1881" />}

          <dl className="xm-facts">
            {d.date && <div data-rv><dt><Ico k="date" />{L.date}</dt><dd>{fmtDate(d.date, lang)}</dd></div>}
            {time && <div data-rv><dt><Ico k="time" />{L.time}</dt><dd>{time}{timeDe && <> <span className="xm-tz">{L.myTime}</span><span className="xm-addr">{timeDe} {L.deTime}</span></>}</dd></div>}
            {away ? (
              <div data-rv><dt><Ico k="venue" />{L.venue}</dt><dd>{L.online}
                {!meetOk && <span className="xm-addr">{L.meetSoon}</span>}</dd></div>
            ) : d.venue && (
              <div data-rv><dt><Ico k="venue" />{L.venue}</dt><dd>{d.venue}{d.address && <span className="xm-addr">{d.address}</span>}
                {d.mapUrl && <a className="xm-link" href={d.mapUrl} target="_blank" rel="noopener noreferrer">{L.openMap} ↗</a>}</dd></div>
            )}
            {d.dress && <div data-rv><dt><Ico k="dress" />{L.dress}</dt><dd>{d.dress}</dd></div>}
          </dl>
          {(!ask || away) && meetOk && (
            <p className="xm-meet" data-rv>
              <a className="xm-btn xm-btn-wine" href={d.meetUrl} target="_blank" rel="noopener noreferrer">{L.meet} ↗</a>
              <span className="xm-meet-note">{L.meetNote}</span>
            </p>
          )}

          {d.itinerary.length > 0 && (
            <section className="xm-sec" data-rv>
              <HollyH design={design}>{L.itinerary}</HollyH>
              <ol className="xm-itin">
                {d.itinerary.map((it, i) => (
                  <li key={i} style={{ '--i': i } as React.CSSProperties}><span className="xm-itin-t">{itinTime(it.time)}{de && germanTime(it.time, d.date) && <span className="xm-itin-de">{fmtTime(germanTime(it.time, d.date), lang)} DE</span>}</span><span className="xm-itin-i">{it.item}{it.sub && it.sub.length > 0 && <span className="xm-itin-sub" role="list">{it.sub.map((x, k) => <span key={k} role="listitem"><span className="xm-itin-n">{k + 1}.</span><span>{x}</span></span>)}</span>}</span></li>
                ))}
              </ol>
            </section>
          )}

          {!noGamesForMe && <GameDetails d={d} lang={lang} design={design} de={de} />}


          <div className="xm-card-foot" data-rv>
            {xm ? <TreeRow /> : ny ? <DecoRule /> : <Sprig />}
            {/* the sign-up date is for the Secret Santa, which online guests are not in */}
            {d.rsvpBy && !away && <p className="xm-rsvp">{L.rsvpBy} <strong>{fmtDate(d.rsvpBy, lang, false)}</strong></p>}
            {calUrl && <>
              <a className="xm-btn xm-btn-ghost xm-btn-sm" href={calUrl} target="_blank" rel="noopener noreferrer">{L.addCal}</a>
              <button type="button" className="xm-cal-ics" onClick={saveIcs}>{L.addIcs}</button>
            </>}
          </div>
        </article>

        {/* online guests are not in the gift exchange, so they get no Secret Santa */}
        {!away && <SantaSignup v={v} lang={lang} preview={preview} design={design} />}
      </main>
      <footer className="xm-end" aria-hidden="true">
        {xm && <><p className="xm-end-script">{endTitleOf(d, lang)}</p><Forest /></>}
        {ny && <><DecoFan className="xm-end-fan" /><p className="xm-end-script">{lang === 'ms' ? 'Selamat Tahun Baru' : 'Cheers to 2027'}</p><p className="xm-end-small">{lang === 'ms' ? 'Jumpa anda di sana' : 'See you there'}</p></>}
        {fe && <><p className="xm-end-script">{lang === 'ms' ? 'Salam Musim Perayaan' : 'Warmest wishes'}</p><p className="xm-end-small">{lang === 'ms' ? 'Krismas dan Tahun Baru 2027' : 'for Christmas and the New Year'}</p><svg className="xm-end-sprigs" viewBox="0 0 240 60" aria-hidden="true"><FestivePair /></svg></>}
      </footer>
    </div>
  );
}

function SantaSignup({ v, lang, preview, design }: { v: CardView; lang: 'en' | 'ms'; preview: boolean; design: Design }) {
  const L = TX[lang];
  const theme = v.details.hintMode === 'theme';
  const [name, setName] = useState(''), [wish, setWish] = useState(''), [wish2027, setWish2027] = useState('');
  const [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const [mine, setMine] = useState<{ token: string; name: string } | null>(null);
  const [joined, setJoined] = useState(v.joined);
  const storeKey = 'xmas:' + v.id;
  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(storeKey) || 'null'); if (s?.token) setMine(s); } catch { /* ignore */ } // eslint-disable-line react-hooks/set-state-in-effect
  }, [storeKey]);
  const myLink = mine ? `${location.origin}/xmas/s/${mine.token}` : '';

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (preview) return;
    setBusy(true); setErr('');
    const hp = (new FormData(e.currentTarget).get('website') as string) || '';
    const r = await fetch('/api/xmas/join', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: v.id, name, wish, wish2027, website: hp }) }).catch(() => null);
    const b = await r?.json().catch(() => null);
    setBusy(false);
    if (!r?.ok || !b?.token) { setErr(L.err[b?.error] || L.err.generic); return; }
    const m = { token: b.token as string, name: name.trim() };
    localStorage.setItem(storeKey, JSON.stringify(m)); setMine(m); setJoined((n) => n + 1);
  }

  return (
    <section className="xm-santa" aria-labelledby="xm-santa-h">
      <Gifts design={design} />
      <h2 data-rv id="xm-santa-h" className="xm-santa-h">{L.santaTitle}</h2>
      <p className="xm-santa-lead">{L.santaLead}</p>
      {v.details.note && <p className="xm-santa-note" data-rv>{v.details.note}</p>}
      <div className="xm-chips">
        {v.details.budget && <span className="xm-chip">{L.budget}: <strong>{v.details.budget}</strong></span>}
        <span className="xm-chip">{L.joined(joined, v.headcount)}</span>
      </div>

      <div className="xm-tagwrap" data-rv>
      <span className="xm-twine" aria-hidden="true" />
      <div className="xm-tag">
        <span className="xm-tag-hole" aria-hidden="true" />
        {design !== 'newyear' && <svg className="xm-tag-holly" viewBox="-40 -30 80 60" aria-hidden="true"><HollyG s={0.9} r={-15} /></svg>}
        {mine ? (
          <div className="xm-done">
            <p className="xm-done-h">{L.youreIn(mine.name)}</p>
            <p className="xm-small">{L.keepLink}</p>
            <div className="xm-linkrow"><code>{myLink.replace(/^https?:\/\//, '')}</code><CopyBtn text={myLink} lang={lang} /></div>
            <a className="xm-btn xm-btn-wine" href={myLink}>{L.openMine}</a>
          </div>
        ) : !v.open ? (
          <p className="xm-closed">{L.closed[(v.closedWhy || 'closed') as keyof typeof L.closed] || L.closed.closed}</p>
        ) : (
          <form onSubmit={submit} className="xm-form">
            <label className="xm-field"><span>{L.name}</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} required minLength={2} placeholder={L.namePh} autoComplete="name" /></label>
            <label className="xm-field"><span>{theme ? L.theme.wish : L.wish}</span>
              <textarea value={wish} onChange={(e) => setWish(e.target.value)} maxLength={300} rows={theme ? 2 : 3} placeholder={theme ? L.theme.wishPh : L.wishPh} />
              {theme && <small className="xm-field-note">{L.theme.wishNote}</small>}</label>
            <label className="xm-field"><span>{L.wish2027}</span>
              <textarea value={wish2027} onChange={(e) => setWish2027(e.target.value)} maxLength={300} rows={2} required minLength={2} placeholder={L.wish2027Ph} />
              <small className="xm-field-note">{L.wish2027Note}</small></label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="xm-hp" aria-hidden="true" />
            {err && <p className="xm-err" role="alert">{err}</p>}
            <button className="xm-btn xm-btn-wine" disabled={busy}>{busy ? L.joining : L.join}</button>
          </form>
        )}
      </div>
      </div>
    </section>
  );
}

/** Two pine sprigs meeting under the festive footer line, berries in the middle. */
function FestivePair() {
  return (
    <g>
      <PineSprig x={118} y={34} r={192} s={1.05} berries={false} />
      <PineSprig x={122} y={34} r={-12} s={1.05} berries={false} />
      {[[120, 30], [114, 35], [126, 35]].map(([bx, by], i) => <g key={i}><circle cx={bx} cy={by} r="3.6" fill="#752329" /><circle cx={bx - 1} cy={by - 1.2} r="1.1" fill="#fff" opacity=".55" /></g>)}
    </g>
  );
}

/** A public-domain print set into the card with a mount and a one-line credit. */
/** source: who made the picture, shown under it; '' for the card's own illustrations (no caption) */
function Plate({ src, w, h, credit, source = 'The Met, public domain' }: { src: string; w: number; h: number; credit: string; source?: string }) {
  return (
    <figure className="xm-plate" data-rv>
      <span className="xm-plate-mount">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={credit} width={w} height={h} loading="lazy" decoding="async" />
      </span>
      {source && <figcaption>{credit} · {source}</figcaption>}
    </figure>
  );
}

/**
 * The party games, in the organiser's order. Filled in later from the organiser page; until then the section says
 * details are coming, so guests know games are planned and where to look.
 */
function GameDetails({ d, lang, design, de = false }: { d: Details; lang: 'en' | 'ms'; design: Design; de?: boolean }) {
  const L = TX[lang];
  const games = d.games || [];
  return (
    <section className="xm-sec xm-game" data-rv aria-labelledby="xm-game-h">
      <HollyH design={design}><span id="xm-game-h">{games.length > 1 ? L.games : L.game}</span></HollyH>
      {games.length === 0 ? <p className="xm-game-soon">{L.gameSoon}</p> : (
        <ol className="xm-game-list">
          {games.map((g, i) => (
            <li key={i} className="xm-game-box">
              {games.length > 1 && <span className="xm-game-no">{L.gameNo(i + 1)}</span>}
              <h3 className="xm-game-name">{g.name || L.gameNo(i + 1)}</h3>
              <dl className="xm-game-facts">
                {g.time && <div><dt>{L.gameTime}</dt><dd>{/^\d{2}:\d{2}$/.test(g.time) ? fmtTime(g.time, lang) : g.time}{de && germanText(g.time, d.date, lang) && <span className="xm-addr">{germanText(g.time, d.date, lang)} {L.deTime}</span>}</dd></div>}
                {g.rules && <div><dt>{L.gameRules}</dt><dd className="xm-game-rules">{g.rules}</dd></div>}
                {g.bring && <div><dt>{L.gameBring}</dt><dd>{g.bring}</dd></div>}
              </dl>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
