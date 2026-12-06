'use client';
import { useState } from 'react';
import { CARD_SECTIONS, copyFor } from '@/lib/invite/engine';
import type { Card, TrText } from '@/lib/card';
import { freeTranslate, QuotaError } from './freeTranslate';

/** One piece of the couple's own wording that can have a second-language version. Ids match the translate route and TrText. */
type Item = { id: string; label: string; src: string; long: boolean; max: number };
type ListKey = 'customSecs' | 'events' | 'schedule' | 'contacts' | 'wishlist';

function sourceItems(c: Card): Item[] {
  const out: Item[] = [];
  const add = (id: string, label: string, src: string | undefined, max: number, long = false) => { if (src && src.trim()) out.push({ id, label, src: src.trim(), long, max }); };
  const L = copyFor(c);
  add('txtSalam', 'Greeting', c.txtSalam, 120);
  add('txtIntro', 'Invitation text', c.txtIntro, 600, true);
  add('txtDoaT', 'Closing title', c.txtDoaT, 60);
  add('txtDoa', 'Closing blessing / doa', c.txtDoa, 500, true);
  add('dress', 'Dress code', c.dress, 80);
  for (const [k, v] of Object.entries(c.secTitles || {})) {
    const name = (CARD_SECTIONS as [string, (l: unknown) => string][]).find(([key]) => key === k)?.[1](L) || k;
    add(`secTitles.${k}`, `Section title (${name})`, v, 60);
  }
  c.customSecs.forEach((x, i) => { add(`customSecs.${i}.title`, `Extra section ${i + 1}: title`, x.title, 60); add(`customSecs.${i}.text`, `Extra section ${i + 1}: text`, x.text, 600, true); });
  c.events.forEach((e, i) => add(`events.${i}.label`, `Session ${i + 2}: name`, e.label, 80));
  c.schedule.forEach((s, i) => add(`schedule.${i}.label`, `Programme${s.time ? ` (${s.time})` : ''}`, s.label, 80));
  if (c.x_contacts) c.contacts.forEach((x, i) => add(`contacts.${i}.role`, `Contact role${x.name ? ` (${x.name})` : ''}`, x.role, 60));
  if (c.x_gift) add('giftMsg', 'Salam kaut wording', c.giftMsg, 300, true);
  if (c.x_wishlist) { add('wlMsg', 'Wishlist wording', c.wlMsg, 300, true); c.wishlist.forEach((w, i) => add(`wishlist.${i}.name`, `Wishlist item ${i + 1}`, w.name, 80)); }
  return out;
}

function getTr(t: TrText | undefined, id: string): string {
  if (!t) return '';
  const [a, b, f] = id.split('.');
  if (a === 'secTitles') return t.secTitles?.[b] || '';
  if (f) return ((t[a as ListKey] as Record<string, string>[] | undefined)?.[+b]?.[f]) || '';
  return (t as Record<string, string | undefined>)[a] || '';
}

function setTr(t: TrText | undefined, id: string, v: string): TrText {
  const n: TrText = { ...(t || {}) };
  const [a, b, f] = id.split('.');
  if (a === 'secTitles') { n.secTitles = { ...(n.secTitles || {}), [b]: v }; return n; }
  if (f) {
    const list = [...((n[a as ListKey] as Record<string, string>[] | undefined) || [])];
    while (list.length <= +b) list.push(a === 'customSecs' ? { title: '', text: '' } : { [f]: '' });
    list[+b] = { ...list[+b], [f]: v };
    (n as Record<string, unknown>)[a] = list;
    return n;
  }
  (n as Record<string, string>)[a] = v;
  return n;
}

type Props = {
  c: Card; orderId: string;
  update: (fn: (o: Card) => Card) => void;
  flash: (m: string) => void;
  previewLang: '' | 'en' | 'ms'; setPreviewLang: (l: '' | 'en' | 'ms') => void;
};

