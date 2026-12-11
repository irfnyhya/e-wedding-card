'use client';
import { useState } from 'react';
import { fmtDate, fmtTime, TX, type Lang } from '@/lib/santa/text';
import { LangToggle, Snow, Sprig, Star, useLang } from './bits';
import { BowG, DecorDefs, Forest, Garland, HollyG, Ico, Snowflake } from './decor';
import { Bokeh } from './motion';

export type RevealView = {
  me: { name: string; wish: string }; receiver: { name: string; wish: string } | null; drawn: boolean; redrawn: boolean;
  event: { id: string; title: string; date: string; start: string; end: string; venue: string; budget: string; lang: Lang };
};

export default function Reveal({ r, token }: { r: RevealView | null; token: string }) {
  const [lang, setLang] = useLang(r?.event.lang || 'en');
  const L = TX[lang];
  const [open, setOpen] = useState(false);

  if (!r) {
    return (
      <div className="xm xm-night"><DecorDefs /><Snow /><LangToggle lang={lang} set={setLang} />
        <main className="xm-main"><div className="xm-reveal"><Star className="xm-star-top" /><p className="xm-reveal-lead">{L.invalid}</p></div></main>
      </div>
    );
  }
  const e = r.event;
  return (
    <div className="xm xm-night xm-santapage">
      <DecorDefs />
      <Bokeh />
      <Snow />
      <Garland className="xm-top-garland" />
      <LangToggle lang={lang} set={setLang} />
      <main className="xm-main">
        <div className="xm-reveal">
          <Star className="xm-star-top" />
          <p className="xm-eyebrow xm-eyebrow-gold">Secret Santa · {e.title}</p>
          <p className="xm-hi">{L.hi(r.me.name)}</p>

          {r.drawn && r.receiver ? (
            <>
              <p className="xm-reveal-lead">{L.youAre}</p>
              <GiftBox open={open} onOpen={() => setOpen(true)} name={r.receiver.name} label={L.tapReveal} lang={lang} />
              {open && (
                <div className="xm-wishcard">
                  <svg className="xm-wc-holly" viewBox="-40 -40 80 80" aria-hidden="true"><HollyG s={1.15} r={-35} /></svg>
                  <Snowflake className="xm-wc-flake" />
                  <span className="xm-wc-ico"><Ico k="gift" /></span>
                  <p className="xm-eyebrow">{L.theirWish}</p>
                  <p className="xm-wish">{r.receiver.wish || L.noWish}</p>
                  <Sprig />
                  <dl className="xm-mini">
                    {e.budget && <div><dt><Ico k="budget" />{L.budget}</dt><dd>{e.budget}</dd></div>}
                    {e.date && <div><dt><Ico k="date" />{L.party}</dt><dd>{fmtDate(e.date, lang)}{e.start && `, ${fmtTime(e.start, lang)}`}</dd></div>}
                    {e.venue && <div><dt><Ico k="venue" />{L.venue}</dt><dd>{e.venue}</dd></div>}
                  </dl>
                  {r.redrawn && <p className="xm-small">{L.redrawn}</p>}
                  <p className="xm-secret">🤫 {L.secret}</p>
                </div>
              )}
            </>
          ) : (
            <>
              <GiftBox open={false} name="" label={lang === 'ms' ? 'Nanti dulu' : 'Not yet'} lang={lang} />
              <p className="xm-reveal-lead">{L.notYet}</p>
              <p className="xm-small xm-light">{L.notYetLead}</p>
            </>
          )}
          <MyWish token={token} initial={r.me.wish} lang={lang} />
          <a className="xm-link xm-link-light" href={`/xmas/${e.id}`}>{L.seeCard} →</a>
        </div>
      </main>
      <footer className="xm-end" aria-hidden="true">
        <p className="xm-end-script">{lang === 'ms' ? 'Selamat Hari Krismas' : 'Merry Christmas'}</p>
        <Forest />
      </footer>
    </div>
  );
}

/** A wrapped present. Tap it: the bow and lid fly off, sparkles burst and a card with the name rises out. */
function GiftBox({ open, onOpen, name, label, lang }: { open: boolean; onOpen?: () => void; name: string; label: string; lang: Lang }) {
  const Inner = (
    <>
      <span className="xm-gb-rays" />
      <span className="xm-gb-card">
        <Star className="xm-gb-star" />
        <span className="xm-gb-name">{open ? name : ''}</span>
        <Sprig />
      </span>
      <span className="xm-gb-body"><span className="xm-gb-rib" /><span className="xm-gb-ribh" /></span>
      <span className="xm-gb-lid">
        <span className="xm-gb-rib" />
        <svg className="xm-gb-bow" viewBox="-40 -24 80 60"><BowG s={1.45} fill="url(#xm-gold-bow)" /></svg>
      </span>
      <span className="xm-gb-tag"><span>{label}</span></span>
      <span className="xm-gb-burst">
        {Array.from({ length: 18 }, (_, i) => <b key={i} style={{ '--a': `${i * 20}deg`, '--d': `${90 + (i % 3) * 34}px` } as React.CSSProperties} />)}
      </span>
      <svg width="0" height="0" style={{ position: 'absolute' }} focusable="false">
        <defs><linearGradient id="xm-gold-bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3dda4" /><stop offset=".5" stopColor="#d2ad62" /><stop offset="1" stopColor="#9a7432" /></linearGradient></defs>
      </svg>
    </>
  );
  if (!onOpen) return <div className="xm-gbox is-wait" aria-hidden="true">{Inner}</div>;
  return (
    <button type="button" className={'xm-gbox' + (open ? ' is-open' : '')} onClick={onOpen} disabled={open} aria-expanded={open}
      aria-label={open ? name : (lang === 'ms' ? 'Buka hadiah' : 'Open the present')}>
      {Inner}
    </button>
  );
}

function MyWish({ token, initial, lang }: { token: string; initial: string; lang: Lang }) {
  const L = TX[lang];
  const [wish, setWish] = useState(initial), [state, setState] = useState<'' | 'busy' | 'ok' | 'err'>('');
  async function save() {
    setState('busy');
    const r = await fetch('/api/xmas/me', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token, wish }) }).catch(() => null);
    setState(r?.ok ? 'ok' : 'err');
  }
  return (
    <details className="xm-mywish">
      <summary>{L.myWish}</summary>
      <textarea value={wish} onChange={(e) => { setWish(e.target.value); setState(''); }} maxLength={300} rows={3} placeholder={L.wishPh} />
      <button type="button" className="xm-btn xm-btn-gold xm-btn-sm" onClick={save} disabled={state === 'busy'}>{state === 'ok' ? L.saved : L.save}</button>
      {state === 'err' && <p className="xm-err">{L.err.generic}</p>}
    </details>
  );
}
