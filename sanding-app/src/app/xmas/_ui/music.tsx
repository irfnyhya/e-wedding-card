'use client';
// Background music for the Christmas card, the same way the wedding card does it (src/3c-copy.js):
// a carol synthesised in the browser (no recording is bundled), or the organiser's own YouTube song played
// by a hidden player. It only ever starts from the guest's tap on the wax seal (browser autoplay rules),
// never on its own for reduced-motion users, pauses when the tab is hidden, and the floating button stops it.
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/santa/text';

/** youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID, /embed/ID, music.youtube.com → the 11-char id, or ''. */
export function ytIdOf(u: string) {
  const m = String(u || '').trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|music\.youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/);
  return m ? m[1] : '';
}

/* ---------------- the carol: "Jingle Bells" (J. L. Pierpont, 1857, public domain), melody only ---------------- */
// One step = an eighth note. [midi, length in eighths]; 16 bars, then it loops.
const A = [[64, 2], [64, 2], [64, 4]], B = [[64, 2], [67, 2], [60, 3], [62, 1]], E8 = [[64, 8]];
const F1 = [[65, 2], [65, 2], [65, 3], [65, 1]], F2 = [[65, 2], [64, 2], [64, 2], [64, 1], [64, 1]];
const MELODY: number[][] = [...A, ...A, ...B, ...E8, ...F1, ...F2, [64, 2], [62, 2], [62, 2], [64, 2], [62, 4], [67, 4],
  ...A, ...A, ...B, ...E8, ...F1, ...F2, [67, 2], [67, 2], [65, 2], [62, 2], [60, 8]];
// chord per bar: root note for the bass + the triad for the pads
const CHORDS: [number, number[]][] = [
  [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [41, [60, 65, 69]], [48, [60, 64, 67]], [50, [62, 66, 69]], [43, [59, 62, 67]],
  [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [41, [60, 65, 69]], [48, [60, 64, 67]], [43, [59, 62, 65]], [48, [60, 64, 67]],
];
// melody as a step → [midi, length] map
const MEL_AT: Map<number, [number, number]> = (() => {
  const m = new Map<number, [number, number]>(); let s = 0;
  for (const [n, len] of MELODY) { m.set(s, [n, len]); s += len; }
  return m;
})();
const STEPS = 16 * 8, SPB = 0.27; // ~111 bpm

class Carol {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private next = 0;

  private setup() {
    if (this.ctx) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC(); this.ctx = ctx;
    const out = ctx.createGain(); out.gain.value = 0; this.out = out;
    // a small hall: noise impulse reverb, the same trick as the wedding card
    const len = ctx.sampleRate * 2.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.8; }
    const rv = ctx.createConvolver(); rv.buffer = ir;
    const dry = ctx.createGain(); dry.gain.value = 0.8; const wet = ctx.createGain(); wet.gain.value = 0.38;
    out.connect(dry).connect(ctx.destination); out.connect(rv).connect(wet).connect(ctx.destination);
    const nb = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.noise = nb;
  }
  private tone(m: number, t: number, dur: number, vel: number, parts: [number, number, OscillatorType][], attack = 0.006) {
    const ctx = this.ctx!, f = 440 * 2 ** ((m - 69) / 12), g = ctx.createGain();
    g.connect(this.out!); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + attack); g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
    for (const [r, a, w] of parts) { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = w; o.frequency.value = f * r; og.gain.value = a; o.connect(og).connect(g); o.start(t); o.stop(t + dur + 0.05); }
  }
  // sleigh bells: a short burst of bright filtered noise
  private jingle(t: number, vel: number) {
    const ctx = this.ctx!, src = ctx.createBufferSource(); src.buffer = this.noise;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0004, t + 0.16);
    src.connect(hp).connect(g).connect(this.out!); src.start(t, Math.random() * 0.2); src.stop(t + 0.2);
  }
  private play(s: number, t: number) {
    const i = s % STEPS, bar = i >> 3, beat = i % 8, [root, triad] = CHORDS[bar];
    const note = MEL_AT.get(i);
    if (note) {
      const d = note[1] * SPB;
      this.tone(note[0] + 12, t, Math.min(d + 0.9, 2.4), 0.12, [[1, 1, 'sine'], [3, 0.16, 'sine'], [4.2, 0.05, 'sine']]); // glockenspiel
      this.tone(note[0], t, d + 0.15, 0.05, [[1, 1, 'triangle'], [2, 0.2, 'sine']], 0.02); // soft flute underneath
    }
    if (beat === 0 || beat === 4) this.tone(beat === 0 ? root : root + 7, t, 0.9, 0.15, [[1, 1, 'sine'], [2, 0.3, 'triangle']], 0.01);
    if (beat === 2 || beat === 6) triad.forEach((m, k) => this.tone(m, t + k * 0.012, 0.5, 0.028, [[1, 1, 'sine'], [2, 0.15, 'sine']], 0.015));
    this.jingle(t, beat % 2 ? 0.012 : beat === 2 || beat === 6 ? 0.035 : 0.02);
  }
  private loop = () => { const ctx = this.ctx!; while (this.next < ctx.currentTime + 0.25) { this.play(this.step, this.next); this.next += SPB; this.step++; } };
  start() {
    try { this.setup(); } catch { return; }
    const ctx = this.ctx!, out = this.out!; void ctx.resume();
    if (this.timer) return;
    this.next = ctx.currentTime + 0.08;
    out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 1.2);
    this.timer = setInterval(this.loop, 60); this.loop();
  }
  stop() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    const ctx = this.ctx, out = this.out;
    if (ctx && out) { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35); }
  }
}

