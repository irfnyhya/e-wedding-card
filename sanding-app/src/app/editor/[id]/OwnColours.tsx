'use client';
// The couple's own text and button colours (Diraja), and the per-button switches. Both are additive:
// an empty colour is the design's own, and a button is on unless it is in btnOff.
import { themeOf, ucOk } from '@/lib/invite/engine';
import { BTN_KEYS, type BtnKey, type Card } from '@/lib/card';
import { colourCheck, NEED, type Backs, type Group } from '@/lib/ownStyle';
// what is painted behind the headings, text and buttons of every design, measured by tools/uc-backs.mjs
import BACKS from '@/lib/ucBacks.json';

type SetFn = <K extends keyof Card>(k: K, v: Card[K]) => void;

const BTN_LABELS: Record<BtnKey, [string, string]> = {
  maps: ['Google Maps', 'Google Maps'],
  waze: ['Waze', 'Waze'],
  gcal: ['Kalendar Google', 'Google Calendar'],
  ics: ['Apple / Outlook (.ics)', 'Apple / Outlook (.ics)'],
  dockCal: ['Bar bawah: Kalendar', 'Bottom bar: Calendar'],
  dockLoc: ['Bar bawah: Lokasi', 'Bottom bar: Location'],
};

export function CardButtons({ c, set }: { c: Card; set: SetFn }) {
  const off = new Set(c.btnOff || []);
  const toggle = (k: BtnKey, on: boolean) => {
    const next = BTN_KEYS.filter((x) => (x === k ? !on : off.has(x)));
    set('btnOff', next.length ? next : undefined);
  };
  return (
    <>
      <div className="section-title"><h3>Buttons on the card</h3><span className="muted" style={{ fontSize: 12 }}>Untick to hide one button</span></div>
      <div className="rows">{BTN_KEYS.map((k) => {
        const [ms, en] = BTN_LABELS[k];
        return <label key={k} className="check"><input type="checkbox" checked={!off.has(k)} onChange={(e) => toggle(k, e.target.checked)} /> <span>{ms === en ? ms : <>{ms} <span className="muted">· {en}</span></>}</span></label>;
      })}</div>
      <p className="muted" style={{ fontSize: 13, margin: '6px 0 0' }}>Maps, Waze and the calendars sit under the date and venue; the bottom bar is the row of icons at the foot of the card.</p>
    </>
  );
}


export function OwnColours({ c, set, tag, dim }: { c: Card; set: SetFn; tag: React.ReactNode; dim: (on: boolean) => React.CSSProperties }) {
  const th = themeOf(c.template), fam = th.fam;
  const ok: Record<Group, boolean> = { h: ucOk(fam, 'h'), t: ucOk(fam, 't'), b: ucOk(fam, 'b') };
  const backs = (BACKS as unknown as Record<string, Backs>)[c.template];
  const check = colourCheck(c, backs);
  const accent = c.useAccent ? c.accent : th.c.accent;
  const warn = (g: Group) => {
    const v = check[g];
    if (!ok[g]) return null;
    if (!v) return !backs && (g === 'h' ? c.colHead : g === 't' ? c.colText : c.colBtn) ? <span className="hint" role="status" style={{ color: '#9a5b00' }}>Check this colour in the preview: it can&apos;t be checked on this design automatically.</span> : null;
    if (v.min < NEED[g]) return <span className="hint" role="status" style={{ color: '#b3261e' }}>Hard to read on this design (contrast {v.min.toFixed(1)}:1, aim for {NEED[g]}:1 or more). Try a {g === 'b' && c.btnFill === 'solid' ? 'different button or text' : 'darker or lighter'} colour.</span>;
    if (v.busy) return <span className="hint" role="status" style={{ color: '#9a5b00' }}>Some of it sits on a pattern on this design. Check it in the preview.</span>;
    return null;
  };
  const picker = (k: 'colHead' | 'colText' | 'colBtn' | 'colBtnText', label: string, dflt: string, g: Group) => (
    <div className="field">
      <label htmlFor={'f-' + k}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, ...dim(ok[g]) }}>
        <input type="color" id={'f-' + k} disabled={!ok[g]} value={c[k] || dflt} onChange={(e) => set(k, e.target.value)} style={{ width: 64, height: 36, border: '1px solid var(--line)', borderRadius: 8, background: 'none' }} />
        {c[k] ? <button type="button" className="btn btn-ghost btn-sm" onClick={() => set(k, undefined)}>Design&apos;s own</button> : <span className="muted" style={{ fontSize: 13 }}>Design&apos;s own</span>}
      </div>
      {!ok[g] ? <span className="hint">On this design these sit on artwork or on both dark and light panels, so they keep the design&apos;s own colours.</span> : k !== 'colBtnText' && k !== 'colBtn' && warn(g)}
    </div>
  );
  const none = !ok.h && !ok.t && !ok.b;
  return (
    <div className="toggle-row"><span className="switch-sp" /><div className="body">
      <div className="top"><b>Text and button colours</b>{tag}</div>
      <p className="muted" style={{ fontSize: 13 }}>{none ? 'This design draws its text over photos or artwork, so its text and buttons keep the design’s own colours.' : 'Your own colours for the invitation pages (the cover stays as designed). Leave one as the design’s own to keep it.'}</p>
      {!none && <div className="fieldset">
        {picker('colHead', 'Headings and names', accent, 'h')}
        {picker('colText', 'Text', th.c.ink, 't')}
        {picker('colBtn', 'Buttons', accent, 'b')}
        <div className="field"><label htmlFor="f-bfill">Button style</label>
          <select id="f-bfill" disabled={!ok.b} style={dim(ok.b)} value={c.btnFill || ''} onChange={(e) => set('btnFill', (e.target.value || undefined) as Card['btnFill'])}>
            <option value="">As designed</option><option value="solid">Filled</option><option value="outline">Outline</option>
          </select>{ok.b && (c.colBtn || c.btnFill) ? warn('b') : null}</div>
        {ok.b && (c.btnFill === 'solid' || c.btnFill === undefined) && c.colBtn && picker('colBtnText', 'Text on filled buttons', '#ffffff', 'b')}
      </div>}
    </div></div>
  );
}
