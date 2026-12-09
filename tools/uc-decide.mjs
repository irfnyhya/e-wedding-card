// Decides which design families keep their own colours for headings (h), text (t) or buttons (b), from sanding-app/src/lib/ucBacks.json.
//   node tools/uc-decide.mjs            prints the summary and the UC_OFF line for src/3m-features.js
// A group stays as designed on a family when, on most of its colourways, no single colour reaches the minimum contrast
// against both the darkest and the lightest background behind it (headings 3, text 4.5). Buttons never do: Filled always reads.
// Groups whose lines mostly sit on a pattern are listed but stay on: checked by eye (2026-12-10) they read cleanly with a
// suitable colour, and the editor tells the couple to check the preview there.
// Families hidden from the gallery are not measured and keep all their colours.
import { readFileSync } from 'node:fs';
import { FAMILIES, THEME } from '../sanding-app/src/lib/invite/engine.js';
const B = JSON.parse(readFileSync(new URL('../sanding-app/src/lib/ucBacks.json', import.meta.url), 'utf8'));
const lum = (h) => { const n = parseInt(h.slice(1), 16), f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(n >> 16 & 255) + 0.7152 * f(n >> 8 & 255) + 0.0722 * f(n & 255); };
const con = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
// best a single colour can do against two backgrounds: scan the luminance range
const best = (lo, hi) => { const a = lum(lo), b = lum(hi); let m = 0; for (let i = 0; i <= 200; i++) { const L = i / 200; m = Math.max(m, Math.min(con(L, a), con(L, b))); } return m; };
const NEED = { h: 3, t: 4.5 };
const fams = {};
for (const [id, g3] of Object.entries(B)) { const f = THEME[id]?.fam; if (f) (fams[f] ||= []).push(g3); }
const off = {}, why = {}, warn = {};
for (const [f, list] of Object.entries(fams)) {
  for (const g of ['h', 't', 'b']) {
    const rows = list.filter((x) => x[g]);
    if (!rows.length) continue;
    const span = g === 'b' ? 0 : rows.filter((x) => best(x[g][0], x[g][1]) < NEED[g]).length;
    const busy = rows.filter((x) => x[g][2] > 0.5).length;
    if (span * 2 > rows.length) { off[f] = (off[f] || '') + g; (why[f] ||= []).push(`${g}: dark and light panels (${span}/${rows.length})`); }
    else if (busy * 2 > rows.length) (warn[f] ||= []).push(`${g}: on a pattern (${busy}/${rows.length})`);
  }
}
// families with no measured colourway (hidden from the gallery; only older cards use them) keep their colours too
for (const f of Object.keys(FAMILIES)) if (!fams[f]) { off[f] = 'htb'; (why[f] ||= []).push('not in the gallery, not measured'); }
const ids = Object.keys(B).length, nf = Object.keys(fams).length;
console.log(`${ids} colourways, ${nf} families measured; ${Object.keys(off).length} families keep some colours as designed`);
for (const [f, w] of Object.entries(why)) console.log(`  ${f}: ${w.join('; ')}`);
console.log(`${Object.keys(warn).length} families stay on with a "check the preview" note:`);
for (const [f, w] of Object.entries(warn)) console.log(`  ${f}: ${w.join('; ')}`);
console.log('\nconst UC_OFF=' + JSON.stringify(off) + ';');
