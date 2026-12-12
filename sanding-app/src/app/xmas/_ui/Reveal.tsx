'use client';
import { useState } from 'react';
import { fmtDate, fmtTime, TX, type Lang } from '@/lib/santa/text';
import { LangToggle, Snow, Sprig, Star, useLang } from './bits';
import { SealedEnvelope } from './envelope';
import { DecorDefs, Forest, Garland, HollyG, Ico, Snowflake } from './decor';
import { Bokeh } from './motion';
import { designOf, Fireworks } from './themes';

export type RevealView = {
  me: { name: string; wish: string }; receiver: { name: string; wish: string } | null; drawn: boolean; redrawn: boolean;
  event: { id: string; title: string; date: string; start: string; end: string; venue: string; budget: string; lang: Lang; design?: string };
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
  const design = designOf(e.design);
  return (
    <div className={'xm xm-night xm-santapage xm-t-' + design}>
      <DecorDefs />
      {design !== 'festive' && <Bokeh />}
      {design === 'xmas' && <><Snow /><Garland className="xm-top-garland" /></>}
      {design === 'newyear' && <><Fireworks /><Snow gold density={0.45} /></>}
      <LangToggle lang={lang} set={setLang} />
      <main className="xm-main">
        <div className="xm-reveal">
          <Star className="xm-star-top" />
          <p className="xm-eyebrow xm-eyebrow-gold">Secret Santa · {e.title}</p>
          <p className="xm-hi">{L.hi(r.me.name)}</p>

          {r.drawn && r.receiver ? (
            <>
              <p className="xm-reveal-lead">{L.youAre}</p>
              <SealedEnvelope seal={design} className={'xm-env-reveal xm-env-' + design} open={open} onOpen={() => setOpen(true)} label={open ? r.receiver.name : (lang === 'ms' ? 'Buka sampul' : 'Open the envelope')}>
                <span className="xm-env-letter-eyebrow">Secret Santa</span>
                <span className="xm-env-letter-name">{open ? r.receiver.name : ''}</span>
                <Sprig />
              </SealedEnvelope>
              {!open && <p className="xm-intro-hint xm-reveal-hint">{lang === 'ms' ? 'Tekan cop lilin untuk buka' : 'Break the wax seal to open'}</p>}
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
              <SealedEnvelope seal={design} className={'xm-env-reveal xm-env-' + design} open={false} label={L.notYet}><span /></SealedEnvelope>
              <p className="xm-reveal-lead">{L.notYet}</p>
              <p className="xm-small xm-light">{L.notYetLead}</p>
            </>
          )}
          <MyWish token={token} initial={r.me.wish} lang={lang} />
          <a className="xm-link xm-link-light" href={`/xmas/${e.id}`}>{L.seeCard} →</a>
        </div>
      </main>
      <footer className="xm-end" aria-hidden="true">
        <p className="xm-end-script">{design === 'newyear' ? (lang === 'ms' ? 'Selamat Tahun Baru' : 'Cheers to 2027') : design === 'festive' ? (lang === 'ms' ? 'Salam Musim Perayaan' : 'Warmest wishes') : lang === 'ms' ? 'Selamat Hari Krismas' : 'Merry Christmas'}</p>
        {design === 'xmas' && <Forest />}
      </footer>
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
