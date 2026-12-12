'use client';
import { useEffect, useRef, useState } from 'react';
import { copyText, TX, type Lang } from '@/lib/santa/text';

/** Light falling snow on a canvas (or, with gold, fine glitter drifting down). Off for reduced motion; pauses when hidden. */
export function Snow({ density = 1, gold = false }: { density?: number; gold?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const n = Math.round(Math.min(70, Math.max(26, (w * h) / 14000)) * density);
    const flakes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: gold ? 0.5 + Math.random() * 1.1 : 0.6 + Math.random() * 1.9, s: 0.18 + Math.random() * 0.5,
      d: Math.random() * Math.PI * 2, a: 0.35 + Math.random() * 0.5, tw: Math.random() < 0.18,
    }));
    let t = 0;
    const step = () => {
      t += 0.01; ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.s; f.x += Math.sin(t + f.d) * 0.25;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        const a = f.tw ? f.a * (0.55 + 0.45 * Math.sin(t * 4 + f.d)) : f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.tw || gold ? `rgba(240,214,160,${gold ? a * 0.8 : a})` : `rgba(255,255,255,${a})`; ctx.fill();
      }
      raf = requestAnimationFrame(step);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    window.addEventListener('resize', resize); document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', vis); };
  }, [density, gold]);
  return <canvas ref={ref} className="xm-snow" aria-hidden="true" />;
}

/** Language from the organiser's default, then the guest's own last choice on this device. */
export function useLang(initial: Lang): [Lang, (l: Lang) => void] {
  const [lang, setLang] = useState<Lang>(initial);
  useEffect(() => {
    const saved = localStorage.getItem('xmas-lang');
    if (saved === 'en' || saved === 'ms') setLang(saved); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);
  useEffect(() => { document.documentElement.lang = lang === 'ms' ? 'ms' : 'en'; }, [lang]);
  return [lang, (l) => { setLang(l); localStorage.setItem('xmas-lang', l); }];
}

export function LangToggle({ lang, set }: { lang: Lang; set: (l: Lang) => void }) {
  return (
    <div className="xm-lang" role="group" aria-label="Language / Bahasa">
      <button type="button" aria-pressed={lang === 'ms'} onClick={() => set('ms')}>BM</button>
      <button type="button" aria-pressed={lang === 'en'} onClick={() => set('en')}>EN</button>
    </div>
  );
}

export function CopyBtn({ text, lang, label, className = 'xm-btn xm-btn-ghost xm-btn-sm' }: { text: string; lang: Lang; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className={className} onClick={() => copyText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); })}>
      {done ? TX[lang].copied : label || TX[lang].copy}
    </button>
  );
}

// Two pine sprigs growing out from a cluster of berries: a garland divider, drawn as fine lines.
const NEEDLES = (() => {
  const out: string[] = [];
  for (const dir of [-1, 1]) {
    // stem from the centre (80,15) outwards with a slight droop
    for (let i = 0; i < 15; i++) {
      const t = i / 14, x = 80 + dir * (7 + t * 40), y = 15 + Math.sin(t * Math.PI) * -2.2 + t * 1.2;
      const len = 6.2 - t * 3.4, ax = dir * len * 0.62, ay = len * 0.78;
      out.push(`M${x.toFixed(1)} ${y.toFixed(1)} l${ax.toFixed(1)} ${(-ay).toFixed(1)}`, `M${x.toFixed(1)} ${y.toFixed(1)} l${ax.toFixed(1)} ${ay.toFixed(1)}`);
    }
    out.push(`M${80 + dir * 5} 15 Q${80 + dir * 27} 11.4 ${80 + dir * 48} 16.4`);
  }
  return out.join(' ');
})();
export function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg className={'xm-sprig ' + className} viewBox="0 0 160 30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="round">
      <path d="M4 16 H30 M130 16 H156" opacity=".45" />
      <path d={NEEDLES} />
      <circle cx="80" cy="12.4" r="2.4" className="xm-berry" stroke="none" />
      <circle cx="76.6" cy="16.8" r="2.1" className="xm-berry" stroke="none" />
      <circle cx="83.6" cy="16.9" r="2.1" className="xm-berry" stroke="none" />
    </svg>
  );
}

export function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={'xm-star ' + className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2 L22.2 17.8 L38 20 L22.2 22.2 L20 38 L17.8 22.2 L2 20 L17.8 17.8 Z" fill="currentColor" />
      <path d="M20 9 L21 19 L31 20 L21 21 L20 31 L19 21 L9 20 L19 19 Z" fill="currentColor" opacity=".45" transform="rotate(45 20 20)" />
    </svg>
  );
}