/* ---------------- the organiser's YouTube song, played by a hidden player ---------------- */
type YTPlayer = { playVideo(): void; pauseVideo(): void; destroy(): void };
type YTNS = { Player: new (el: HTMLElement, o: object) => YTPlayer };
let ytApi: Promise<YTNS> | null = null;
const loadYT = () => ytApi || (ytApi = new Promise<YTNS>((res) => {
  const w = window as unknown as { YT?: YTNS; onYouTubeIframeAPIReady?: () => void };
  if (w.YT?.Player) return res(w.YT);
  const prev = w.onYouTubeIframeAPIReady;
  w.onYouTubeIframeAPIReady = () => { prev?.(); res(w.YT!); };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
}));

/** Music for one card: the carol, or the YouTube song when a link is set. */
export function useCardMusic(enabled: boolean, ytLink: string) {
  const id = enabled ? ytIdOf(ytLink) : '';
  const [playing, setPlaying] = useState(false);
  const carol = useRef<Carol | null>(null);
  const yt = useRef<{ p: YTPlayer | null; ready: boolean; want: boolean }>({ p: null, ready: false, want: false });
  const resumeOnShow = useRef(false);

  // the hidden YouTube player is created early, so the seal tap can start it with sound
  useEffect(() => {
    if (!id) return;
    const host = document.createElement('div'); host.className = 'xm-yt-host'; host.setAttribute('aria-hidden', 'true');
    const box = document.createElement('div'); host.appendChild(box); document.body.appendChild(host);
    const st = yt.current; let gone = false;
    loadYT().then((Y) => {
      if (gone) return;
      st.p = new Y.Player(box, { width: 1, height: 1, videoId: id, host: 'https://www.youtube-nocookie.com',
        playerVars: { playsinline: 1, controls: 0, disablekb: 1, rel: 0, loop: 1, playlist: id },
        events: { onReady: () => { st.ready = true; if (st.want) st.p?.playVideo(); } } });
    });
    return () => { gone = true; try { st.p?.destroy(); } catch { /* already gone */ } st.p = null; st.ready = false; host.remove(); };
  }, [id]);

  const play = () => {
    if (!enabled) return;
    if (id) { const st = yt.current; st.want = true; if (st.ready) st.p?.playVideo(); }
    else { (carol.current ||= new Carol()).start(); }
    setPlaying(true);
  };
  const pause = () => {
    if (id) { const st = yt.current; st.want = false; try { st.p?.pauseVideo(); } catch { /* not ready */ } }
    else carol.current?.stop();
    setPlaying(false);
  };

  // pause while the tab is hidden; carry on when the guest comes back
  useEffect(() => {
    const vis = () => {
      if (document.hidden && playing) { resumeOnShow.current = true; pause(); }
      else if (!document.hidden && resumeOnShow.current) { resumeOnShow.current = false; play(); }
    };
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  });
  useEffect(() => () => { carol.current?.stop(); }, []);

  /** Called from the seal tap (a user gesture). Reduced-motion users get the button instead of autoplay. */
  const startFromTap = () => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    play();
  };
  const toggle = () => (playing ? pause() : play());
  return { enabled, playing, toggle, startFromTap };
}

/** Round floating button: a note while playing (with moving bars), a crossed note when paused. */
export function MusicButton({ playing, onToggle, lang }: { playing: boolean; onToggle: () => void; lang: Lang }) {
  const label = playing ? (lang === 'ms' ? 'Hentikan muzik' : 'Pause music') : (lang === 'ms' ? 'Mainkan muzik' : 'Play music');
  return (
    <button type="button" className={'xm-music' + (playing ? ' is-on' : '')} onClick={onToggle} aria-label={label} aria-pressed={playing} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" fill="currentColor" /><circle cx="17.5" cy="16" r="2.5" fill="currentColor" />
        {!playing && <path d="M3 3l18 18" />}
      </svg>
      {playing && <span className="xm-music-bars" aria-hidden="true"><i /><i /><i /></span>}
    </button>
  );
}
