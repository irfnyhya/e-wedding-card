'use client';
// Artwork for the two extra card designs (2026-12-13), all drawn here as SVG/canvas, nothing copied:
//  - 'newyear'  Midnight 2027: navy and gold, Art Deco fans and stepped corners, fireworks over the page.
//  - 'festive'  Season's Greetings: cream stock and red ink for an office lunch, a satin ribbon, pine and berries.
// Textures come from the repo's own grayscale assets (foil, silk, linen, deckle), tinted in CSS.
import { useEffect, useRef } from 'react';
import type { Design } from '@/lib/santa/core';
import type { Lang } from '@/lib/santa/text';

export type { Design };
export const designOf = (d?: string | null): Design => (d === 'newyear' || d === 'festive' ? d : 'xmas');

/**
 * Fireworks behind the page. One authored rhythm rather than noise: a shell climbs on a thin trail, opens into
 * a gold peony, the sparks drift down under gravity and drag, flicker and go out. At most two shells at a time,
 * mostly in the upper half so they read as sky. Off for reduced motion; pauses when the tab is hidden.
 */
export function Fireworks({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, raf = 0, last = performance.now(), next = 400;
    const resize = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const PAL = [[246, 214, 140], [255, 240, 205], [222, 178, 96], [255, 226, 168], [196, 210, 240]];
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: number[]; r: number; tw: number };
    type Shell = { x: number; y: number; vy: number; ty: number; c: number[]; trail: [number, number][] };
    const sparks: Spark[] = [], shells: Shell[] = [];
    let count = 0;
    const launch = () => {
      const c = PAL[count++ % 4];
      const x = w * (0.18 + Math.random() * 0.64), ty = h * (0.12 + Math.random() * 0.3);
      shells.push({ x, y: h + 10, vy: -Math.sqrt(2 * 0.06 * (h + 10 - ty)) * 1.02, ty, c, trail: [] });
    };
    const burst = (s: Shell) => {
      const n = 46 + Math.floor(Math.random() * 26), speed = 1.7 + Math.random() * 1.2, ring = Math.random() < 0.35;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.08, v = ring ? speed : speed * (0.35 + Math.random() * 0.65);
        const max = 70 + Math.random() * 50;
        sparks.push({ x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: max, max, c: Math.random() < 0.18 ? PAL[1] : s.c, r: 1 + Math.random() * 0.9, tw: Math.random() });
      }
    };
    const step = (now: number) => {
      const dt = Math.min(2.5, (now - last) / 16.7); last = now;
      ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(0, 0, w, h); // soft trails
      ctx.globalCompositeOperation = 'lighter';
      next -= dt * 16.7;
      if (next <= 0 && shells.length < 2) { launch(); next = 1500 + Math.random() * 1700; }
      for (let i = shells.length - 1; i >= 0; i--) {
        const s = shells[i];
        s.trail.push([s.x, s.y]); if (s.trail.length > 10) s.trail.shift();
        s.y += s.vy * dt; s.vy += 0.06 * dt; s.x += Math.sin(s.y * 0.05) * 0.15;
        ctx.beginPath(); ctx.moveTo(s.trail[0][0], s.trail[0][1]); for (const [x, y] of s.trail) ctx.lineTo(x, y);
        ctx.strokeStyle = `rgba(${s.c.join(',')},.55)`; ctx.lineWidth = 1.2; ctx.stroke();
        if (s.vy >= -0.4 || s.y <= s.ty) { burst(s); shells.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.vx *= 0.985 ** dt; p.vy = p.vy * 0.985 ** dt + 0.028 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        const k = p.life / p.max, flick = k < 0.35 ? 0.5 + 0.5 * Math.sin(now * 0.04 + p.tw * 20) : 1;
        const a = Math.min(1, k * 1.6) * flick;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.6 + k * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c.join(',')},${a.toFixed(3)})`; ctx.fill();
        if (k > 0.7) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2); ctx.fillStyle = `rgba(${p.c.join(',')},${(a * 0.12).toFixed(3)})`; ctx.fill(); }
      }
      raf = requestAnimationFrame(step);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(step); } };
    raf = requestAnimationFrame(step);
    window.addEventListener('resize', resize); document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return <canvas ref={ref} className={'xm-fireworks ' + className} aria-hidden="true" />;
}

/** Art Deco fan: a half sunburst of rays and three arcs, the motif of the New Year design. */
export function DecoFan({ className = '', ...at }: { className?: string } & React.SVGProps<SVGSVGElement>) {
  const rays = Array.from({ length: 19 }, (_, i) => {
    const a = Math.PI + (i / 18) * Math.PI, r0 = 22, r1 = i % 2 ? 78 : 92;
    return `M${(100 + Math.cos(a) * r0).toFixed(1)} ${(100 + Math.sin(a) * r0).toFixed(1)}L${(100 + Math.cos(a) * r1).toFixed(1)} ${(100 + Math.sin(a) * r1).toFixed(1)}`;
  }).join('');
  return (
    <svg {...at} className={'xm-decofan ' + className} viewBox="0 0 200 104" aria-hidden="true" fill="none" stroke="currentColor">
      <path d={rays} strokeWidth=".9" />
      <path d="M8 100A92 92 0 0 1 192 100M30 100A70 70 0 0 1 170 100" strokeWidth=".7" opacity=".7" />
      <path d="M78 100A22 22 0 0 1 122 100Z" fill="currentColor" stroke="none" opacity=".9" />
      <path d="M2 103H198" strokeWidth="1" />
    </svg>
  );
}

/** Stepped Art Deco corner with a small fan, for the four corners of the New Year card. */
export function DecoCorner({ className = '' }: { className?: string }) {
  return (
    <svg className={'xm-decocorner ' + className} viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M2 58V14H8V8H14V2H58" />
      <path d="M8 58V20H14V14H20V8H58" opacity=".55" />
      <path d="M20 20L34 34M20 27L31 34M27 20L34 31" strokeWidth=".8" opacity=".8" />
      <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A small gold diamond rule used in headings of the New Year design. */
export function DecoRule({ className = '' }: { className?: string }) {
  return (
    <svg className={'xm-decorule ' + className} viewBox="0 0 160 14" aria-hidden="true" fill="none" stroke="currentColor">
      <path d="M2 7H62M98 7H158" strokeWidth=".8" />
      <path d="M66 7H72M88 7H94" strokeWidth="1.4" />
      <path d="M80 1L86 7L80 13L74 7Z" fill="currentColor" stroke="none" />
      <path d="M80 4L83 7L80 10L77 7Z" fill="none" strokeWidth=".6" />
    </svg>
  );
}

/** The New Year lockup above the card's title: "Happy New Year" over a foil 2027 on a fan. */
export function NewYearCrest({ lang }: { lang: Lang }) {
  return (
    <div className="xm-nycrest" aria-hidden="true">
      <DecoFan className="xm-nycrest-fan" />
      <p className="xm-nycrest-hny">{lang === 'ms' ? 'Selamat Tahun Baru' : 'Happy New Year'}</p>
      <p className="xm-nycrest-year"><span>2</span><span>0</span><span>2</span><span>7</span></p>
    </div>
  );
}

// ---------------------------------------------------------------- Season's Greetings
const PINE = (() => {
  // one pine sprig along a gentle curve from (0,0) to the right, needles in pairs, shorter towards the tip
  const out: string[] = [];
  for (let i = 0; i < 22; i++) {
    const t = i / 21, x = 4 + t * 92, y = Math.sin(t * 2.6) * -6 + t * 4;
    const len = 9 - t * 5.5, ax = len * 0.55, ay = len * 0.84;
    out.push(`M${x.toFixed(1)} ${y.toFixed(1)}l${ax.toFixed(1)} ${(-ay).toFixed(1)}M${x.toFixed(1)} ${y.toFixed(1)}l${ax.toFixed(1)} ${ay.toFixed(1)}`);
  }
  return { needles: out.join(''), stem: 'M0 0C30-6 60-6 98 3' };
})();

/** A drawn pine sprig with a few red berries; points right from (0,0). Fine ink lines, like an engraving. */
export function PineSprig({ x = 0, y = 0, r = 0, s = 1, berries = true }: { x?: number; y?: number; r?: number; s?: number; berries?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={PINE.stem} stroke="#604f26" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d={PINE.needles} stroke="#2f5a43" strokeWidth=".95" fill="none" strokeLinecap="round" />
      <path d={PINE.needles} stroke="#4f7d5f" strokeWidth=".5" fill="none" strokeLinecap="round" transform="translate(1.2 -.6)" opacity=".7" />
      {berries && [[18, -9], [23, -4], [15, -3]].map(([bx, by], i) => (
        <g key={i}><circle cx={bx} cy={by} r="3.4" fill="#752329" /><circle cx={bx - 1} cy={by - 1.1} r="1.1" fill="#fff" opacity=".55" /></g>
      ))}
    </g>
  );
}

/** Corner spray for the festive card: two pine sprigs and berries crossing. */
export function FestiveSpray({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg className={'xm-fspray ' + className} viewBox="0 0 140 110" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <PineSprig x={6} y={98} r={-38} s={1.05} />
      <PineSprig x={14} y={104} r={-12} s={0.9} berries={false} />
      <PineSprig x={2} y={84} r={-64} s={0.72} berries={false} />
    </svg>
  );
}

/** A satin ribbon tied in a bow, drawn with folds; sits across the top of the festive card. */
export function RibbonBow({ className = '' }: { className?: string }) {
  return (
    <svg className={'xm-rbow ' + className} viewBox="-70 -40 140 96" aria-hidden="true">
      <defs>
        <linearGradient id="xm-rb-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a7323c" /><stop offset=".5" stopColor="#7b232a" /><stop offset="1" stopColor="#55181d" /></linearGradient>
        <linearGradient id="xm-rb-b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a7323c" /><stop offset=".55" stopColor="#6f1f26" /><stop offset="1" stopColor="#481419" /></linearGradient>
        <linearGradient id="xm-rb-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#83252d" /><stop offset="1" stopColor="#55181d" /></linearGradient>
      </defs>
      {/* tails */}
      <path d="M-6 6C-14 22-24 38-34 54L-24 50L-20 60C-10 42-2 24 4 8Z" fill="url(#xm-rb-t)" />
      <path d="M6 6C14 22 22 36 30 54L20 50L16 59C8 42 2 24-4 8Z" fill="url(#xm-rb-t)" />
      {/* loops */}
      <path d="M-4 0C-20-26-58-30-60-8C-62 12-26 14-4 4Z" fill="url(#xm-rb-a)" />
      <path d="M4 0C20-26 58-30 60-8C62 12 26 14 4 4Z" fill="url(#xm-rb-b)" />
      <path d="M-8-2C-22-18-46-20-50-8C-40-14-22-12-8 0Z" fill="#481419" opacity=".35" />
      <path d="M8-2C22-18 46-20 50-8C40-14 22-12 8 0Z" fill="#481419" opacity=".35" />
      <path d="M-14-12C-26-20-42-21-50-14" stroke="#eaa7ac" strokeWidth="1.2" fill="none" opacity=".45" strokeLinecap="round" />
      <path d="M14-12C26-20 42-21 50-14" stroke="#eaa7ac" strokeWidth="1.2" fill="none" opacity=".35" strokeLinecap="round" />
      {/* knot */}
      <rect x="-9" y="-8" width="18" height="16" rx="5" fill="#6f1f26" />
      <path d="M-6-5C-2-7 2-7 6-5" stroke="#de737c" strokeWidth="1" fill="none" opacity=".6" />
    </svg>
  );
}

/** "Season's Greetings" lockup for the festive card, with the New Year line under it. */
export function FestiveCrest({ lang }: { lang: Lang }) {
  return (
    <div className="xm-fcrest" aria-hidden="true">
      <p className="xm-fcrest-sg">{lang === 'ms' ? 'Salam Musim Perayaan' : 'Season’s Greetings'}</p>
      <p className="xm-fcrest-ny">{lang === 'ms' ? 'dan Selamat Tahun Baru 2027' : 'and a Happy New Year 2027'}</p>
    </div>
  );
}
