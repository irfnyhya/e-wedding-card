'use client';
// "Mesej jemputan WhatsApp": the couple's own invite text, with placeholders and a live WhatsApp-style preview.
import { Fragment, useRef } from 'react';
import type { Card } from '@/lib/card';
import { coverNames, fmtDate, T } from '@/lib/invite/engine';
import { PLACEHOLDERS, SHARE_MSG_MAX, SHARE_TEMPLATES, legacyShareText, shareText } from '@/lib/shareMessage';

/** WhatsApp's own marks in the preview: *bold*, _italic_, ~strike~. React escapes the text itself. */
function waFormat(text: string) {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>{i > 0 && <br />}
      {line.split(/(\*[^*\n]+\*|_[^_\n]+_|~[^~\n]+~)/g).map((p, j) => {
        if (/^\*[^*]+\*$/.test(p)) return <b key={j}>{p.slice(1, -1)}</b>;
        if (/^_[^_]+_$/.test(p)) return <i key={j}>{p.slice(1, -1)}</i>;
        if (/^~[^~]+~$/.test(p)) return <s key={j}>{p.slice(1, -1)}</s>;
        return <Fragment key={j}>{p.split(/(https?:\/\/\S+)/g).map((q, k) => (/^https?:\/\//.test(q) ? <span key={k} style={{ color: '#027eb5', textDecoration: 'underline', overflowWrap: 'anywhere' }}>{q}</span> : q))}</Fragment>;
      })}
    </Fragment>
  ));
}

export default function ShareMessageField({ c, set, guest, link }: { c: Card; set: (v: string) => void; guest: string; link: string }) {
  const ta = useRef<HTMLTextAreaElement>(null);
  const own = c.shareMsg || '';
  const tpls = SHARE_TEMPLATES[c.lang] || SHARE_TEMPLATES.ms;
  const preview = own.trim() ? shareText(c, link, guest) : legacyShareText(c, link, guest);
  const insert = (key: string) => {
    const el = ta.current, tok = `{${key}}`;
    if (!el) { set(own + tok); return; }
    const a = el.selectionStart ?? own.length, b = el.selectionEnd ?? own.length;
    set((own.slice(0, a) + tok + own.slice(b)).slice(0, SHARE_MSG_MAX));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + tok.length, a + tok.length); });
  };
  return (
    <div className="toggle-row"><span className="switch-sp" /><div className="body">
      <div className="top"><b>Mesej jemputan WhatsApp</b><span className="tag">Asas</span></div>
      <p className="muted" style={{ fontSize: 13 }}>The text that goes with each guest&apos;s link when you press WhatsApp in your dashboard. Leave it empty to keep the short default. Words in braces are filled in for every guest; <code>*bold*</code> and emoji work as in WhatsApp.</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span className="lbl">Start from</span>
        {tpls.map((t) => <button key={t.id} type="button" className="btn btn-ghost btn-sm" onClick={() => set(t.text)}>{t.name}</button>)}
        {own && <button type="button" className="btn btn-ghost btn-sm" onClick={() => set('')}>Use default</button>}
      </div>
      <div className="field">
        <label htmlFor="f-sharemsg">Your message</label>
        <textarea id="f-sharemsg" ref={ta} rows={own ? 14 : 4} maxLength={SHARE_MSG_MAX} value={own} placeholder={tpls[0].text} onChange={(e) => set(e.target.value)} style={{ fontFamily: 'inherit', lineHeight: 1.5 }} />
        <span className="hint">{own.length}/{SHARE_MSG_MAX}. If you leave out {'{pautan}'}, the card link is added at the end.</span>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }} aria-label="Insert a placeholder">
        {PLACEHOLDERS.map((p) => <button key={p.key} type="button" className="btn btn-ghost btn-sm" title={p.label} onClick={() => insert(p.key)} style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, textTransform: 'none', letterSpacing: 0 }}>{`{${p.key}}`}</button>)}
      </div>
      <div>
        <span className="lbl">Preview for {guest}</span>
        <div style={{ background: '#efeae2', borderRadius: 12, padding: 14, marginTop: 6 }}>
          <div style={{ background: '#d9fdd3', borderRadius: 8, maxWidth: 380, marginLeft: 'auto', boxShadow: '0 1px 1px rgba(0,0,0,.12)', overflow: 'hidden', color: '#111b21' }}>
            <div style={{ background: 'rgba(0,0,0,.05)', margin: 4, borderRadius: 6, padding: '8px 10px', fontSize: 12.5, lineHeight: 1.35 }}>
              <b>{(T[c.lang] || T.ms).ev[c.eventTitle]} · {coverNames(c).filter(Boolean).join(' & ') || 'Your names'}</b>
              <div style={{ opacity: 0.7 }}>{[fmtDate(c.date, c.lang), c.venue].filter(Boolean).join(' · ') || 'Link preview: date and venue'}</div>
            </div>
            <div style={{ padding: '4px 10px 10px', fontSize: 14, lineHeight: 1.45, whiteSpace: 'normal', overflowWrap: 'anywhere' }} data-testid="share-preview">{waFormat(preview)}</div>
          </div>
        </div>
      </div>
    </div></div>
  );
}
