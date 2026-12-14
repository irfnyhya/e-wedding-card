'use client';
// Opening envelope, hanging baubles, gold bokeh, gift boxes and scroll reveals for the Christmas card.
// All drawn here (SVG/CSS), nothing copied. Every animation stops for prefers-reduced-motion (xmas.css).
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/santa/text';
import { Snow } from './bits';
import { Forest, Garland, TreeG } from './decor';
import { SealedEnvelope } from './envelope';
import { DecoFan, Fireworks, RibbonBow, type Design } from './themes';

/** Adds .is-in to every [data-rv] inside the root when it scrolls into view (once). */
export function useReveal(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current; if (!root || !enabled) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-rv]'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((list) => {
      for (const en of list) if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [enabled]);
  return ref;
}

/** Full-screen sealed envelope. Tap the seal: it pops, the flap opens, the card slides out, the cover lifts. */
export function Intro({ title, lang, onOpen, design = 'xmas' }: { title: string; lang: Lang; onOpen: () => void; design?: Design }) {
  const [stage, setStage] = useState<'shut' | 'opening' | 'gone'>('shut');
  useEffect(() => {
    if (stage === 'gone') { document.documentElement.style.overflow = ''; return; }
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [stage]);
  if (stage === 'gone') return null;
  const open = () => {
    if (stage !== 'shut') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setStage('opening'); onOpen();
    setTimeout(() => setStage('gone'), reduced ? 50 : 2900);
  };
  return (
    <div className={`xm-intro xm-intro-${design}` + (stage === 'opening' ? ' is-opening' : '')} role="dialog" aria-label={title}>
      {design !== 'festive' && <Bokeh />}
      {design === 'xmas' && <><Snow /><Garland className="xm-intro-garland" /></>}
      {design === 'newyear' && <><Fireworks className="xm-intro-fw" /><Snow gold density={0.5} /></>}
      {/* public-domain prints, see public/assets/CREDITS.md */}
      {design === 'newyear' && <span className="xm-intro-print" aria-hidden="true" />}
      {design === 'festive' && <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="xm-intro-holly xm-intro-holly-r" src="/assets/xmas/pd-holly-leaves.webp" alt="" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="xm-intro-holly xm-intro-holly-l" src="/assets/xmas/pd-prang-holly.webp" alt="" aria-hidden="true" />
      </>}
      <div className="xm-intro-stage">
        {design === 'newyear' ? <DecoFan className="xm-intro-fan" /> : design === 'festive' ? <RibbonBow className="xm-intro-bow" />
          : <p className="xm-intro-kicker"><span />{lang === 'ms' ? 'Jemputan istimewa' : 'A little invitation'}<span /></p>}
        <SealedEnvelope seal={design} className={'xm-env-' + design} open={stage !== 'shut'} onOpen={open} label={lang === 'ms' ? 'Buka jemputan' : 'Open the invitation'}>
          <span className="xm-env-letter-script">{design === 'newyear' ? (lang === 'ms' ? 'Tahun Baru 2027' : 'Happy New Year') : design === 'festive' ? (lang === 'ms' ? 'Salam perayaan' : 'Season’s Greetings') : lang === 'ms' ? 'Jemputan' : 'You’re invited'}</span>
          <span className="xm-env-letter-title">{title}</span>
        </SealedEnvelope>
        <p className="xm-intro-hint">{lang === 'ms' ? 'Tekan cop lilin untuk buka' : 'Break the wax seal to open'}</p>
      </div>
      {design === 'xmas' && <Forest className="xm-intro-forest" />}
    </div>
  );
}

/** Soft gold light circles drifting in the background. */
export function Bokeh() {
  const dots = [
    [8, 14, 90, 0], [82, 9, 130, 2], [66, 38, 70, 4], [14, 62, 110, 1], [88, 70, 80, 3], [40, 86, 120, 5], [50, 22, 60, 6],
  ];
  return (
    <div className="xm-bokeh" aria-hidden="true">
      {dots.map(([x, y, s, d], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${-d * 2.3}s` }} />)}
    </div>
  );
}

/** One bauble: cap, ring, glossy ball with a painted band. */
function Bauble({ c1, c2, band, id }: { c1: string; c2: string; band: string; id: string }) {
  return (
    <svg viewBox="0 0 60 78" className="xm-bauble-svg">
      <defs>
        <radialGradient id={`bg-${id}`} cx="36%" cy="34%" r="70%">
          <stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} />
        </radialGradient>
      </defs>
      <path d="M30 0 V10" stroke="#edcf6b" strokeWidth="1" />
      <circle cx="30" cy="11" r="3.2" fill="none" stroke="#edcf6b" strokeWidth="1.4" />
      <rect x="23" y="13" width="14" height="7" rx="1.5" fill="#d7ad49" />
      <path d="M23 15.5 H37 M23 18 H37" stroke="#957323" strokeWidth=".6" />
      <circle cx="30" cy="47" r="28" fill={`url(#bg-${id})`} />
      <path d="M3.5 44 Q30 54 56.5 44 M4.2 52 Q30 62 55.8 52" stroke={band} strokeWidth="1.1" fill="none" opacity=".9" />
      {[10, 20, 30, 40, 50].map((x) => <circle key={x} cx={x} cy={48 + (x === 30 ? 5 : x === 20 || x === 40 ? 4 : 2)} r="1.3" fill={band} />)}
      <ellipse cx="20" cy="33" rx="7" ry="4.5" fill="#fff" opacity=".32" transform="rotate(-30 20 33)" />
    </svg>
  );
}

/** Baubles hanging on gold threads from the top of the page, at the dark corners beside the arch. */
export function Baubles({ ready = true }: { ready?: boolean }) {
  const list = [
    { side: 'l', x: 3, len: 70, s: 46, c1: '#99323a', c2: '#4b151a', band: '#fade83', d: 0 },
    { side: 'l', x: 15, len: 26, s: 30, c1: '#ffe89c', c2: '#b28825', band: '#fff5d6', d: 1.1 },
    { side: 'r', x: 4, len: 44, s: 40, c1: '#3f7a5f', c2: '#37141e', band: '#fade83', d: 0.6 },
    { side: 'r', x: 16, len: 96, s: 28, c1: '#ffe89c', c2: '#b28825', band: '#752329', d: 1.6 },
  ];
  const ref = useRef<HTMLDivElement>(null);
  // Keep every bauble clear of text and controls at any width: measure where each one hangs (layout
  // offsets, so the drop/sway animation does not matter) and hide the ones that would touch something.
  useEffect(() => {
    const box = ref.current; if (!box) return;
    const root = box.parentElement as HTMLElement;
    const check = () => {
      // page coordinates as they are when scrolled to the top, where the baubles hang; fixed controls
      // (language switch) stay put on screen, so they are compared as they sit at the top of the page
      const rr = root.getBoundingClientRect(), sy = window.scrollY;
      const solid = Array.from(root.querySelectorAll<HTMLElement>('.xm-main :is(h1,h2,p,dt,dd,li,a,button,label,input,textarea), .xm-lang, .xm-wreath-wrap'))
        .map((el) => { const r = el.getBoundingClientRect(), fixed = getComputedStyle(el).position === 'fixed';
          return { left: r.left, right: r.right, top: fixed ? r.top : r.top + sy, bottom: fixed ? r.bottom : r.bottom + sy, w: r.width }; })
        .filter((r) => r.w && r.bottom > r.top);
      box.querySelectorAll<HTMLElement>('.xm-bauble').forEach((b) => {
        const x0 = rr.left + b.offsetLeft - 8, x1 = x0 + b.offsetWidth + 16, y0 = rr.top + sy + b.offsetTop, y1 = y0 + b.offsetHeight + 8;
        const hit = solid.some((r) => r.left < x1 && r.right > x0 && r.top < y1 && r.bottom > y0);
        b.classList.toggle('is-off', hit);
      });
    };
    let t: ReturnType<typeof setTimeout> | undefined;
    const soon = () => { clearTimeout(t); t = setTimeout(check, 120); };
    check(); const t2 = setTimeout(check, 3000); // again once the card has risen into place and fonts are in
    const ro = new ResizeObserver(soon); ro.observe(root); document.fonts?.ready.then(check);
    return () => { clearTimeout(t); clearTimeout(t2); ro.disconnect(); };
  }, [ready]);
  return (
    <div className="xm-baubles" aria-hidden="true" ref={ref}>
      {list.map((b, i) => (
        <span key={i} className="xm-bauble" style={{ [b.side === 'l' ? 'left' : 'right']: `${b.x}%`, animationDelay: `${b.d}s, ${0.25 + i * 0.12}s` } as React.CSSProperties}>
          <span className="xm-thread" style={{ height: b.len }} />
          <span style={{ display: 'block', width: b.s }}><Bauble id={String(i)} c1={b.c1} c2={b.c2} band={b.band} /></span>
        </span>
      ))}
    </div>
  );
}

/** A decorated tree with three wrapped gifts in front; lids hop when they scroll in. */
export function Gifts({ design = 'xmas' }: { design?: Design }) {
  const box = (x: number, w: number, h: number, body: string, ribbon: string, lidDelay: string, k: string) => {
    const y = 96 - h;
    return (
      <g key={k} className="xm-gift" style={{ animationDelay: lidDelay }}>
        <rect x={x} y={y} width={w} height={h} rx="2" fill={body} />
        {/* wrapping paper: light from the upper left, the right side and the base in shade, a fold line */}
        <rect x={x} y={y} width={w} height={h} rx="2" fill="url(#xm-gift-shade)" />
        <path d={`M${x + w * 0.72} ${y + 1}V${y + h - 1}`} stroke="#000" strokeOpacity=".08" strokeWidth="1" />
        <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill={ribbon} />
        <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill="url(#xm-ribbon-sheen)" />
        <rect x={x} y={y + 3} width={w} height="5" fill="#000" opacity=".16" />
        <g className="xm-lid" style={{ animationDelay: lidDelay }}>
          <rect x={x - 4} y={y - 11} width={w + 8} height="12" rx="2" fill={body} style={{ filter: 'brightness(1.12)' }} />
          <rect x={x - 4} y={y - 11} width={w + 8} height="12" rx="2" fill="url(#xm-lid-shade)" />
          <rect x={x + w / 2 - 4} y={y - 11} width="8" height="12" fill={ribbon} />
          <path d={`M${x + w / 2} ${y - 11} c-10 -14 -22 -6 -12 0 z M${x + w / 2} ${y - 11} c10 -14 22 -6 12 0 z`} fill={ribbon} />
          <path d={`M${x + w / 2} ${y - 11} c-10 -14 -22 -6 -12 0 z M${x + w / 2} ${y - 11} c10 -14 22 -6 12 0 z`} fill="url(#xm-ribbon-sheen)" />
          <circle cx={x + w / 2} cy={y - 11} r="2.6" fill={ribbon} stroke="#000" strokeOpacity=".2" strokeWidth=".6" />
        </g>
      </g>
    );
  };
  return (
    <svg className={'xm-gifts xm-gifts-' + design} viewBox={design === 'xmas' ? '0 -134 220 234' : '0 -40 220 140'} aria-hidden="true" data-rv>
      <defs>
        <linearGradient id="xm-gift-shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset=".72" stopColor="#000" stopOpacity=".04" /><stop offset="1" stopColor="#000" stopOpacity=".26" /></linearGradient>
        <linearGradient id="xm-lid-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" /></linearGradient>
        <linearGradient id="xm-ribbon-sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity=".18" /><stop offset=".35" stopColor="#fff" stopOpacity=".35" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".2" /></linearGradient>
      </defs>
      <ellipse cx="110" cy="96" rx="104" ry="5" fill="#000" opacity={design === 'festive' ? 0.12 : 0.28} />
      {design === 'xmas' && <TreeG />}
      {design === 'newyear' && <DecoFan className="xm-gifts-fan" x="10" y="-38" width="200" height="104" />}
      {design === 'xmas' && <>
        {box(18, 54, 46, '#752329', '#fade85', '0s', 'a')}
        {box(80, 64, 64, '#fbf1d0', '#752329', '.15s', 'b')}
        {box(152, 50, 38, '#1f4a39', '#fade85', '.3s', 'c')}
      </>}
      {design === 'newyear' && <>
        {box(18, 54, 46, '#4b1d29', '#f4ce4f', '0s', 'a')}
        {box(80, 64, 64, '#fbf2d3', '#c69a35', '.15s', 'b')}
        {box(152, 50, 38, '#d8ab42', '#4b1d29', '.3s', 'c')}
      </>}
      {design === 'festive' && <>
        {box(18, 54, 46, '#752329', '#fbf1d0', '0s', 'a')}
        {box(80, 64, 64, '#fbf5df', '#752329', '.15s', 'b')}
        {box(152, 50, 38, '#dfc674', '#752329', '.3s', 'c')}
      </>}
    </svg>
  );
}
