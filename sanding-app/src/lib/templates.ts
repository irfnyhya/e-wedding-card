import { LEGACY, THEME } from './invite/engine.js';

/** Every colourway id the engine can render, offered in the gallery or not.
 *  Saved cards must always keep their stored design, so validate against THEME (every id), never THEMES (the picker list):
 *  on 2026-12-07 checking THEMES sent every card on a hidden design to the default envelope. */
export const TEMPLATE_IDS = Object.keys(THEME);
/** Ids from the first collection; existing orders keep rendering through this map. */
export const LEGACY_TEMPLATES: Record<string, string> = LEGACY;
const own = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);
export const templateId = (v: unknown): string | null =>
  typeof v !== 'string' ? null : own(THEME, v) ? v : own(LEGACY_TEMPLATES, v) ? LEGACY_TEMPLATES[v] : null;
