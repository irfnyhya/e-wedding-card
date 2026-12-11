'use client';
// Background music for the Christmas card, started by the guest's tap on the wax seal.
//
// Why it is built this way (iPhone, Safari and the WhatsApp in-app browser):
// - Web Audio is muted by the iPhone silent switch; an <audio> element is not. So the built-in carol is
//   synthesised once, offline, into a looping WAV and played through an <audio> element.
// - iOS only lets sound start inside the tap itself. Everything is started synchronously in the tap: the
//   <audio> element is played right there (with a tiny silent clip if the carol is still rendering, which
//   unlocks it so the real track can follow without another tap), and the YouTube player is told to play.
// - A YouTube iframe may refuse to play from our page on iOS (and Safari's privacy protection can block it).
//   Then the carol plays at once (the seal tap unlocked its <audio> element), and a small visible YouTube player
//   appears so the guest can press YouTube's own play button for the organiser's song; the carol then stops.
//   Any tap on "Tap for music" plays the carol right inside that tap, so a tap always gives sound.
// - The button only shows "playing" once sound has really started; otherwise it says "Tap for music".
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/santa/text';
import { backgroundYtId, backgroundYtLink, encodeWav, normalise, SILENT_WAV, ytStartOf } from '@/lib/santa/music-core';

/* ---------------- the carol: "Jingle Bells" (J. L. Pierpont, 1857, public domain), melody only ---------------- */
// One step = an eighth note. [midi, length in eighths]; 16 bars, then it loops.
const A = [[64, 2], [64, 2], [64, 4]], B = [[64, 2], [67, 2], [60, 3], [62, 1]], E8 = [[64, 8]];
const F1 = [[65, 2], [65, 2], [65, 3], [65, 1]], F2 = [[65, 2], [64, 2], [64, 2], [64, 1], [64, 1]];
const MELODY: number[][] = [...A, ...A, ...B, ...E8, ...F1, ...F2, [64, 2], [62, 2], [62, 2], [64, 2], [62, 4], [67, 4],
  ...A, ...A, ...B, ...E8, ...F1, ...F2, [67, 2], [67, 2], [65, 2], [62, 2], [60, 8]];
