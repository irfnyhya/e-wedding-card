// Per-button switches and the couple's own text/button colours (2026-12-10). Both are additive: older cards are untouched.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BTN_KEYS, cleanOwnStyle, colourCheck, contrast, gateOwnColours, hasOwnColours, inkFor, NEED } from '../src/lib/ownStyle.ts';
import { FAMILIES, ucOk } from '../src/lib/invite/engine.js';

test('a card that never touched the new options gets none of the new keys', () => {
  assert.deepEqual(cleanOwnStyle({}), {});
  assert.deepEqual(cleanOwnStyle({ btnOff: [], colHead: '', colText: null, btnFill: '' }), {});
});

test('button switches keep only known keys, in a fixed order', () => {
  assert.deepEqual(cleanOwnStyle({ btnOff: ['waze', 'nope', 'dockLoc', 'maps', '__proto__'] }).btnOff, ['maps', 'waze', 'dockLoc']);
  assert.deepEqual(cleanOwnStyle({ btnOff: 'maps' }), {});
  assert.equal(BTN_KEYS.length, 6);
});

test('colours must be #rrggbb; anything else is dropped so nothing reaches the CSS', () => {
  const c = cleanOwnStyle({ colHead: '#AA0011', colText: 'red', colBtn: '#123', colBtnText: '#fff;}body{', btnFill: 'dotted' });
  assert.deepEqual(c, { colHead: '#aa0011' });
  assert.deepEqual(cleanOwnStyle({ colBtn: '#0a7a3a', btnFill: 'outline' }), { colBtn: '#0a7a3a', btnFill: 'outline' });
});

test('colours count as a Diraja choice; button switches do not', () => {
  assert.equal(hasOwnColours({ btnOff: ['maps'] }), false);
  assert.equal(hasOwnColours({ colText: '#222222' }), true);
  assert.equal(hasOwnColours({ btnFill: 'solid' }), true);
});

test('gating below Diraja drops the colours and keeps the button switches', () => {
  const c = { btnOff: ['waze'], colHead: '#aa0011', colText: '#222222', colBtn: '#0a7a3a', colBtnText: '#ffffff', btnFill: 'solid', other: 1 };
  assert.deepEqual(gateOwnColours(c), { btnOff: ['waze'], other: 1 });
});

test('the colour support list only names real families, and unknown families get no colours', () => {
  assert.equal(ucOk('no-such-family', 'h'), false);
  const fams = Object.keys(FAMILIES);
  assert.ok(fams.some((f) => ucOk(f, 'h') && ucOk(f, 't') && ucOk(f, 'b')));
});

test('contrast and the filled-button ink follow the usual luminance rule', () => {
  assert.equal(Math.round(contrast('#000000', '#ffffff')), 21);
  assert.equal(contrast('#777777', '#777777'), 1);
  assert.equal(inkFor('#0b5d4b'), '#ffffff');
  assert.equal(inkFor('#f2c94c'), '#1d1a17');
});

test('colour check warns against the darkest and the lightest background of the design', () => {
  const backs = { h: ['#f5efe4', '#f8f4ec', 0], t: ['#1c1317', '#f1eee6', 0.1], b: ['#f5efe4', '#f8f4ec', 0.5] };
  const r = colourCheck({ colHead: '#0b5d4b', colText: '#333333', colBtn: '#f2c94c' }, backs);
  assert.ok(r.h.min >= NEED.h);
  assert.ok(r.t.min < NEED.t);          // dark text can't read on the dark band of this design
  assert.ok(r.b.min < NEED.b && r.b.busy);
  assert.deepEqual(colourCheck({}, backs), { h: null, t: null, b: null });
  // filled buttons: the button text against the couple's own fill, whatever is behind
  assert.ok(colourCheck({ colBtn: '#0b5d4b', btnFill: 'solid' }, backs).b.min > 7);
  assert.equal(colourCheck({ colHead: '#000000' }, undefined).h, null);
});
