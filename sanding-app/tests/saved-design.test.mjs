// A saved card must always render its stored design, even when that design is hidden from the gallery (2026-12-07 regression)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { THEME, THEMES } from '../src/lib/invite/engine.js';
import { templateId } from '../src/lib/templates.ts';

test('hidden designs exist: the gallery offers fewer ids than the engine renders', () => {
  assert.ok(Object.keys(THEME).length > THEMES.length);
});

test('every renderable id, hidden or shown, is kept as the saved template', () => {
  for (const id of Object.keys(THEME)) assert.equal(templateId(id), id, id);
});

test('a hidden painting design keeps its id instead of falling back to the default envelope', () => {
  const shown = new Set(THEMES.map((t) => t.id));
  const hidden = Object.keys(THEME).filter((id) => !shown.has(id));
  assert.ok(hidden.length > 0);
  for (const id of hidden) assert.notEqual(templateId(id), null, id);
});

test('unknown ids are still rejected, legacy ids still map', () => {
  assert.equal(templateId('no-such-design'), null);
  assert.equal(templateId('__proto__'), null);
  assert.equal(templateId('songket'), 'sampul-merah');
});
