import type { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { fail, json, ownOrder, sameOrigin } from '@/lib/api';

// POST: suggests the couple's own wording in the card's other language (Malay <-> English).
// Nothing is saved here: the editor shows the suggestion in the second-language boxes, the couple edits it, then saves the card as usual.
// Only the text fields the editor sends are translated; names, venue and address never leave the card.

const MAX_ITEMS = 60, MAX_TEXT = 600, MAX_TOTAL = 9000;
const PER_HOUR = 20;
const hits = new Map<string, number[]>(); // per user, per server instance: a soft guard against loops, not billing control

const SYSTEM = `You translate the wording of a Malaysian wedding invitation for the card's second language.
Rules:
- Translate each item's text into the target language. Keep each item's id unchanged and return every id you were given.
- Keep the tone warm and formal, as on a printed wedding card. Natural, idiomatic wording beats a word-for-word copy.
- Copy these exactly as written, without translating or transliterating them: Arabic script, Jawi, Chinese or Tamil script, personal names, honorifics and titles (Dato', Datin, Tan Sri, Tuan, Puan, Encik, Cik, Haji, Hajah, Dr, Ir, Bin, Binti, A/L, A/P), place names, the placeholder {hosts}, numbers, dates, times, phone numbers and links.
- Islamic phrases commonly kept in Malay or Arabic on English cards (Assalamualaikum, Walimatul Urus, InsyaAllah, Alhamdulillah, Bismillah) may stay as they are.
- Keep line breaks where the original has them. Do not add quotation marks, notes or explanations.
- If an item is already in the target language, return it unchanged.`;

const SCHEMA = {
  type: 'object',
  properties: { items: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, text: { type: 'string' } }, required: ['id', 'text'], additionalProperties: false } } },
  required: ['items'],
  additionalProperties: false,
} as const;

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(req)) return fail('Bad origin.', 403);
  const r = await ownOrder((await ctx.params).id);
  if ('res' in r) return r.res;
  if (!process.env.ANTHROPIC_API_KEY) return fail('Translation is not set up yet. Please type the English wording yourself for now.', 503);

  const now = Date.now(), mine = (hits.get(r.user.id) || []).filter((t) => now - t < 3600_000);
  if (mine.length >= PER_HOUR) return fail('Too many translations in the last hour. Please try again a little later.', 429);

  const body = await req.json().catch(() => null);
  const to = body?.to === 'ms' ? 'ms' : body?.to === 'en' ? 'en' : null;
  if (!to) return fail('Choose a language.');
  const items = (Array.isArray(body?.items) ? body.items : [])
    .filter((x: unknown): x is { id: string; text: string } => !!x && typeof (x as { id: unknown }).id === 'string' && typeof (x as { text: unknown }).text === 'string')
    .map((x: { id: string; text: string }) => ({ id: x.id.slice(0, 40), text: x.text.slice(0, MAX_TEXT).trim() }))
    .filter((x: { text: string }) => x.text)
    .slice(0, MAX_ITEMS);
  if (!items.length) return fail('There is no wording to translate yet.');
  if (items.reduce((n: number, x: { text: string }) => n + x.text.length, 0) > MAX_TOTAL) return fail('Too much text to translate at once.');
  hits.set(r.user.id, [...mine, now]);

  const target = to === 'en' ? 'English' : 'Bahasa Melayu (Malaysian Malay)';
  try {
    const client = new Anthropic();
    const res = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEM,
      messages: [{ role: 'user', content: `Target language: ${target}\n\nItems (JSON):\n${JSON.stringify(items)}` }],
    });
    if (res.stop_reason === 'refusal') return fail('This wording could not be translated automatically. Please type it yourself.', 422);
    if (res.stop_reason === 'max_tokens') return fail('The wording was too long to translate at once.', 422);
    const text = res.content.map((b) => (b.type === 'text' ? b.text : '')).join('');
    const parsed = JSON.parse(text) as { items?: { id: string; text: string }[] };
    const sent = new Set(items.map((x: { id: string }) => x.id));
    const out: Record<string, string> = {};
    for (const x of parsed.items || []) if (sent.has(x.id) && typeof x.text === 'string') out[x.id] = x.text.slice(0, MAX_TEXT).trim();
    return json({ to, items: out });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return fail('Translation is busy right now. Please try again in a minute.', 429);
    if (e instanceof Anthropic.APIError) return fail('Translation failed. Please try again.', 502);
    if (e instanceof SyntaxError) return fail('Translation came back incomplete. Please try again.', 502);
    throw e;
  }
}
