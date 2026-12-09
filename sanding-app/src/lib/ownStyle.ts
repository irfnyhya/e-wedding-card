// The couple's per-button switches and own text/button colours: kept out of card.ts so tests can load them without the engine.
// Both are additive: a card that never touched them has none of these keys and renders exactly as before.

/** maps, waze, gcal, ics: the buttons under the date and venue. dockCal, dockLoc: Kalendar and Lokasi in the bottom bar. */
export const BTN_KEYS = ['maps', 'waze', 'gcal', 'ics', 'dockCal', 'dockLoc'] as const;
export type BtnKey = (typeof BTN_KEYS)[number];

export type OwnStyle = {
  /** Card buttons the couple switched off; absent = all on. */
  btnOff?: BtnKey[];
  /** The couple's own colours on the invitation pages (Diraja); absent = the design's own. */
  colHead?: string; colText?: string; colBtn?: string; colBtnText?: string;
  /** Button look with the couple's colour; absent = as the design draws it. */
  btnFill?: 'solid' | 'outline';
};

export const COLOUR_KEYS = ['colHead', 'colText', 'colBtn', 'colBtnText', 'btnFill'] as const;

/** True when the couple chose any of their own text or button colours (a Diraja feature). */
export const hasOwnColours = (o: OwnStyle) => COLOUR_KEYS.some((k) => !!o[k]);

const hexColour = (v: unknown) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : '');

/** Only the keys that are set, so cards without them save exactly as before. */
export function cleanOwnStyle(o: Record<string, unknown>): OwnStyle {
  const out: OwnStyle = {};
  const off = BTN_KEYS.filter((k) => Array.isArray(o.btnOff) && o.btnOff.includes(k));
  if (off.length) out.btnOff = off;
  for (const k of ['colHead', 'colText', 'colBtn', 'colBtnText'] as const) { const v = hexColour(o[k]); if (v) out[k] = v; }
  if (o.btnFill === 'solid' || o.btnFill === 'outline') out.btnFill = o.btnFill;
  return out;
}

/** Drops the colours when the paid package is below Diraja; the button switches stay (every package has them). */
export function gateOwnColours<T extends OwnStyle>(c: T): T {
  const out = { ...c };
  COLOUR_KEYS.forEach((k) => delete out[k]);
  return out;
}

// ---- contrast, against what tools/uc-backs.mjs measured behind each group on each design (src/lib/ucBacks.json)
export type Group = 'h' | 't' | 'b';
/** darkest and lightest background behind the group's lines, and the share of lines over a pattern or photo */
export type Backs = Partial<Record<Group, [string, string, number]>>;
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
};
export const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/** The text colour a filled button gets when the couple picks none (same rule as the card's renderer). */
export const inkFor = (hex: string) => (lum(hex) > 0.36 ? '#1d1a17' : '#ffffff');
/** WCAG-style minimums: large headings and names 3, body text 4.5, buttons 3. */
export const NEED: Record<Group, number> = { h: 3, t: 4.5, b: 3 };
/** Lines over a pattern or photo above this share: the warning says to check the preview. */
export const BUSY = 0.35;

/** Per group: the lowest contrast of the couple's colour on this design, and whether much of it sits on a pattern. null = not chosen or not measured. */
export function colourCheck(c: OwnStyle, backs: Backs | undefined): Record<Group, { min: number; busy: boolean } | null> {
  const one = (g: Group, fg: string | undefined) => {
    const b = backs?.[g];
    if (!fg || !b) return null;
    return { min: Math.min(contrast(fg, b[0]), contrast(fg, b[1])), busy: b[2] > BUSY };
  };
  let btn = null as { min: number; busy: boolean } | null;
  if (c.colBtn && c.btnFill === 'solid') btn = { min: contrast(c.colBtnText || inkFor(c.colBtn), c.colBtn), busy: false };
  else if (c.colBtn) btn = one('b', c.colBtn);
  return { h: one('h', c.colHead), t: one('t', c.colText), b: btn };
}
