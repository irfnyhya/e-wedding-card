'use client';
import { useState } from 'react';
import { fmtDate, fmtTime, TX, type Lang } from '@/lib/santa/text';
import { LangToggle, Snow, Sprig, Star, useLang } from './bits';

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
      <div className="xm xm-night"><Snow /><LangToggle lang={lang} set={setLang} />
        <main className="xm-main"><div className="xm-reveal"><Star className="xm-star-top" /><p className="xm-reveal-lead">{L.invalid}</p></div></main>
      </div>
    );
  }
  const e = r.event;
  return (
    <div className="xm xm-night">
      <Snow />
      <LangToggle lang={lang} set={setLang} />
      <main className="xm-main">
        <div className="xm-reveal">
          <Star className="xm-star-top" />
          <p className="xm-eyebrow xm-eyebrow-gold">Secret Santa · {e.title}</p>
          <p className="xm-hi">{L.hi(r.me.name)}</p>

          {r.drawn && r.receiver ? (
            <>
              <p className="xm-reveal-lead">{L.youAre}</p>
              <button type="button" className={'xm-envelope' + (open ? ' is-open' : '')} onClick={() => setOpen(true)} aria-expanded={open} aria-label={open ? r.receiver.name : L.tapReveal}>
                <span className="xm-env-flap" aria-hidden="true" />
                <span className="xm-env-seal" aria-hidden="true"><Star /></span>
                <span className="xm-env-name">{open ? r.receiver.name : L.tapReveal}</span>
              </button>
              {open && (
                <div className="xm-wishcard">
                  <p className="xm-eyebrow">{L.theirWish}</p>
                  <p className="xm-wish">{r.receiver.wish || L.noWish}</p>
                  <Sprig />
                  <dl className="xm-mini">
                    {e.budget && <div><dt>{L.budget}</dt><dd>{e.budget}</dd></div>}
                    {e.date && <div><dt>{L.party}</dt><dd>{fmtDate(e.date, lang)}{e.start && `, ${fmtTime(e.start, lang)}`}</dd></div>}
                    {e.venue && <div><dt>{L.venue}</dt><dd>{e.venue}</dd></div>}
                  </dl>
                  {r.redrawn && <p className="xm-small">{L.redrawn}</p>}
                  <p className="xm-secret">🤫 {L.secret}</p>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="xm-reveal-lead">{L.notYet}</p>
              <p className="xm-small xm-light">{L.notYetLead}</p>
            </>
          )}
          <MyWish token={token} initial={r.me.wish} lang={lang} />
          <a className="xm-link xm-link-light" href={`/xmas/${e.id}`}>{L.seeCard} →</a>
        </div>
      </main>
    </div>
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
