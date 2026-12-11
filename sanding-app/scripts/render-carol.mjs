// Renders the Christmas card's built-in carol (Jingle Bells, public domain) to public/xmas/jingle-bells.m4a.
// Needs the dev server running (npm run dev) and Playwright's Chromium. Usage:
//   node scripts/render-carol.mjs [http://localhost:3217/xmas/<any card id>] [chromium executable path]
// The synthesis lives in src/app/xmas/_ui/music.tsx (scheduleCarol); the page exposes it in development only.
// AAC in MP4 is used because every iPhone plays it through an <audio> element, which the silent switch does not mute.
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const url = process.argv[2] || 'http://localhost:3000/xmas/demo';
const b = await chromium.launch({ executablePath: process.argv[3] || undefined, args: ['--autoplay-policy=no-user-gesture-required'] });
const pg = await b.newPage();
await pg.goto(url); await pg.waitForFunction(() => typeof window.__xmasRenderCarol === 'function', null, { timeout: 30000 });
const b64 = await pg.evaluate(async () => {
  const wav = await (await fetch(await window.__xmasRenderCarol())).arrayBuffer();
  const ctx = new AudioContext({ sampleRate: 44100 }), buf = await ctx.decodeAudioData(wav);
  const dest = ctx.createMediaStreamDestination(), src = ctx.createBufferSource(); src.buffer = buf; src.connect(dest);
  const rec = new MediaRecorder(dest.stream, { mimeType: 'audio/mp4;codecs=mp4a.40.2', audioBitsPerSecond: 96000 }), parts = [];
  rec.ondataavailable = (e) => parts.push(e.data);
  const done = new Promise((r) => { rec.onstop = r; });
  rec.start(); src.start(ctx.currentTime + 0.01);
  await new Promise((r) => { src.onended = r; }); rec.stop(); await done;
  const bytes = new Uint8Array(await new Blob(parts).arrayBuffer());
  let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
});
writeFileSync(new URL('../public/xmas/jingle-bells.m4a', import.meta.url), Buffer.from(b64, 'base64'));
console.log('wrote public/xmas/jingle-bells.m4a', Math.round(b64.length * 0.75 / 1024), 'KB');
await b.close();
