'use client';
import { useEffect, useState } from 'react';
import type { Details } from '@/lib/santa/core';
import { endTitleOf, fmtDate, fmtTime, gcalUrl, TX } from '@/lib/santa/text';
import { CopyBtn, LangToggle, Snow, Sprig, Star, useLang } from './bits';
import { Baubles, Bokeh, Gifts, Intro, useReveal } from './motion';
import { MusicButton, useCardMusic } from './music';
import { DecorDefs, Forest, HollyG, HollyH, Ico, Snowflake, TreeRow, Wreath } from './decor';
import { DecoCorner, DecoFan, DecoRule, designOf, FestiveCrest, FestiveSpray, Fireworks, NewYearCrest, PineSprig, RibbonBow, type Design } from './themes';

export type CardView = {
  id: string; details: Details; joined: number; headcount: number | null; open: boolean; closedWhy: string | null;
};

export default function XmasCard({ v, embed, preview = false }: { v: CardView; embed: { kind: string; src: string } | null; preview?: boolean }) {
  const [lang, setLang] = useLang(v.details.lang);
  const L = TX[lang];
  // "Are you in Malaysia?": the answer is kept on this phone; online guests see the meeting link where the venue was
  const [where, setWhereState] = useState<'my' | 'away' | null>(null);
  const [whereRead, setWhereRead] = useState(false); // the saved answer has been looked up (avoids a flash of the question)
  useEffect(() => { try { const w = localStorage.getItem('xm-where2-' + v.id); if (w === 'my' || w === 'away') setWhereState(w); } catch {} setWhereRead(true); }, [v.id]); // eslint-disable-line react-hooks/set-state-in-effect
  const setWhere = (w: 'my' | 'away') => { setWhereState(w); try { localStorage.setItem('xm-where2-' + v.id, w); } catch {} };
  const ask = !!v.details.askWhere;
  const away = ask && where === 'away';
  const meetOk = !!v.details.meetUrl && /^https:\/\//.test(v.details.meetUrl);
  const d = away ? { ...v.details, venue: L.online, address: meetOk ? v.details.meetUrl : '', mapUrl: '' } : v.details;
  const time = [fmtTime(d.start, lang), fmtTime(d.end, lang)].filter(Boolean).join(' – ');
  const cal = gcalUrl(d);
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
      {ask && whereRead && !where && !preview && (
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
            <div className="xm-wreath-wrap" aria-hidden="true"><Wreath /><Star className="xm-wreath-star" /></div>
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
            {time && <div data-rv><dt><Ico k="time" />{L.time}</dt><dd>{time}</dd></div>}
            {away ? (
              <div data-rv><dt><Ico k="venue" />{L.venue}</dt><dd>{L.online}
                {!meetOk && <span className="xm-addr">{L.meetSoon}</span>}</dd></div>
            ) : d.venue && (
              <div data-rv><dt><Ico k="venue" />{L.venue}</dt><dd>{d.venue}{d.address && <span className="xm-addr">{d.address}</span>}
                {d.mapUrl && <a className="xm-link" href={d.mapUrl} target="_blank" rel="noopener noreferrer">{L.openMap} ↗</a>}</dd></div>
            )}
            {d.dress && <div data-rv><dt><Ico k="dress" />{L.dress}</dt><dd>{d.dress}</dd></div>}
          </dl>
          {ask && where && (
            <p className="xm-where-switch" data-rv><button type="button" className="xm-linkbtn" onClick={() => setWhere(away ? 'my' : 'away')}>{away ? L.toPhysical : L.toOnline}</button></p>
          )}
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
                  <li key={i} style={{ '--i': i } as React.CSSProperties}><span className="xm-itin-t">{/^\d{2}:\d{2}$/.test(it.time) ? fmtTime(it.time, lang) : it.time}</span><span className="xm-itin-i">{it.item}</span></li>
                ))}
              </ol>
            </section>
          )}

          <GameDetails d={d} lang={lang} design={design} />

          {embed && (
            <section className="xm-sec" data-rv>
              <HollyH design={design}>{L.song}</HollyH>
              <div className={'xm-player xm-player-' + embed.kind}>
                <iframe src={embed.src} title={L.song} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" />
              </div>
            </section>
          )}

          {d.note && <p className="xm-note">{d.note}</p>}

          <div className="xm-card-foot" data-rv>
            {xm ? <TreeRow /> : ny ? <DecoRule /> : <Sprig />}
            {d.rsvpBy && <p className="xm-rsvp">{L.rsvpBy} <strong>{fmtDate(d.rsvpBy, lang, false)}</strong></p>}
            {cal && <a className="xm-btn xm-btn-ghost xm-btn-sm" href={cal} target="_blank" rel="noopener noreferrer">{L.addCal}</a>}
          </div>
        </article>

        <SantaSignup v={v} lang={lang} preview={preview} design={design} />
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
function GameDetails({ d, lang, design }: { d: Details; lang: 'en' | 'ms'; design: Design }) {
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
                {g.time && <div><dt>{L.gameTime}</dt><dd>{/^\d{2}:\d{2}$/.test(g.time) ? fmtTime(g.time, lang) : g.time}</dd></div>}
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