const CHORDS: [number, number[]][] = [
  [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [41, [60, 65, 69]], [48, [60, 64, 67]], [50, [62, 66, 69]], [43, [59, 62, 67]],
  [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [48, [60, 64, 67]], [41, [60, 65, 69]], [48, [60, 64, 67]], [43, [59, 62, 65]], [48, [60, 64, 67]],
];
const MEL_AT: Map<number, [number, number]> = (() => {
  const m = new Map<number, [number, number]>(); let s = 0;
  for (const [n, len] of MELODY) { m.set(s, [n, len]); s += len; }
  return m;
})();
const STEPS = 16 * 8, SPB = 0.27, LOOP_S = STEPS * SPB, RATE = 22050, TAIL_S = 2.4;

/** Schedule `loops` passes of the carol into any audio context (here: an offline one). */
function scheduleCarol(ctx: BaseAudioContext, loops: number) {
  const out = ctx.createGain(); out.gain.value = 0.9;
  const len = Math.floor(ctx.sampleRate * 2.2), ir = ctx.createBuffer(1, len, ctx.sampleRate), d = ir.getChannelData(0);
  let seed = 7; const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < len; i++) d[i] = (rnd() * 2 - 1) * (1 - i / len) ** 2.8;
  const rv = ctx.createConvolver(); rv.buffer = ir;
  const dry = ctx.createGain(); dry.gain.value = 0.8; const wet = ctx.createGain(); wet.gain.value = 0.32;
  out.connect(dry).connect(ctx.destination); out.connect(rv).connect(wet).connect(ctx.destination);
  const nb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.4), ctx.sampleRate), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = rnd() * 2 - 1;

  const tone = (m: number, t: number, dur: number, vel: number, parts: [number, number, OscillatorType][], attack = 0.006) => {
    const f = 440 * 2 ** ((m - 69) / 12), g = ctx.createGain();
    g.connect(out); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + attack); g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
    for (const [r, a, w] of parts) { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = w; o.frequency.value = f * r; og.gain.value = a; o.connect(og).connect(g); o.start(t); o.stop(t + dur + 0.05); }
  };
  const jingle = (t: number, vel: number, k: number) => {
    const src = ctx.createBufferSource(); src.buffer = nb;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0004, t + 0.16);
    src.connect(hp).connect(g).connect(out); src.start(t, (k % 9) * 0.02); src.stop(t + 0.2);
  };
  for (let s = 0; s < STEPS * loops; s++) {
    const t = 0.02 + s * SPB, i = s % STEPS, bar = i >> 3, beat = i % 8, [root, triad] = CHORDS[bar];
    const note = MEL_AT.get(i);
    if (note) {
      const dd = note[1] * SPB;
      tone(note[0] + 12, t, Math.min(dd + 0.9, 2.4), 0.12, [[1, 1, 'sine'], [3, 0.16, 'sine'], [4.2, 0.05, 'sine']]); // glockenspiel
      tone(note[0], t, dd + 0.15, 0.05, [[1, 1, 'triangle'], [2, 0.2, 'sine']], 0.02); // soft flute underneath
    }
    if (beat === 0 || beat === 4) tone(beat === 0 ? root : root + 7, t, 0.9, 0.15, [[1, 1, 'sine'], [2, 0.3, 'triangle']], 0.01);
    if (beat === 2 || beat === 6) triad.forEach((m, k) => tone(m, t + k * 0.012, 0.5, 0.028, [[1, 1, 'sine'], [2, 0.15, 'sine']], 0.015));
    jingle(t, beat % 2 ? 0.012 : beat === 2 || beat === 6 ? 0.035 : 0.02, s);
  }
}

/** Render the carol once to a seamless looping WAV (blob URL): one pass plus its reverb tail, with the tail
 *  folded back onto the start so the loop has no seam. Cached for the page. */
