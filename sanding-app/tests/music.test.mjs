import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ytIdOf, backgroundYtId, encodeWav, normalise, SILENT_WAV } from '../src/lib/santa/music-core.ts';

test('ytIdOf reads every common YouTube link shape', () => {
  for (const u of ['https://youtu.be/TFsZy9t-qDc', 'https://youtu.be/TFsZy9t-qDc?si=abc', 'https://www.youtube.com/watch?v=TFsZy9t-qDc',
    'https://m.youtube.com/watch?feature=share&v=TFsZy9t-qDc', 'https://www.youtube.com/shorts/TFsZy9t-qDc', 'https://music.youtube.com/watch?v=TFsZy9t-qDc'])
    assert.equal(ytIdOf(u), 'TFsZy9t-qDc', u);
  assert.equal(ytIdOf('https://open.spotify.com/track/abc'), '');
  assert.equal(ytIdOf(''), '');
});

test('the card Song link plays as background music when no separate music link is set (the iPhone report)', () => {
  assert.equal(backgroundYtId('', 'https://youtu.be/TFsZy9t-qDc'), 'TFsZy9t-qDc');
  assert.equal(backgroundYtId('https://youtu.be/dQw4w9WgXcQ', 'https://youtu.be/TFsZy9t-qDc'), 'dQw4w9WgXcQ');
  assert.equal(backgroundYtId('', 'https://open.spotify.com/track/abc'), ''); // Spotify can't play hidden → carol
  assert.equal(backgroundYtId('', ''), '');
});

test('encodeWav writes a valid mono 16-bit WAV that an <audio> element can play', () => {
  const buf = encodeWav(new Float32Array([0, 1, -1, 0.5]), 32000), v = new DataView(buf);
  const str = (o, n) => String.fromCharCode(...new Uint8Array(buf, o, n));
  assert.equal(str(0, 4), 'RIFF'); assert.equal(str(8, 4), 'WAVE'); assert.equal(str(36, 4), 'data');
  assert.equal(v.getUint32(4, true), buf.byteLength - 8);
  assert.equal(v.getUint16(22, true), 1); assert.equal(v.getUint32(24, true), 32000); assert.equal(v.getUint16(34, true), 16);
  assert.equal(v.getUint32(40, true), 8);
  assert.deepEqual([v.getInt16(44, true), v.getInt16(46, true), v.getInt16(48, true)], [0, 32767, -32768]);
});

test('normalise brings the loudest sample to the target peak, and leaves silence alone', () => {
  const out = normalise(new Float32Array([0.1, -0.2, 0.05]), 0.8);
  assert.ok(Math.abs(Math.max(...out.map(Math.abs)) - 0.8) < 1e-6);
  const z = new Float32Array(3); assert.equal(normalise(z), z);
});

test('the silent unlock clip is a small WAV data URI', () => {
  assert.match(SILENT_WAV, /^data:audio\/wav;base64,UklGR/);
  assert.ok(SILENT_WAV.length < 2000);
});

test('ytStartOf reads the start time from a YouTube link', async () => {
  const { ytStartOf } = await import('../src/lib/santa/music-core.ts');
  assert.equal(ytStartOf('https://youtu.be/-se7zpa71DY?t=5'), 5);
  assert.equal(ytStartOf('https://youtu.be/-se7zpa71DY?si=abc&t=5s'), 5);
  assert.equal(ytStartOf('https://www.youtube.com/watch?v=-se7zpa71DY&t=1m5s'), 65);
  assert.equal(ytStartOf('https://youtu.be/-se7zpa71DY?start=1:05'), 65);
  assert.equal(ytStartOf('https://youtu.be/-se7zpa71DY?si=_IOjXlCCuKdHZG2n'), 0);
});
