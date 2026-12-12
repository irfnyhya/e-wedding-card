'use client';
import { useEffect, useState } from 'react';
import type { Details } from '@/lib/santa/core';
import { fmtDate, fmtTime, gcalUrl, TX } from '@/lib/santa/text';
import { CopyBtn, LangToggle, Snow, Sprig, Star, useLang } from './bits';
import { Baubles, Bokeh, Gifts, Intro, useReveal } from './motion';
import { MusicButton, useCardMusic } from './music';
import { DecorDefs, Forest, HollyG, HollyH, Ico, Snowflake, TreeRow, Wreath } from './decor';

export type CardView = {
  id: string; details: Details; joined: number; headcount: number | null; open: boolean; closedWhy: string | null;
};

export default function XmasCard({ v, embed, preview = false }: { v: CardView; embed: { kind: string; src: string } | null; preview?: boolean }) {
  const d = v.details;
  const [lang, setLang] = useLang(d.lang);
  const L = TX[lang];
  const time = [fmtTime(d.start, lang), fmtTime(d.end, lang)].filter(Boolean).join(' – ');
  const cal = gcalUrl(d);
  const [opened, setOpened] = useState(preview);
  const ref = useReveal(opened);
  const music = useCardMusic(!preview && d.music !== false, d.musicYt || '', d.song || '');

  return (
    <div className={'xm xm-night xm-cardpage' + (opened ? ' is-opened' : '')} ref={ref}>
      <DecorDefs />
      {!preview && <Intro title={d.title} lang={lang} onOpen={() => { setOpened(true); music.startFromTap(); }} />}
      <Bokeh />
      <Snow />
      <LangToggle lang={lang} set={setLang} />
      {music.enabled && opened && <MusicButton playing={music.playing} wanted={music.wanted} onToggle={music.toggle} lang={lang} />}
      <Baubles ready={opened} />
      <main className="xm-main">
        <article className="xm-card" aria-labelledby="xm-title">
          <div className="xm-wreath-wrap" aria-hidden="true"><Wreath /><Star className="xm-wreath-star" /></div>
          <Snowflake className="xm-flake-a" /><Snowflake className="xm-flake-b" /><Snowflake className="xm-flake-c" />
          <svg className="xm-corner xm-corner-l" viewBox="-40 -40 80 80" aria-hidden="true"><HollyG s={1.1} r={-30} /></svg>
          <svg className="xm-corner xm-corner-r" viewBox="-40 -40 80 80" aria-hidden="true"><HollyG s={1.1} r={210} /></svg>
          <div className="xm-arch">
            <p className="xm-script">{lang === 'ms' ? 'Jemputan' : 'You’re invited'}</p>
            <h1 id="xm-title" className="xm-title">{d.title}</h1>
            {d.host && <p className="xm-host">{L.host} {d.host}</p>}
            <Sprig />
          </div>

          <dl className="xm-facts">
            {d.date && <div data-rv><dt><Ico k="date" />{L.date}</dt><dd>{fmtDate(d.date, lang)}</dd></div>}
            {time && <div data-rv><dt><Ico k="time" />{L.time}</dt><dd>{time}</dd></div>}
            {d.venue && (
              <div data-rv><dt><Ico k="venue" />{L.venue}</dt><dd>{d.venue}{d.address && <span className="xm-addr">{d.address}</span>}
                {d.mapUrl && <a className="xm-link" href={d.mapUrl} target="_blank" rel="noopener noreferrer">{L.openMap} ↗</a>}</dd></div>
            )}
            {d.dress && <div data-rv><dt><Ico k="dress" />{L.dress}</dt><dd>{d.dress}</dd></div>}
          </dl>

          {d.itinerary.length > 0 && (
            <section className="xm-sec" data-rv>
              <HollyH>{L.itinerary}</HollyH>
              <ol className="xm-itin">
                {d.itinerary.map((it, i) => (
                  <li key={i} style={{ '--i': i } as React.CSSProperties}><span className="xm-itin-t">{/^\d{2}:\d{2}$/.test(it.time) ? fmtTime(it.time, lang) : it.time}</span><span className="xm-itin-i">{it.item}</span></li>
                ))}
              </ol>
            </section>
          )}

          {embed && (
            <section className="xm-sec" data-rv>
              <HollyH>{L.song}</HollyH>
              <div className={'xm-player xm-player-' + embed.kind}>
                <iframe src={embed.src} title={L.song} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" />
              </div>
            </section>
          )}

          {d.note && <p className="xm-note">{d.note}</p>}

          <div className="xm-card-foot" data-rv>
            <TreeRow />
            {d.rsvpBy && <p className="xm-rsvp">{L.rsvpBy} <strong>{fmtDate(d.rsvpBy, lang, false)}</strong></p>}
            {cal && <a className="xm-btn xm-btn-ghost xm-btn-sm" href={cal} target="_blank" rel="noopener noreferrer">{L.addCal}</a>}
          </div>
        </article>

        <SantaSignup v={v} lang={lang} preview={preview} />
        {!preview && <p className="xm-reset"><button type="button" className="xm-btn xm-btn-ghost xm-btn-sm" onClick={() => resetCard(v.id, L.resetAsk)}>{L.reset}</button></p>}
      </main>
      <footer className="xm-end" aria-hidden="true">
        <p className="xm-end-script">{lang === 'ms' ? 'Selamat Hari Krismas' : 'Merry Christmas'}</p>
        <Forest />
      </footer>
    </div>
  );
}

// Clears what this phone remembers about the card (the saved sign-up) and starts again from the envelope.
// The guest's Secret Santa entry on the server is not touched.
function resetCard(id: string, ask: string) {
  if (!confirm(ask)) return;
  try { localStorage.removeItem('xmas:' + id); } catch { /* ignore */ }
  window.scrollTo(0, 0);
  location.reload();
}

function SantaSignup({ v, lang, preview }: { v: CardView; lang: 'en' | 'ms'; preview: boolean }) {
  const L = TX[lang];
  const [name, setName] = useState(''), [wish, setWish] = useState('');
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
    const r = await fetch('/api/xmas/join', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: v.id, name, wish, website: hp }) }).catch(() => null);
    const b = await r?.json().catch(() => null);
    setBusy(false);
    if (!r?.ok || !b?.token) { setErr(L.err[b?.error] || L.err.generic); return; }
    const m = { token: b.token as string, name: name.trim() };
    localStorage.setItem(storeKey, JSON.stringify(m)); setMine(m); setJoined((n) => n + 1);
  }

  return (
    <section className="xm-santa" aria-labelledby="xm-santa-h">
      <Gifts />
      <p className="xm-eyebrow xm-eyebrow-gold" data-rv>{L.santaEyebrow}</p>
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
        <svg className="xm-tag-holly" viewBox="-40 -30 80 60" aria-hidden="true"><HollyG s={0.9} r={-15} /></svg>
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
            <label className="xm-field"><span>{L.wish}</span>
              <textarea value={wish} onChange={(e) => setWish(e.target.value)} maxLength={300} rows={3} placeholder={L.wishPh} /></label>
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
