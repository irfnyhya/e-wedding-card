// Pure helpers for the Christmas card's background music (no browser APIs, so they can be unit tested).

/** youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID, /embed/ID, /live/ID, music.youtube.com → the 11-char id, or ''. */
export function ytIdOf(u: string): string {
  const m = String(u || '').trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|music\.youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/);
  return m ? m[1] : '';
}

/**
 * Which YouTube video plays as background music: the dedicated music link, or else the card's "Song" link
 * when that is a YouTube video (organisers expect the song they set to be the one that plays).
 * Returns '' when the built-in carol should play instead.
 */
export function backgroundYtId(musicYt: string, song: string): string {
  return ytIdOf(musicYt) || ytIdOf(song);
}

/** Mono 16-bit PCM WAV from float samples in [-1, 1]. Played through an <audio> element, which iOS does not mute
 *  with the silent switch (Web Audio it does), and which loops without gaps. */
export function encodeWav(samples: Float32Array, sampleRate: number): ArrayBuffer {
  const n = samples.length, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE');
  str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  str(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, samples[i] || 0));
    v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return buf;
}

/** Scale so the loudest sample sits at `peak` (quiet renders get louder, clipped ones come down). */
export function normalise(samples: Float32Array, peak = 0.9): Float32Array {
  let max = 0;
  for (let i = 0; i < samples.length; i++) max = Math.max(max, Math.abs(samples[i]));
  if (!max) return samples;
  const k = peak / max, out = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i++) out[i] = samples[i] * k;
  return out;
}

/** A tiny silent WAV (0.05 s) as a data URI: playing it inside the tap unlocks the <audio> element on iOS,
 *  so the real track can start a moment later, once it is ready, without another tap. */
export const SILENT_WAV = (() => {
  const b = new Uint8Array(encodeWav(new Float32Array(400), 8000));
  let s = '';
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return 'data:audio/wav;base64,' + (typeof btoa === 'function' ? btoa(s) : Buffer.from(s, 'binary').toString('base64'));
})();
