'use client';
// Opening envelope, hanging baubles, gold bokeh, gift boxes and scroll reveals for the Christmas card.
// All drawn here (SVG/CSS), nothing copied. Every animation stops for prefers-reduced-motion (xmas.css).
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/santa/text';
import { Snow } from './bits';
import { Forest, Garland, TreeG } from './decor';
import { SealedEnvelope } from './envelope';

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
export function Intro({ title, lang, onOpen }: { title: string; lang: Lang; onOpen: () => void }) {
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
    <div className={'xm-intro' + (stage === 'opening' ? ' is-opening' : '')} role="dialog" aria-label={title}>
      <Bokeh />
      <Snow />
      <Garland className="xm-intro-garland" />
      <div className="xm-intro-stage">
        <p className="xm-intro-kicker"><span />{lang === 'ms' ? 'Jemputan istimewa' : 'A little invitation'}<span /></p>
        <SealedEnvelope open={stage !== 'shut'} onOpen={open} label={lang === 'ms' ? 'Buka jemputan' : 'Open the invitation'}>
          <span className="xm-env-letter-script">{lang === 'ms' ? 'Jemputan' : 'You’re invited'}</span>
          <span className="xm-env-letter-title">{title}</span>
        </SealedEnvelope>
        <p className="xm-intro-hint">{lang === 'ms' ? 'Tekan cop lilin untuk buka' : 'Break the wax seal to open'}</p>
      </div>
      <Forest className="xm-intro-forest" />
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
      <path d="M30 0 V10" stroke="#d6bb82" strokeWidth="1" />
      <circle cx="30" cy="11" r="3.2" fill="none" stroke="#d6bb82" strokeWidth="1.4" />
      <rect x="23" y="13" width="14" height="7" rx="1.5" fill="#c9a660" />
      <path d="M23 15.5 H37 M23 18 H37" stroke="#8c6b32" strokeWidth=".6" />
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
    { side: 'l', x: 3, len: 70, s: 46, c1: '#b23a48', c2: '#5e1220', band: '#e7cf96', d: 0 },
    { side: 'l', x: 15, len: 26, s: 30, c1: '#f2dea9', c2: '#a77f37', band: '#fff4d6', d: 1.1 },
    { side: 'r', x: 4, len: 44, s: 40, c1: '#3f7a5f', c2: '#143426', band: '#e7cf96', d: 0.6 },
    { side: 'r', x: 16, len: 96, s: 28, c1: '#f2dea9', c2: '#a77f37', band: '#7d1f2d', d: 1.6 },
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
export function Gifts() {
  const box = (x: number, w: number, h: number, body: string, ribbon: string, lidDelay: string, k: string) => {
    const y = 96 - h;
    return (
      <g key={k} className="xm-gift" style={{ animationDelay: lidDelay }}>
        <rect x={x} y={y} width={w} height={h} rx="2" fill={body} />
        <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill={ribbon} />
        <rect x={x} y={y + h * 0.42} width={w} height="6" fill={ribbon} opacity=".55" />
        <g className="xm-lid" style={{ animationDelay: lidDelay }}>
          <rect x={x - 4} y={y - 11} width={w + 8} height="12" rx="2" fill={body} style={{ filter: 'brightness(1.12)' }} />
          <rect x={x + w / 2 - 4} y={y - 11} width="8" height="12" fill={ribbon} />
          <path d={`M${x + w / 2} ${y - 11} c-10 -14 -22 -6 -12 0 z M${x + w / 2} ${y - 11} c10 -14 22 -6 12 0 z`} fill={ribbon} />
        </g>
      </g>
    );
  };
  return (
    <svg className="xm-gifts" viewBox="0 -134 220 234" aria-hidden="true" data-rv>
      <ellipse cx="110" cy="96" rx="104" ry="5" fill="#000" opacity=".28" />
      <TreeG />
      {box(18, 54, 46, '#7d1f2d', '#e2c588', '0s', 'a')}
      {box(80, 64, 64, '#f3ead8', '#7d1f2d', '.15s', 'b')}
      {box(152, 50, 38, '#1f4a39', '#e2c588', '.3s', 'c')}
    </svg>
  );
}