let carolUrl: Promise<string> | null = null;
export function renderCarol(): Promise<string> {
  return carolUrl || (carolUrl = (async () => {
    const OAC = window.OfflineAudioContext || (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext;
    const loopLen = Math.round(LOOP_S * RATE), tail = Math.round(TAIL_S * RATE);
    const ctx = new OAC(1, loopLen + tail, RATE);
    scheduleCarol(ctx, 1);
    const all = (await ctx.startRendering()).getChannelData(0), loop = all.slice(0, loopLen);
    for (let i = 0; i < tail; i++) loop[i] += all[loopLen + i];
    const pcm = normalise(loop, 0.85);
    return URL.createObjectURL(new Blob([encodeWav(pcm, RATE)], { type: 'audio/wav' }));
  })());
}

/** The carol, rendered once from scheduleCarol above and shipped as a small AAC file every iPhone plays.
 *  Regenerate with scripts/render-carol.mjs. If it fails to load, the browser renders the carol itself. */
export const CAROL_FILE = '/xmas/jingle-bells.m4a';
/** The built-in carol is switched off: cards play only the organiser's YouTube song. */
const CAROL_ON = false;
if (typeof window !== 'undefined' && process.env.NODE_ENV !== 'production') (window as unknown as { __xmasRenderCarol: typeof renderCarol }).__xmasRenderCarol = renderCarol;

/* ---------------- the organiser's YouTube song, played by a hidden player ---------------- */
type YTPlayer = { playVideo(): void; pauseVideo(): void; destroy(): void; getPlayerState?(): number; seekTo?(s: number, allow: boolean): void };
type YTNS = { Player: new (el: HTMLElement, o: object) => YTPlayer };
let ytApi: Promise<YTNS> | null = null;
const loadYT = () => ytApi || (ytApi = new Promise<YTNS>((res) => {
  const w = window as unknown as { YT?: YTNS; onYouTubeIframeAPIReady?: () => void };
  if (w.YT?.Player) return res(w.YT);
  const prev = w.onYouTubeIframeAPIReady;
  w.onYouTubeIframeAPIReady = () => { prev?.(); res(w.YT!); };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
}));

const YT_GRACE_MS = 3500;
// While YouTube says it is buffering, keep waiting (mobile data can take a while): starting the carol then would
// cut the song off on iPhone, where only one sound plays at a time.
const YT_BUFFER_MAX_MS = 20000;


/**
 * Music for one card: the YouTube song when one is set, otherwise the carol.
 * If the song cannot start from our page (iPhone), the carol plays and a small visible YouTube player is offered.
 */
export function useCardMusic(on: boolean, musicYt: string, song = '', shown = true) {
  // Only the organiser's YouTube song plays; the built-in carol is no longer used (Irfan, 2026-12-11).
  const linkId = on ? backgroundYtId(musicYt, song) : '';
  const start = on ? ytStartOf(backgroundYtLink(musicYt, song)) : 0; // e.g. ?t=5 skips a 5-second intro
  const enabled = !!linkId;
  const [ytFailed, setYtFailed] = useState(false); // YouTube refuses this video here (e.g. VEVO videos on phones)
  const id = ytFailed ? '' : linkId;
  const [stuck, setStuck] = useState(false);     // asked for YouTube from our page, but it did not start (iPhone)
  const [ytShown, setYtShown] = useState(false); // the small visible YouTube player is on screen
  const [, setYtReady] = useState(false); // the YouTube player has loaded and can take a tap
  const [playing, setPlaying] = useState(false); // true only once sound has really started
  const [wanted, setWanted] = useState(false);   // the guest asked for music (tap on the seal or the button)
  const audio = useRef<HTMLAudioElement | null>(null);
  const ready = useRef('');                       // blob URL of the rendered carol, once done
  const mode = useRef<'yt' | 'carol'>('carol');
  const yt = useRef<{ p: YTPlayer | null; ready: boolean; on: boolean; state: number }>({ p: null, ready: false, on: false, state: -1 });
  const fallback = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const resumeOnShow = useRef(false);
  const ytHost = useRef<HTMLDivElement | null>(null);
  const wantedRef = useRef(false);
  const carolNow = useRef(() => {}); // the carol after a failed YouTube start, outside a tap (set below)
  useEffect(() => { wantedRef.current = wanted; }, [wanted]);

  // The <audio> element for the carol, and an early render of the carol (no tap needed to render).
  useEffect(() => {
    if (!enabled || !CAROL_ON) return;
    const a = new Audio(); a.loop = true; a.preload = 'auto';
    a.setAttribute('playsinline', ''); a.setAttribute('x-webkit-airplay', 'deny');
    a.addEventListener('playing', () => { if (a.src === ready.current && !a.muted && mode.current === 'carol') setPlaying(true); });
    a.addEventListener('pause', () => { if (mode.current === 'carol') setPlaying(false); });
    audio.current = a;
    let alive = true;
    const file = new URL(CAROL_FILE, location.href).href;
    ready.current = file; a.src = file; // ready to play straight from the tap
    // file missing or unplayable: render the carol here and swap it in (keeps playing if the guest already tapped)
    const fallback = () => renderCarol().then((u) => {
      if (!alive) return; const was = wantedRef.current; ready.current = u; a.src = u;
      if (was) void a.play().catch(() => setPlaying(false));
    }).catch(() => { /* nothing can play: the button stays as "Tap for music" */ });
    a.addEventListener('error', () => { if (a.src === file) void fallback(); }, { once: true });
    a.load();
    return () => { alive = false; a.pause(); a.removeAttribute('src'); audio.current = null; };
  }, [enabled]);

  // The hidden YouTube player is created before the tap, so the tap can start it straight away.
  useEffect(() => {
    if (!id) return;
    mode.current = 'yt';
    const host = document.createElement('div'); host.className = 'xm-yt-host';
    const box = document.createElement('div'); host.appendChild(box); document.body.appendChild(host);
    ytHost.current = host;
    const st = yt.current; let gone = false;
    // Never switch to the carol when a song is set (like the wedding card). Only if the YouTube script itself
    // cannot load at all is the carol used; a player error just offers the visible player.
    // "This video is unavailable" (100/101/150/152/153; VEVO music videos on phones): hide the dead player, play the
    // carol (works if the browser allows it outside a tap), otherwise reset the button to "Tap for music".
    const unavailable = () => {
      if (gone) return;
      clearTimeout(fallback.current); st.on = false;
      mode.current = 'carol'; setYtShown(false); setStuck(false); setYtFailed(true);
    };
    loadYT().then((Y) => {
      if (gone) return;
      st.p = new Y.Player(box, {
        // the same set-up as the wedding card's hidden player, which plays on iPhone: youtube.com, 1x1, no controls
        width: 1, height: 1, videoId: id,
        playerVars: { playsinline: 1, controls: 0, disablekb: 1, rel: 0, start },
        events: {
          onReady: () => {
            st.ready = true; setYtReady(true);
            // tapped before the player was ready (carol playing meanwhile): start the song now, as the wedding card does
            if (wantedRef.current && !st.on) { try { st.p?.playVideo(); } catch { /* */ } }
          },
          onError: unavailable,
          onStateChange: (e: { data: number }) => {
            st.state = e.data;
            if (e.data === 1) { // really playing
              st.on = true; clearTimeout(fallback.current);
              mode.current = 'yt'; audio.current?.pause(); // the song replaces the carol
              setStuck(false); setYtShown(false); setWanted(true); setPlaying(true);
            } else if (e.data === 0 && wantedRef.current) { // ended: loop back to the start time
              try { st.p?.seekTo?.(start, true); st.p?.playVideo(); } catch { /* */ }
            } else if (e.data === 2 || e.data === 0) { st.on = false; if (mode.current === 'yt') setPlaying(false); }
          },
        },
      });
    });
    return () => { gone = true; try { st.p?.destroy(); } catch { /* already gone */ } st.p = null; st.ready = false; setYtReady(false); host.remove(); ytHost.current = null; };
  }, [id, start]);

  // The small visible player, bottom right above the music button, while the guest may want to press play there.
  const showMini = !!id && shown && ytShown;
  useEffect(() => { ytHost.current?.classList.toggle('is-shown', showMini); }, [showMini]);

  /** Start the carol on the <audio> element. Must run inside a tap. */
  const playCarol = () => {
    const a = audio.current; if (!a) return;
    mode.current = 'carol';
    try { (navigator as unknown as { audioSession?: { type: string } }).audioSession!.type = 'playback'; } catch { /* older iOS */ }
    if (ready.current) { if (a.src !== ready.current) a.src = ready.current; }
    else if (!a.src) a.src = SILENT_WAV; // unlock now; the carol swaps in when its render finishes
    a.muted = false; setWanted(true);
    if (!a.paused && a.src === ready.current) setPlaying(true); // already running (muted unlock): just unmuted
    void a.play().catch(() => { setPlaying(false); setWanted(false); }); // refused: the button says "Tap for music"
  };
  useEffect(() => { carolNow.current = playCarol; });
  /** YouTube did not start from our page: carol now (no tap needed once unlocked), and offer the visible player. */
  // Like the wedding card: no carol while a YouTube song is set (on iPhone it would cut the song off). The button
  // says "Tap for music" again, and its tap asks YouTube to play inside the tap; the visible player is offered too.
  const ytRefused = () => { setStuck(true); setYtShown(true); };

  /** After asking YouTube to play: if it has not started (and is not buffering), the carol plays instead. */
  const watchYt = (waited = 0) => {
    clearTimeout(fallback.current);
    const wait = waited ? 1000 : YT_GRACE_MS;
    fallback.current = setTimeout(() => {
      const st = yt.current; if (st.on) return;
      let state = st.state; try { state = st.p?.getPlayerState?.() ?? state; } catch { /* */ }
      if (state === 3 && waited + wait < YT_BUFFER_MAX_MS) watchYt(waited + wait); // still loading the song: wait
      else ytRefused();
    }, wait);
  };

  /** Start music. Must be called synchronously from the guest's tap. */
  const play = () => {
    if (!enabled) return;
    setWanted(true);
    if (id) {
      // exactly what the wedding card does: ask the player to play inside the tap (or as soon as it is ready)
      mode.current = 'yt'; setStuck(false);
      if (yt.current.ready) { try { yt.current.p?.playVideo(); } catch { /* */ } }
      watchYt();
    }
  };

  const pause = () => {
    setWanted(false); setYtShown(false); clearTimeout(fallback.current);
    try { yt.current.p?.pauseVideo(); } catch { /* not ready */ }
    audio.current?.pause();
    setPlaying(false);
  };

  // pause while the tab is hidden; carry on when the guest comes back
  useEffect(() => {
    const vis = () => {
      if (document.hidden && wanted) { resumeOnShow.current = true; try { yt.current.p?.pauseVideo(); } catch { /* */ } audio.current?.pause(); }
      else if (!document.hidden && resumeOnShow.current) {
        resumeOnShow.current = false;
        if (mode.current === 'yt' && id) {
          try { yt.current.p?.playVideo(); } catch { /* */ }
          clearTimeout(fallback.current); // iPhone may refuse without a tap: then show the tap button over the player
          watchYt();
        }
        else void audio.current?.play().catch(() => setPlaying(false));
      }
    };
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  });
  useEffect(() => () => clearTimeout(fallback.current), []);

  /** Called from the seal tap. Reduced-motion guests get the button instead of autoplay. */
  const startFromTap = () => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    play();
  };
  const toggle = () => (playing || (wanted && !stuck) ? pause() : play());
  const hideYt = () => setYtShown(false);
  return { enabled: enabled && !ytFailed, playing, wanted: wanted && !stuck, toggle, startFromTap, ytShown: showMini, hideYt };
}