/** "English version" (or "Malay version" on an English card): the couple's own wording for guests who tap the other language. */
export default function TranslatePanel({ c, orderId, update, flash, previewLang, setPreviewLang }: Props) {
  const [busy, setBusy] = useState(false);
  const other: 'en' | 'ms' = c.lang === 'en' ? 'ms' : 'en';
  const name = other === 'en' ? 'English' : 'Malay';
  const t = c.tr?.[other];
  const items = sourceItems(c);
  const setOne = (id: string, v: string) => update((o) => ({ ...o, tr: { ...o.tr, [other]: setTr(o.tr?.[other], id, v) } }));

  async function translate() {
    if (items.some((it) => getTr(t, it.id).trim()) && !window.confirm(`Replace the ${name} wording already in these boxes with a new suggestion?`)) return;
    setBusy(true);
    try {
      const r = await fetch(`/api/orders/${orderId}/translate`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ to: other, items: items.map((it) => ({ id: it.id, text: it.src })) }) });
      const d = await r.json().catch(() => ({}));
      let got: Record<string, string>;
      if (r.status === 503) {
        // No Claude key on this site: use the free translator from this browser instead.
        try { got = await freeTranslate(items.map((it) => ({ id: it.id, text: it.src })), c.lang === 'en' ? 'en' : 'ms', other); }
        catch (e) { flash(e instanceof QuotaError ? 'Today’s free translations are used up. Please try again tomorrow, or type the wording yourself.' : 'Translation failed. Please check your connection and try again.'); return; }
      } else if (!r.ok) { flash(d.error || 'Translation failed. Please try again.'); return; }
      else got = (d.items || {}) as Record<string, string>;
      update((o) => { let tr = o.tr?.[other]; for (const it of items) if (got[it.id]) tr = setTr(tr, it.id, got[it.id].slice(0, it.max)); return { ...o, tr: { ...o.tr, [other]: tr } }; });
      setPreviewLang(other);
      flash(`${name} suggestion added. Read it through and fix anything before you publish.`);
    } catch { flash('Translation failed. Please check your connection and try again.'); } finally { setBusy(false); }
  }

  return (
    <div className="trn-panel">
      <div className="section-title"><h3>{name} version</h3></div>
      <p className="muted" style={{ fontSize: 13, margin: '-6px 0 10px' }}>
        Guests who tap <b>{other === 'en' ? 'EN' : 'BM'}</b> on your card see this wording. The card&rsquo;s own labels (dates, RSVP, buttons) switch by themselves. Names, venue and address stay as you wrote them, and an empty box shows your own wording.
      </p>
      {!c.x_lang && <p className="trn-note">Guests can only switch language when the BM / EN switch is on. <button type="button" className="btn btn-ghost btn-sm" onClick={() => update((o) => ({ ...o, x_lang: true }))}>Turn on the switch</button></p>}
      {items.length === 0 ? <p className="muted" style={{ fontSize: 13 }}>You haven&rsquo;t written any wording of your own yet. The default wording already comes in both languages.</p> : <>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
          <button type="button" className="btn btn-sm" disabled={busy} onClick={translate}>{busy ? 'Translating…' : `Translate to ${name}`}</button>
          <button type="button" className="btn btn-ghost btn-sm" aria-pressed={previewLang === other} onClick={() => setPreviewLang(previewLang === other ? '' : other)}>{previewLang === other ? `Preview in ${c.lang === 'en' ? 'English' : 'BM'}` : `Preview in ${name}`}</button>
        </div>
        <span className="hint" style={{ display: 'block', marginBottom: 12 }}>The translation is a machine suggestion. Read it and change anything that doesn&rsquo;t sound like you.</span>
        <div className="fieldset">
          {items.map((it) => {
            const v = getTr(t, it.id), id = `tr-${it.id.replace(/\./g, '-')}`;
            return <div className="field full" key={it.id}>
              <label htmlFor={id}>{it.label}</label>
              <p className="trn-src">{it.src}</p>
              {it.long
                ? <textarea id={id} rows={3} maxLength={it.max} value={v} placeholder={`${name} wording`} onChange={(e) => setOne(it.id, e.target.value)} />
                : <input id={id} type="text" maxLength={it.max} value={v} placeholder={`${name} wording`} onChange={(e) => setOne(it.id, e.target.value)} />}
            </div>;
          })}
        </div>
      </>}
    </div>
  );
}
