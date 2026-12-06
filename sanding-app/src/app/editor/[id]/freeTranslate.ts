/**
 * Free translation for the "English version" panel when the site has no Claude key.
 * Runs in the couple's own browser, so each couple uses their own free allowance:
 *   1. Chrome's built-in on-device translator, when the browser has it ready (free, nothing leaves the phone).
 *   2. Otherwise MyMemory's public API (free, no key, about 5,000 characters a day per person).
 * Line breaks are kept by translating line by line. {hosts} goes in with its sentence (the translators keep it);
 * if it ever comes back changed, the words around it are translated on their own instead.
 */

import { phraseFor } from './weddingPhrases';

type Lang = 'en' | 'ms';
type ChromeTranslator = { translate: (s: string) => Promise<string> };
type TranslatorApi = {
  availability: (o: { sourceLanguage: string; targetLanguage: string }) => Promise<string>;
  create: (o: { sourceLanguage: string; targetLanguage: string }) => Promise<ChromeTranslator>;
};

export class QuotaError extends Error {}

const MAX_Q = 450; // MyMemory refuses queries over 500 bytes

/** Splits a long line at sentence or comma breaks so each piece fits one query. */
function chunks(line: string): string[] {
  if (line.length <= MAX_Q) return [line];
  const out: string[] = [];
  let cur = '';
  for (const part of line.split(/(?<=[.!?;,])\s+/)) {
    if (cur && (cur + ' ' + part).length > MAX_Q) { out.push(cur); cur = ''; }
    cur = cur ? cur + ' ' + part : part;
    while (cur.length > MAX_Q) { out.push(cur.slice(0, MAX_Q)); cur = cur.slice(MAX_Q); }
  }
  if (cur) out.push(cur);
  return out;
}

/** Some browsers list the built-in translator but never answer; never wait on it for long. */
function within<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
}

async function chromeTranslator(from: Lang, to: Lang): Promise<ChromeTranslator | null> {
  const T = (globalThis as unknown as { Translator?: TranslatorApi }).Translator;
  if (!T) return null;
  try {
    const opts = { sourceLanguage: from, targetLanguage: to };
    return (await within(T.availability(opts), 3000)) === 'available' ? await within(T.create(opts), 5000) : null;
  } catch { return null; }
}

async function myMemory(q: string, from: Lang, to: Lang): Promise<string> {
  const u = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${from}|${to}`;
  const r = await fetch(u);
  const d = await r.json().catch(() => null);
  const text: string = d?.responseData?.translatedText || '';
  if (r.status === 429 || d?.quotaFinished || /^MYMEMORY WARNING/i.test(text)) throw new QuotaError();
  if (!r.ok || !text) throw new Error('translate failed');
  return text;
}

const capFirst = (src: string, out: string) => (/^\p{Lu}/u.test(src) ? out.replace(/^\p{Ll}/u, (m) => m.toUpperCase()) : out);

async function translateLine(line: string, tr: (s: string) => Promise<string>, from: Lang, to: Lang): Promise<string> {
  if (!line.trim()) return line;
  const lead = line.match(/^\s*/)![0], trail = line.match(/\s*$/)![0], core = line.trim();
  const known = phraseFor(core, from, to); // common wedding phrases the free translators get wrong
  if (known) return lead + known + trail;
  const holds = (core.match(/\{hosts\}/g) || []).length;
  const whole = capFirst(core, (await Promise.all(chunks(core).map(tr))).join(' '));
  if ((whole.match(/\{hosts\}/g) || []).length === holds) return lead + whole + trail;
  // The translator changed {hosts}: keep it exactly and translate only the words around it.
  const parts = await Promise.all(core.split(/(\{hosts\})/).map(async (p) => (p === '{hosts}' || !p.trim() ? p : p.match(/^\s*/)![0] + capFirst(p.trim(), (await Promise.all(chunks(p.trim()).map(tr))).join(' ')) + p.match(/\s*$/)![0])));
  return lead + parts.join('') + trail;
}

/** Translates each item's text; returns { id: translation }. Throws QuotaError when today's free allowance is used up. */
export async function freeTranslate(items: { id: string; text: string }[], from: Lang, to: Lang): Promise<Record<string, string>> {
  const chrome = await chromeTranslator(from, to);
  let useChrome = !!chrome;
  const one = async (s: string) => {
    if (useChrome && chrome) {
      try { const t = await within(chrome.translate(s), 8000); if (t && t.trim()) return t; } catch { /* fall through */ }
      useChrome = false; // it failed once: use MyMemory for the rest
    }
    return myMemory(s, from, to);
  };
  const cache = new Map<string, Promise<string>>();
  const tr = (s: string) => { if (!cache.has(s)) cache.set(s, one(s)); return cache.get(s)!; };

  const out: Record<string, string> = {};
  for (const it of items) {
    const lines = it.text.split('\n');
    const done: string[] = [];
    for (const line of lines) done.push(await translateLine(line, tr, from, to));
    out[it.id] = done.join('\n');
  }
  return out;
}