/** Round floating button. Playing: a note with moving bars. Not playing: it widens to say "Tap for music". */
export function MusicButton({ playing, wanted, onToggle, lang }: { playing: boolean; wanted: boolean; onToggle: () => void; lang: Lang }) {
  const starting = wanted && !playing;
  const label = playing ? (lang === 'ms' ? 'Hentikan muzik' : 'Pause music')
    : starting ? (lang === 'ms' ? 'Memulakan muzik…' : 'Starting music…') : (lang === 'ms' ? 'Tekan untuk muzik' : 'Tap for music');
  return (
    <button type="button" className={'xm-music' + (playing ? ' is-on' : starting ? ' is-wait' : ' is-off')} onClick={onToggle} aria-label={label} aria-pressed={playing} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" fill="currentColor" /><circle cx="17.5" cy="16" r="2.5" fill="currentColor" />
      </svg>
      {playing && <span className="xm-music-bars" aria-hidden="true"><i /><i /><i /></span>}
      {!playing && <span className="xm-music-text">{label}</span>}
    </button>
  );
}

/** Caption and close button above the small visible YouTube player (the player itself is positioned by CSS). */
export function YtMiniBar({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  return (
    <div className="xm-yt-bar" role="note">
      <span>{lang === 'ms' ? 'Mahu lagu pilihan? Tekan ▶' : 'Want the chosen song? Press ▶'}</span>
      <button type="button" onClick={onClose} aria-label={lang === 'ms' ? 'Tutup' : 'Close'}>×</button>
    </div>
  );
}
