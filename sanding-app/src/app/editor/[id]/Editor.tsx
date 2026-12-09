'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import InviteOverlay from '@/components/InviteOverlay';
import { families } from '@/components/HomeCards';
import { CARD_SECTIONS, copyFor, coverNames, defaultCopy, EFFECTS, FAMILIES, Music, NAME_FONTS, coverOk, PHOTO_DESIGNS, plainOf, renderInvite, T, THEMES, themeOf, fmtDate, fmtTime, ALL_EVENTS } from '@/lib/invite/engine';
import Mini from '@/components/Mini';
import JawiField from './JawiField';
import TranslatePanel from './TranslatePanel';
import ShareMessageField from './ShareMessageField';
import { CardButtons, OwnColours } from './OwnColours';
import { ADDON_OWN, BANKS, PKG, SITE_URL, displayLink, missingField, needPkg, needsPayment, type Card, type GiftAccount, type PackageId, type WishItem } from '@/lib/card';
import { supabaseBrowser } from '@/lib/supabase/client';
import { blankEvent, MAX_EXTRA_EVENTS, type EventItem } from '@/lib/events';

type Props = { orderId: string; userId: string; initial: Card; status: 'draft' | 'live'; paidPkg: PackageId | null; addonPaid: boolean; slug: string | null };
type Media = 'photo' | 'qr' | 'own' | 'og' | 'couple' | 'mono';
const MAX_PHOTOS = 6;
const TABS = ['Design', 'Couple', 'Majlis', 'Content', 'Extras', 'Review'];
const sampleGuest = (c: Card) => (c.lang === 'en' ? 'Mr Ahmad & family' : 'Encik Ahmad & keluarga');

/** Resizes an image in the browser before upload so cards stay light on mobile data. */
function shrink(file: File, max: number, type: string, q?: number): Promise<Blob> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      const g = c.getContext('2d')!;
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((b) => (b ? res(b) : rej(new Error('Could not process that image.'))), type, q);
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => rej(new Error('That file is not an image we can read.'));
    img.src = URL.createObjectURL(file);
  });
}

/** A monogram image as a transparent PNG: drawn on a clear canvas and trimmed. An image with no transparency
 *  (a scan, a JPG, black on white) has its ink turned into the shape, so the card can colour it like its own text. */
const MONO_MAX_MB = 10, MONO_MIN_PX = 500;
const isPdf = (f: File) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
/** The first page of a PDF as a PNG picture, sharp enough for a monogram. pdf.js is loaded only when a PDF is picked,
 *  and runs on the page itself (its worker module registers globalThis.pdfjsWorker), so no worker file is needed. */
async function pdfFirstPage(file: File): Promise<File> {
  // @ts-expect-error the worker module ships without types; it only registers itself on globalThis
  const [pdfjs] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs')]);
  const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  const doc = await task.promise;
  try {
    const page = await doc.getPage(1), v1 = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: Math.min(8, 1800 / Math.max(v1.width, v1.height)) });
    const canvas = document.createElement('canvas'); canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
    await page.render({ canvas, canvasContext: canvas.getContext('2d')!, viewport }).promise;
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'));
    if (!blob) throw new Error('Could not read that PDF.');
    return new File([blob], 'monogram.png', { type: 'image/png' });
  } finally { task.destroy(); }
}
/** Share of rays from the centre that meet solid ink near the edge of the monogram's box, along an oval or along
 *  a rectangle. A monogram drawn inside its own frame scores near 1; letters alone stay around half. */
function frameScore(p: Uint8ClampedArray, w: number, x0: number, y0: number, x1: number, y1: number): number {
  // measured on solid ink only, so a faint edge (paper, a screenshot's border) can't widen the box
  let a0 = x1, b0 = y1, a1 = x0, b1 = y0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (p[(y * w + x) * 4 + 3] > 100) { if (x < a0) a0 = x; if (x > a1) a1 = x; if (y < b0) b0 = y; if (y > b1) b1 = y; }
  x0 = a0; y0 = b0; x1 = a1; y1 = b1;
  const rx = (x1 - x0) / 2, ry = (y1 - y0) / 2; if (rx < 8 || ry < 8) return 0;
  const cx = x0 + rx, cy = y0 + ry;
  const ink = (x: number, y: number) => { x = Math.min(x1, Math.max(x0, Math.round(x))); y = Math.min(y1, Math.max(y0, Math.round(y))); return p[(y * w + x) * 4 + 3] > 100; };
  const hit = (f: (c: number, s: number, t: number) => boolean) => { let n = 0; for (let i = 0; i < 96; i++) { const a = i / 96 * 2 * Math.PI; for (let t = 0.86; t <= 1.001; t += 0.01) if (f(Math.cos(a), Math.sin(a), t)) { n++; break; } } return n / 96; };
  return Math.max(hit((c, s, t) => ink(cx + c * rx * t, cy + s * ry * t)), hit((c, s, t) => { const m = Math.max(Math.abs(c) / rx, Math.abs(s) / ry); return ink(cx + c / m * t, cy + s / m * t); }));
}
type MonoInfo = { small?: boolean; framed?: boolean };
function monoPng(file: File, info: MonoInfo = {}, max = 900): Promise<Blob> {
  return new Promise((res, rej) => {
    if (file.size > MONO_MAX_MB * 1024 * 1024) { rej(new Error(`That file is over ${MONO_MAX_MB} MB. Export your monogram as a PNG, SVG or PDF under ${MONO_MAX_MB} MB.`)); return; }
    if (isPdf(file)) { pdfFirstPage(file).then((png) => monoPng(png, info, max)).then(res, (e) => rej(new Error((e as Error)?.message?.startsWith('Could') ? (e as Error).message : 'Could not read that PDF. Try exporting the monogram as a PNG or SVG.'))); return; }
    const img = new Image();
    img.onload = () => {
      if (!/svg/.test(file.type) && Math.max(img.width, img.height) < MONO_MIN_PX) info.small = true;
      // an SVG has no real pixel size, so draw it at full size; other images are only ever shrunk
      const fit = max / Math.max(img.width || max, img.height || max), k = /svg/.test(file.type) ? fit : Math.min(1, fit);
      const w = Math.max(1, Math.round((img.width || max) * k)), h = Math.max(1, Math.round((img.height || max) * k));
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(img.src);
      const d = g.getImageData(0, 0, w, h), p = d.data;
      let clear = 0; for (let i = 3; i < p.length; i += 4) if (p[i] < 250) clear++;
      if (clear < p.length / 4 * 0.02) { // no real transparency: dark ink becomes the shape, the light ground goes
        for (let i = 0; i < p.length; i += 4) { const lum = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]; p[i] = p[i + 1] = p[i + 2] = 0; const a = (255 - lum) * 1.15; p[i + 3] = a < 40 ? 0 : Math.min(255, a); } // faint specks (paper, a screenshot's edge) go
      }
      // trim the empty margin so the monogram fills its spot
      let x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < 0) { rej(new Error('That image looks empty. Use your monogram on a plain or clear background.')); return; }
      info.framed = frameScore(p, w, x0, y0, x1, y1) >= 0.85;
      const pad = Math.round(Math.max(x1 - x0, y1 - y0) * 0.03);
      x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
      g.putImageData(d, 0, 0);
      const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
      o.getContext('2d')!.drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
      o.toBlob((b) => (b ? res(b) : rej(new Error('Could not process that image.'))), 'image/png');
    };
    img.onerror = () => rej(new Error('That file is not an image we can read. Use a PNG, JPG or SVG.'));
    img.src = URL.createObjectURL(file);
  });
}

/** Centre-crops an image to the link-preview shape WhatsApp and Facebook show (1.91:1). */
function crop(file: File, w: number, h: number): Promise<Blob> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.max(w / img.width, h / img.height);
      const sw = w / k, sh = h / k;
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const g = c.getContext('2d')!;
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
      g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, w, h);
      c.toBlob((b) => (b ? res(b) : rej(new Error('Could not process that image.'))), 'image/jpeg', 0.82);
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => rej(new Error('That file is not an image we can read.'));
    img.src = URL.createObjectURL(file);
  });
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return <label className="switch"><input type="checkbox" aria-label={label} checked={checked} onChange={(e) => onChange(e.target.checked)} /><span /></label>;
}

export default function Editor({ orderId, userId, initial, status, paidPkg, addonPaid, slug }: Props) {
  const router = useRouter();
  const [c, setC] = useState<Card>(initial);
  const [tab, setTab] = useState(0);
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'error'>('saved');
  const [toast, setToast] = useState('');
  const [full, setFull] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  /** '' = the card's own language; otherwise the preview shows the card as guests see it after tapping BM / EN. */
  const [previewLang, setPreviewLang] = useState<'' | 'en' | 'ms'>('');
  const [playing, setPlaying] = useState(false);
  const [openFam, setOpenFam] = useState<string | null>(() => themeOf(initial.template).fam);
  const preview = useRef<HTMLDivElement>(null);
  const dirty = useRef(false);
  const latest = useRef(c);
  useEffect(() => { latest.current = c; });

  const flash = useCallback((m: string) => { setToast(m); setTimeout(() => setToast(''), 2400); }, []);
  const set = <K extends keyof Card>(k: K, v: Card[K]) => { dirty.current = true; setC((o) => ({ ...o, [k]: v })); };

  const save = useCallback(async () => {
    setSaveState('saving');
    const r = await fetch(`/api/orders/${orderId}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content: latest.current }) });
    if (!r.ok) { setSaveState('error'); throw new Error((await r.json().catch(() => ({}))).error || 'Could not save.'); }
    dirty.current = false; setSaveState('saved');
    return r.json();
  }, [orderId]);

  // autosave
  useEffect(() => {
    if (!dirty.current) return;
    const t = setTimeout(() => { save().catch(() => {}); }, 900);
    return () => clearTimeout(t);
  }, [c, save]);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty.current) e.preventDefault(); };
    addEventListener('beforeunload', warn);
    return () => { removeEventListener('beforeunload', warn); Music.stop(); };
  }, []);

  // live preview: keeps the cover state and scroll position between repaints,
  // but a newly picked design starts closed again so its opening can be seen
  const lastTpl = useRef(c.template);
  useEffect(() => {
    const t = setTimeout(() => {
      const host = preview.current; if (!host) return;
      const newDesign = lastTpl.current !== c.template; lastTpl.current = c.template;
      const st = newDesign ? 0 : host.querySelector('.scroller')?.scrollTop || 0;
      const opened = !newDesign && (host.querySelector('.inv')?.classList.contains('opened') || false);
      if (newDesign) Music.stop();
      const shown = previewLang && previewLang !== c.lang ? ({ ...c, lang: previewLang, __trBase: c.lang } as Card) : c;
      renderInvite(host, shown, { mode: 'preview', opened, guest: c.x_guestlinks ? sampleGuest(c) : '' });
      const sc = host.querySelector('.scroller'); if (sc) sc.scrollTop = st;
    }, 220);
    return () => clearTimeout(t);
  }, [c, previewLang]);

  async function upload(file: File, kind: Media, idx?: number) {
    setUploading(idx == null ? kind : `${kind}${idx}`);
    try {
      const info: MonoInfo = {};
      const blob = kind === 'mono' ? await monoPng(file, info) : kind === 'qr' ? await shrink(file, 480, 'image/png') : kind === 'own' ? await shrink(file, 1600, 'image/jpeg', 0.8) : kind === 'og' ? await crop(file, 1200, 630) : kind === 'couple' ? await shrink(file, 1200, 'image/jpeg', 0.8) : await shrink(file, 1080, 'image/jpeg', 0.75);
      const path = `${userId}/${orderId}/${kind}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}.${kind === 'qr' || kind === 'mono' ? 'png' : 'jpg'}`;
      const sb = supabaseBrowser();
      const { error } = await sb.storage.from('card-media').upload(path, blob, { contentType: blob.type, cacheControl: '31536000' });
      if (error) throw error;
      const url = sb.storage.from('card-media').getPublicUrl(path).data.publicUrl;
      dirty.current = true;
      if (info.small) flash(`Your monogram is small and may look blurry on the card. A PNG or SVG at least ${MONO_MIN_PX} px wide works best.`);
      setC((o) => (kind === 'mono' ? { ...o, monoImg: url, coverShow: o.coverShow || (coverOk(themeOf(o.template).fam, 'mono') ? 'both' : ''), monoRing: info.framed ? 'none' : o.monoRing } : kind === 'qr' ? (idx == null ? { ...o, qr: url } : { ...o, gifts: o.gifts.map((g, j) => (j === idx ? { ...g, qr: url } : g)) }) : kind === 'own' ? { ...o, ownDesign: url } : kind === 'og' ? { ...o, ogImage: url } : kind === 'couple' ? { ...o, couplePhoto: url, photoChosen: true } : { ...o, photos: [...o.photos, url].slice(0, MAX_PHOTOS), x_gallery: true }));
    } catch (e) { flash((e as Error).message || 'Upload failed.'); } finally { setUploading(null); }
  }
  /** Several gallery photos picked at once: uploads them one after another, up to the free slots. */
  async function uploadPhotos(files: File[]) {
    const room = MAX_PHOTOS - c.photos.length;
    if (files.length > room) flash(`Only ${room} more photo${room === 1 ? '' : 's'} fit (up to ${MAX_PHOTOS}). Added the first ${room}.`);
    for (const f of files.slice(0, room)) await upload(f, 'photo');
  }
  async function removeMedia(url: string, kind: Media, idx?: number) {
    dirty.current = true;
    setC((o) => (kind === 'mono' ? { ...o, monoImg: '' } : kind === 'qr' ? (idx == null ? { ...o, qr: '' } : { ...o, gifts: o.gifts.map((g, j) => (j === idx ? { ...g, qr: '' } : g)) }) : kind === 'own' ? { ...o, ownDesign: '' } : kind === 'og' ? { ...o, ogImage: '' } : kind === 'couple' ? { ...o, couplePhoto: '', photoChosen: true } : { ...o, photos: o.photos.filter((p) => p !== url) }));
    const m = url.match(/\/card-media\/(.+)$/);
    if (m) supabaseBrowser().storage.from('card-media').remove([decodeURIComponent(m[1])]).catch(() => {});
  }

  const pk = needPkg(c);
  const live = status === 'live';
  const covered = live && !needsPayment(c, paidPkg, addonPaid);
  const addonDue = !!c.ownDesign && !addonPaid;
  const setGifts = (gifts: GiftAccount[]) => { dirty.current = true; setC((o) => ({ ...o, gifts, bank: gifts[0]?.bank || 'Maybank', accName: gifts[0]?.accName || '', accNo: gifts[0]?.accNo || '' })); };
  const setWish = (wishlist: WishItem[]) => set('wishlist', wishlist);
  const setEv = (i: number, k: keyof EventItem, v: string) => set('events', c.events.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const L = T[c.lang];
  const evOpts = Array.from(new Set([...ALL_EVENTS, c.eventTitle]));
  const dflt = defaultCopy(c);
  const LC = copyFor(c);
  const hidden = new Set(c.hideSecs || []);
  const setCs = (cs: Card['customSecs']) => set('customSecs', cs);
  const isDemoPhoto = /couple-demo\.jpg$/.test(c.couplePhoto || '');

  async function proceed() {
    const miss = missingField(c);
    if (miss) { setTab(miss[1]); flash(`Add ${miss[2]} first.`); return; }
    if (isDemoPhoto) { setTab(1); flash('Replace the sample couple photo with yours, or remove it, before publishing.'); return; }
    try { await save(); } catch (e) { flash((e as Error).message); return; }
    if (covered) { flash('Changes saved'); router.push(`/dashboard?card=${orderId}`); return; }
    router.push(`/checkout/${orderId}`);
  }

  async function laterPay() {
    try { await save(); } catch (e) { flash((e as Error).message); return; }
    router.push(`/dashboard?card=${orderId}`);
  }

  const dim = (on: boolean) => ({ opacity: on ? 1 : 0.45 });
  const tag = (p: 'Asas' | 'Permata' | 'Diraja') => <span className={`tag ${p === 'Diraja' ? 'brass' : ''}`}>{p}</span>;

  return (
    <div className="wrap">
      <div className="editor">
        <div>
          <p className="eyebrow">{live ? `Editing ${displayLink(slug || '')}` : 'New card · filled with example details, replace them with yours'}</p>
          <h1 style={{ fontSize: 'clamp(28px,4vw,40px)', margin: '8px 0 6px' }}>{live ? 'Edit card' : 'Create your card'}</h1>
          <p className="status-note" style={{ marginBottom: 16 }} aria-live="polite">{saveState === 'saving' ? 'Saving…' : saveState === 'error' ? 'Not saved. Check your connection.' : (live ? 'All changes saved' : 'Draft saved to your account')}</p>
          <div className="tabs" role="tablist">
            {TABS.map((t, i) => <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}><span className="ix">{i + 1}</span>{t}</button>)}
          </div>
          <form onSubmit={(e) => e.preventDefault()} autoComplete="off">
            {tab === 0 && <div className="panel on">
              <div className="section-title"><h3>Design</h3><span className="muted">{themeOf(c.template).desc}</span></div>
              <p className="muted" style={{ fontSize: 13, margin: '-4px 0 14px' }}>Tap a design to see its colours. The preview (the phone on the right, or the Preview button on a phone) shows it exactly as guests will, opening included.</p>
              <div className="fam-scroll"><div className="fam-pick">
                {families().map(([k, f]) => {
                  const list = THEMES.filter((t) => t.fam === k);
                  const cur = themeOf(c.template), mine = cur.fam === k, shown = mine ? cur : list[0];
                  const face = k === 'sampul' ? 'cover' : 'page';
                  const names = { brideShort: c.brideShort, groomShort: c.groomShort, side: c.side, nameOrder: c.nameOrder, lang: c.lang };
                  return [
                    <button key={k} type="button" className="fam-tile" aria-pressed={mine} aria-expanded={openFam === k}
                      onClick={() => { setOpenFam((o) => (o === k ? null : k)); if (!mine) set('template', list[0].id); }}>
                      <Mini template={shown.id} face={face} extra={names} />
                      <span className="ft-name">{f.name}</span><span className="ft-mean">{f.meaning} · {list.length} colours</span>
                    </button>,
                    openFam === k && <div key={k + '-c'} className="fam-colours" role="group" aria-label={`${f.name} colours`}>
                      <div className="fc-head"><b>{f.name}</b><span>{f.blurb}</span></div>
                      <div className="fc-row">{list.map((t) => (
                        <button key={t.id} type="button" className="fc-opt" aria-pressed={cur.id === t.id} onClick={() => set('template', t.id)}>
                          <Mini template={t.id} face={face} extra={names} /><span>{t.name}</span>
                        </button>))}</div>
                    </div>,
                  ];
                })}
              </div></div>
              {PHOTO_DESIGNS.has(themeOf(c.template).fam) && <div className="foto-note">
                {c.couplePhoto && <img src={c.couplePhoto} alt="" />}
                <div><b>This design is built on your photo</b>
                  <p>{!c.couplePhoto || isDemoPhoto ? 'It shows a sample photo now. Upload yours, a photo of you both.' : 'Using your couple photo. You can change it any time.'}</p>
                  <label className="btn btn-ghost btn-sm">{uploading === 'couple' ? 'Uploading…' : !c.couplePhoto || isDemoPhoto ? 'Upload your photo' : 'Change photo'}<input type="file" accept="image/*" hidden disabled={!!uploading} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) upload(f, 'couple'); }} /></label></div>
              </div>}
              <div className="toggle-row"><span className="switch-sp" /><div className="body"><div className="top"><b>Use your own design</b><span className="tag brass">+RM{ADDON_OWN}</span></div><p className="muted" style={{ fontSize: 13 }}>Upload your own artwork as the front of the card. The opening animation, RSVP and every other feature still work. Portrait image, at least 1080 px tall.</p>
                <div className="uploads">
                  {c.ownDesign ? <div className="ph tall"><img src={c.ownDesign} alt="Your design" /><button type="button" aria-label="Remove your design" onClick={() => removeMedia(c.ownDesign, 'own')}>✕</button></div>
                    : <label className="add" style={{ height: 150 }}>{uploading === 'own' ? 'Uploading…' : 'Upload design'}<input type="file" accept="image/*" disabled={!!uploading} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) upload(f, 'own'); }} /></label>}
                </div></div></div>
              <div className="section-title" style={{ marginTop: 18 }}><h3>Cover and monogram</h3></div>
              <div className="fieldset">
                <div className="field"><label>Your own monogram</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    {c.monoImg && <span aria-hidden="true" style={{ width: 56, height: 56, flex: 'none', background: 'var(--ink, #2a2420)', WebkitMask: `url(${c.monoImg}) center/contain no-repeat`, mask: `url(${c.monoImg}) center/contain no-repeat` }} />}
                    <label className="btn btn-ghost btn-sm">{uploading === 'mono' ? 'Uploading…' : c.monoImg ? 'Change monogram' : 'Upload monogram'}<input type="file" accept="image/png,image/svg+xml,image/jpeg,image/webp,application/pdf,.pdf" hidden disabled={!!uploading} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) upload(f, 'mono'); }} /></label>
                    {c.monoImg && <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeMedia(c.monoImg, 'mono')}>Remove</button>}
                  </div>
                  <span className="hint">Have a monogram from your designer? Upload it as a PNG, SVG or PDF, at least {MONO_MIN_PX} px and up to {MONO_MAX_MB} MB. It replaces your initials everywhere the design shows a monogram, in one colour: the design&apos;s own.</span></div>
                <JawiField value={c.jawi} onChange={(v) => set('jawi', v)} names={coverNames(c)} flash={flash} />
              </div>
              {(() => { const cf = themeOf(c.template).fam, ok = (k: 'font' | 'mono' | 'mid') => coverOk(cf, k); if (!ok('font') && !ok('mono') && !ok('mid')) return null; return (
              <div className="toggle-row"><span className="switch-sp" /><div className="body"><div className="top"><b>Cover</b>{tag('Asas')}</div><p className="muted" style={{ fontSize: 13 }}>Change the font of your names, put your monogram on the opening, or move the wording to the middle. The monogram uses your initials, or the monogram image you uploaded above.</p>
                <div className="fieldset">
                  {ok('font') && <div className="field"><label htmlFor="f-nf">Font for your names</label><select id="f-nf" value={c.nameFont} onChange={(e) => set('nameFont', e.target.value)}><option value="">The design&apos;s own</option><optgroup label="Script">{Object.entries(NAME_FONTS).filter(([, f]) => f[2] === 's').map(([k, [l, css]]) => <option key={k} value={k} style={{ fontFamily: css }}>{l}</option>)}</optgroup><optgroup label="Classic">{Object.entries(NAME_FONTS).filter(([, f]) => f[2] === 'r').map(([k, [l, css]]) => <option key={k} value={k} style={{ fontFamily: css }}>{l}</option>)}</optgroup></select></div>}
                  {ok('mono') && <div className="field"><label htmlFor="f-cs">On the cover</label><select id="f-cs" value={c.coverShow} onChange={(e) => set('coverShow', e.target.value as Card['coverShow'])}><option value="">Your names</option><option value="both">Monogram and names</option><option value="mono">Monogram only</option></select></div>}
                  {ok('mono') && !!c.coverShow && <div className="field"><label htmlFor="f-mf">Monogram font</label><select id="f-mf" value={c.monoFont} onChange={(e) => set('monoFont', e.target.value)}><option value="">Same as your names</option><optgroup label="Script">{Object.entries(NAME_FONTS).filter(([, f]) => f[2] === 's').map(([k, [l, css]]) => <option key={k} value={k} style={{ fontFamily: css }}>{l}</option>)}</optgroup><optgroup label="Classic">{Object.entries(NAME_FONTS).filter(([, f]) => f[2] === 'r').map(([k, [l, css]]) => <option key={k} value={k} style={{ fontFamily: css }}>{l}</option>)}</optgroup></select></div>}
                  {ok('mono') && !!c.coverShow && <div className="field"><label htmlFor="f-ms">Monogram size</label><select id="f-ms" value={c.monoSize} onChange={(e) => set('monoSize', e.target.value as Card['monoSize'])}><option value="xs">Extra small</option><option value="s">Small</option><option value="">Medium</option><option value="l">Large</option><option value="xl">Extra large</option><option value="xxl">Huge</option><option value="max">Largest</option></select></div>}
                  {ok('mono') && !!c.coverShow && <div className="field"><label htmlFor="f-mr">Ring around the monogram</label><select id="f-mr" value={c.monoRing} onChange={(e) => set('monoRing', e.target.value as Card['monoRing'])}><option value="">Double ring</option><option value="thin">Thin ring</option><option value="bold">Bold ring</option><option value="none">No ring</option></select></div>}
                  {ok('mid') && <div className="field"><label htmlFor="f-cp">Wording position</label><select id="f-cp" value={c.coverPos} onChange={(e) => set('coverPos', e.target.value as Card['coverPos'])}><option value="">As designed</option><option value="mid">Centre</option></select></div>}
                </div></div></div>); })()}
              <div className="section-title" style={{ marginTop: 18 }}><h3>Colour and effect</h3></div>
              <div className="toggle-row"><Toggle label="Custom accent colour" checked={c.useAccent} onChange={(v) => set('useAccent', v)} /><div className="body"><div className="top"><b>Custom accent colour</b>{tag('Diraja')}</div><p className="muted" style={{ fontSize: 13 }}>Match the card to your wedding colours.</p>
                <input type="color" aria-label="Accent colour" value={c.accent} onChange={(e) => set('accent', e.target.value)} style={{ width: 64, height: 36, border: '1px solid var(--line)', borderRadius: 8, background: 'none', ...dim(c.useAccent) }} /></div></div>
              <OwnColours c={c} set={set} tag={tag('Diraja')} dim={dim} />
              <div className="toggle-row"><span className="switch-sp" /><div className="body"><div className="top"><b>Effect</b>{tag('Asas')}</div><p className="muted" style={{ fontSize: 13 }}>A light layer that drifts over the card. Kept slow and sparse so it never fights the design.</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{Object.entries(EFFECTS).map(([k, f]) => <button key={k} type="button" className="chip" aria-pressed={(c.effect || 'none') === k} onClick={() => set('effect', k)}>{f.label}</button>)}</div></div></div>
            </div>}

            {tab === 1 && <div className="panel on">
              <div className="section-title"><h3>Bride</h3></div>
              <div className="fieldset">
                <div className="field"><label htmlFor="f-bf">Full name</label><input type="text" id="f-bf" value={c.brideFull} maxLength={120} onChange={(e) => set('brideFull', e.target.value)} /></div>
                <div className="field"><label htmlFor="f-bs">Name on cover</label><input type="text" id="f-bs" value={c.brideShort} maxLength={40} onChange={(e) => set('brideShort', e.target.value)} /></div>
              </div>
              <div className="section-title"><h3>Groom</h3></div>
              <div className="fieldset">
                <div className="field"><label htmlFor="f-gf">Full name</label><input type="text" id="f-gf" value={c.groomFull} maxLength={120} onChange={(e) => set('groomFull', e.target.value)} /></div>
                <div className="field"><label htmlFor="f-gs">Name on cover</label><input type="text" id="f-gs" value={c.groomShort} maxLength={40} onChange={(e) => set('groomShort', e.target.value)} /></div>
              </div>
              <div className="section-title"><h3>Couple photo</h3><span className="muted" style={{ fontSize: 12 }}>Optional</span></div>
              <p className="muted" style={{ fontSize: 13, margin: '-6px 0 10px' }}>Shown in an arched frame at the top of the card, right after it opens. Portrait photos work best.</p>
              <div className="uploads">
                {c.couplePhoto && <div className="ph tall"><img src={c.couplePhoto} alt="Couple photo" /><button type="button" aria-label="Remove couple photo" onClick={() => removeMedia(c.couplePhoto, 'couple')}>✕</button></div>}
                {(!c.couplePhoto || isDemoPhoto) && <label className="add" style={{ height: 150 }}>{uploading === 'couple' ? 'Uploading…' : isDemoPhoto ? <>Sample photo<br />replace with yours</> : 'Add photo'}<input type="file" accept="image/*" disabled={!!uploading} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) upload(f, 'couple'); }} /></label>}
              </div>
              <div className="section-title"><h3>Hosts</h3></div>
              <div className="fieldset">
                <div className="field full"><label htmlFor="f-hosts">Host names (usually the parents)</label><input type="text" id="f-hosts" value={c.hosts} maxLength={200} onChange={(e) => set('hosts', e.target.value)} /><span className="hint">Shown in the invitation: &ldquo;Dengan penuh kesyukuran, kami …&rdquo;</span></div>
                <div className="field"><label htmlFor="f-side">Whose majlis is this?</label><select id="f-side" value={c.side} onChange={(e) => set('side', e.target.value as Card['side'])}><option value="bride">Bride&apos;s family</option><option value="groom">Groom&apos;s family</option><option value="couple">The couple</option></select><span className="hint">Pick “The couple” for a combined majlis.</span></div>
                {c.side === 'couple' && <div className="field"><label htmlFor="f-no">Whose name first?</label><select id="f-no" value={c.nameOrder} onChange={(e) => set('nameOrder', e.target.value as Card['nameOrder'])}><option value="bride">Bride first</option><option value="groom">Groom first</option></select><span className="hint">On the cover and inside the card.</span></div>}
                <div className="field"><label htmlFor="f-ev">Event title</label><select id="f-ev" value={c.eventTitle} onChange={(e) => set('eventTitle', e.target.value as Card['eventTitle'])}>{evOpts.map((k) => <option key={k} value={k}>{T.ms.ev[k]}{c.lang === 'en' ? ` · ${T.en.ev[k]}` : ''}</option>)}</select></div>
              </div>
            </div>}

            {tab === 2 && <div className="panel on">
              <div className="fieldset">
                <div className="field"><label htmlFor="f-date">Date</label><input type="date" id="f-date" value={c.date} onChange={(e) => set('date', e.target.value)} /></div>
                <div className="field"><label htmlFor="f-hijri">Hijri date (optional)</label><input type="text" id="f-hijri" placeholder="18 Jamadilakhir 1448H" value={c.hijri} maxLength={60} onChange={(e) => set('hijri', e.target.value)} /></div>
                <div className="field"><label htmlFor="f-start">Starts</label><input type="time" id="f-start" value={c.start} onChange={(e) => set('start', e.target.value)} /></div>
                <div className="field"><label htmlFor="f-end">Ends</label><input type="time" id="f-end" value={c.end} onChange={(e) => set('end', e.target.value)} /></div>
                <div className="field full"><label htmlFor="f-venue">Venue</label><input type="text" id="f-venue" value={c.venue} maxLength={120} onChange={(e) => set('venue', e.target.value)} /></div>
                <div className="field full"><label htmlFor="f-addr">Address</label><textarea id="f-addr" style={{ minHeight: 64 }} value={c.address} maxLength={300} onChange={(e) => set('address', e.target.value)} /><span className="hint">Used for the Google Maps and Waze buttons.</span></div>
                <div className="field full"><label htmlFor="f-dress">Dress code (optional)</label><input type="text" id="f-dress" placeholder="Sage green & cream" value={c.dress} maxLength={80} onChange={(e) => set('dress', e.target.value)} /></div>
                <div className="field full"><label htmlFor="f-live">Livestream link (optional)</label><input type="url" id="f-live" placeholder="https://youtube.com/live/…" value={c.livestream} maxLength={300} onChange={(e) => set('livestream', e.target.value)} /><span className="hint">YouTube, Facebook or Zoom. Guests who can’t come get a Watch live button.</span></div>
              </div>
              <div className="section-title"><h3>More dates or venues</h3><button type="button" className="btn btn-ghost btn-sm" disabled={c.events.length >= MAX_EXTRA_EVENTS} onClick={() => set('events', [...c.events, blankEvent()])}>Add date or venue</button></div>
              <p className="muted" style={{ fontSize: 13, marginBottom: 10 }}>For an akad nikah the night before, a bertandang at the groom&apos;s side, or a second hall. Up to {MAX_EXTRA_EVENTS + 1} sessions on one card, each with its own Google Maps and Waze buttons.</p>
              <div className="rows">
                {c.events.map((ev, i) => (
                  <div className="ev-card" key={i}>
                    <div className="top"><b>Session {i + 2}</b><button type="button" className="icon-btn" aria-label={`Remove session ${i + 2}`} onClick={() => set('events', c.events.filter((_, j) => j !== i))}>✕</button></div>
                    <div className="fieldset">
                      <div className="field full"><label htmlFor={`ev-l${i}`}>Title</label><input type="text" id={`ev-l${i}`} placeholder="Majlis Akad Nikah" value={ev.label} maxLength={80} onChange={(e) => setEv(i, 'label', e.target.value)} /></div>
                      <div className="field"><label htmlFor={`ev-d${i}`}>Date</label><input type="date" id={`ev-d${i}`} value={ev.date} onChange={(e) => setEv(i, 'date', e.target.value)} /></div>
                      <div className="field"><label htmlFor={`ev-s${i}`}>Starts</label><input type="time" id={`ev-s${i}`} value={ev.start} onChange={(e) => setEv(i, 'start', e.target.value)} /></div>
                      <div className="field"><label htmlFor={`ev-e${i}`}>Ends</label><input type="time" id={`ev-e${i}`} value={ev.end} onChange={(e) => setEv(i, 'end', e.target.value)} /></div>
                      <div className="field full"><label htmlFor={`ev-v${i}`}>Venue</label><input type="text" id={`ev-v${i}`} placeholder="Masjid Al-Hidayah" value={ev.venue} maxLength={120} onChange={(e) => setEv(i, 'venue', e.target.value)} /></div>
                      <div className="field full"><label htmlFor={`ev-a${i}`}>Address</label><textarea id={`ev-a${i}`} style={{ minHeight: 56 }} value={ev.address} maxLength={300} onChange={(e) => setEv(i, 'address', e.target.value)} /></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="section-title"><h3>Aturcara majlis</h3><button type="button" className="btn btn-ghost btn-sm" disabled={c.schedule.length >= 12} onClick={() => set('schedule', [...c.schedule, { time: '', label: '' }])}>Add item</button></div>
              <div className="rows">
                {c.schedule.length ? c.schedule.map((s, i) => (
                  <div className="row-line" key={i}>
                    <input type="time" aria-label="Time" value={s.time} onChange={(e) => set('schedule', c.schedule.map((x, j) => (j === i ? { ...x, time: e.target.value } : x)))} />
                    <input type="text" aria-label="Item" value={s.label} maxLength={80} onChange={(e) => set('schedule', c.schedule.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
                    <button type="button" className="icon-btn" aria-label="Remove item" onClick={() => set('schedule', c.schedule.filter((_, j) => j !== i))}>✕</button>
                  </div>
                )) : <p className="muted" style={{ fontSize: 13 }}>No items yet.</p>}
              </div>
            </div>}

            {tab === 3 && <div className="panel on">
              <p className="muted">Choose what your card shows, rename the headings, and write in your own words. The phone shows every change.</p>
              <div className="section-title" style={{ marginTop: 18 }}><h3>Language</h3></div>
              <div className="fieldset">
                <div className="field"><label htmlFor="f-lang">Card language</label><select id="f-lang" value={c.lang} onChange={(e) => set('lang', e.target.value as Card['lang'])}><option value="ms">Bahasa Melayu</option><option value="en">English</option></select>
                  <label className="check" style={{ marginTop: 8 }}><input type="checkbox" checked={c.x_lang} onChange={(e) => set('x_lang', e.target.checked)} /> <span>Let guests switch between BM and English</span></label><span className="hint">Your own wording stays as you wrote it.</span></div>
              </div>
              <div className="toggle-row"><Toggle label="Show Bismillah and doa" checked={c.bismillah} onChange={(v) => set('bismillah', v)} /><div className="body"><div className="top"><b>Show Bismillah and doa</b></div><p className="muted" style={{ fontSize: 13 }}>Adds the Bismillah at the top of the card and a short doa section near the end.</p></div></div>
              <div className="section-title"><h3>Sections</h3><span className="muted" style={{ fontSize: 12 }}>Untick to hide · type to rename</span></div>
              <div className="rows">{CARD_SECTIONS.map(([k, f]) => (
                <label key={k} className="sec-row"><input type="checkbox" checked={!hidden.has(k)} onChange={(e) => { const h = new Set(hidden); if (e.target.checked) h.delete(k); else h.add(k); set('hideSecs', [...h]); }} />
                  <input type="text" value={c.secTitles?.[k] || ''} placeholder={plainOf(f(LC) || '')} maxLength={60} aria-label="Heading" onChange={(e) => set('secTitles', { ...(c.secTitles || {}), [k]: e.target.value })} /></label>))}</div>
              <CardButtons c={c} set={set} />
              <div className="section-title"><h3>Your own sections</h3><button type="button" className="btn btn-ghost btn-sm" disabled={(c.customSecs || []).length >= 6} onClick={() => setCs([...(c.customSecs || []), { title: '', text: '' }])}>Add section</button></div>
              <p className="muted" style={{ fontSize: 13, margin: '-6px 0 10px' }}>E.g. parking, dress code note, our story, a thank-you. Shown before the RSVP.</p>
              <div className="rows">{(c.customSecs || []).length ? (c.customSecs || []).map((x, i) => (
                <div key={i} className="csec"><div className="row-line" style={{ gridTemplateColumns: '1fr auto' }}>
                  <input type="text" value={x.title} placeholder="Title, e.g. Parking" maxLength={60} aria-label="Section title" onChange={(e) => setCs(c.customSecs.map((y, j) => (j === i ? { ...y, title: e.target.value } : y)))} />
                  <button type="button" className="icon-btn" aria-label="Remove section" onClick={() => setCs(c.customSecs.filter((_, j) => j !== i))}>✕</button></div>
                  <textarea rows={3} value={x.text} maxLength={600} placeholder="What guests should know" aria-label="Section text" onChange={(e) => setCs(c.customSecs.map((y, j) => (j === i ? { ...y, text: e.target.value } : y)))} /></div>))
                : <p className="muted" style={{ fontSize: 13 }}>None yet.</p>}</div>
              <div className="section-title"><h3>Wording</h3><button type="button" className="btn btn-ghost btn-sm" onClick={() => { dirty.current = true; setC((o) => ({ ...o, txtSalam: '', txtIntro: '', txtDoaT: '', txtDoa: '' })); }}>Reset to default</button></div>
              <p className="muted" style={{ fontSize: 13, margin: '-6px 0 12px' }}>Leave a box empty to use the default for your tradition and language. In the invitation text, <code>{'{hosts}'}</code> is replaced by the host names.</p>
              <div className="fieldset">
                <div className="field full"><label htmlFor="f-ts">Greeting</label><input type="text" id="f-ts" value={c.txtSalam} maxLength={120} placeholder={dflt.salam} onChange={(e) => set('txtSalam', e.target.value)} /></div>
                <div className="field full"><label htmlFor="f-ti">Invitation text</label><textarea id="f-ti" rows={4} value={c.txtIntro} maxLength={600} placeholder={plainOf(dflt.intro('{hosts}', c.side))} onChange={(e) => set('txtIntro', e.target.value)} /></div>
                <div className="field"><label htmlFor="f-tdt">Closing title</label><input type="text" id="f-tdt" value={c.txtDoaT} maxLength={60} placeholder={plainOf(dflt.doaT)} onChange={(e) => set('txtDoaT', e.target.value)} /></div>
                <div className="field full"><label htmlFor="f-td">Closing blessing / doa</label><textarea id="f-td" rows={3} value={c.txtDoa} maxLength={500} placeholder={plainOf(dflt.doa)} onChange={(e) => set('txtDoa', e.target.value)} /></div>
              </div>
              <TranslatePanel c={c} orderId={orderId} update={(fn) => { dirty.current = true; setC(fn); }} flash={flash} previewLang={previewLang} setPreviewLang={setPreviewLang} />
            </div>}

            {tab === 4 && <div className="panel on">
              <p className="muted">Turn on what you need. The package updates to the smallest one that covers your choices.</p>
              <div className="toggle-row"><Toggle label="RSVP" checked={c.x_rsvp} onChange={(v) => set('x_rsvp', v)} /><div className="body"><div className="top"><b>RSVP</b>{tag('Asas')}</div>
                <div className="fieldset" style={dim(c.x_rsvp)}>
                  <div className="field"><label htmlFor="f-pax">Max pax per RSVP</label><input type="number" id="f-pax" min={1} max={20} value={c.maxPax} onChange={(e) => set('maxPax', Math.max(1, Math.min(20, +e.target.value || 1)))} /></div>
                  <div className="field"><label htmlFor="f-dl">RSVP closes on</label><input type="date" id="f-dl" value={c.deadline} onChange={(e) => set('deadline', e.target.value)} /></div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, ...dim(c.x_rsvp) }}>
                  <label className="check"><input type="checkbox" checked={c.x_side} onChange={(e) => set('x_side', e.target.checked)} /> <span>Ask guests which side they are from, groom’s or bride’s (for a combined majlis)</span></label>
                  <label className="check"><input type="checkbox" checked={c.x_counter} onChange={(e) => set('x_counter', e.target.checked)} /> <span>Show the live count of guests attending on the card {tag('Permata')}</span></label>
                  <label className="check"><input type="checkbox" checked={c.x_epass} onChange={(e) => set('x_epass', e.target.checked)} /> <span>Give each attending guest an e-pass with a QR code for check-in {tag('Diraja')}</span></label>
                </div></div></div>
              <div className="toggle-row"><Toggle label="Ucapan" checked={c.x_wishes} onChange={(v) => set('x_wishes', v)} /><div className="body"><div className="top"><b>Ucapan (wishes wall)</b>{tag('Permata')}</div></div></div>
              <div className="toggle-row"><Toggle label="Background music" checked={c.x_music} onChange={(v) => { set('x_music', v); if (!v) { Music.stop(); setPlaying(false); } }} /><div className="body"><div className="top"><b>Background music</b>{tag('Asas')}</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', ...dim(c.x_music) }}>
                  {Object.entries(Music.tracks).map(([k, t]) => <button key={k} type="button" className="chip" aria-pressed={c.music === k} onClick={() => { setC((o) => ({ ...o, music: k, x_music: true })); dirty.current = true; if (Music.playing()) Music.play(k); }}>{t.label}</button>)}
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => { if (Music.playing()) { Music.stop(); setPlaying(false); } else { Music.play(c.music || 'sax'); setPlaying(true); } }}>{playing ? 'Stop' : 'Play'}</button>
                </div>
                <div className="fieldset" style={dim(c.x_music)}>
                  <div className="field"><label htmlFor="f-yt">Or your own song: YouTube link</label><input type="url" id="f-yt" placeholder="https://youtu.be/…" value={c.ytMusic} maxLength={200} onChange={(e) => { const v = e.target.value; setC((o) => ({ ...o, ytMusic: v, x_music: v ? true : o.x_music })); dirty.current = true; }} />
                    <span className="hint">Paste any YouTube link, e.g. a saxophone cover. It plays instead of our track when guests open the card.</span>
                    {c.ytMusic && !/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)[\w-]{11}/.test(c.ytMusic) && <span className="err-msg">That doesn’t look like a YouTube video link.</span>}</div>
                  <div className="field"><label htmlFor="f-yts">Start at (optional)</label><input type="text" id="f-yts" placeholder="0:45" value={c.ytStart} maxLength={8} onChange={(e) => set('ytStart', e.target.value)} /><span className="hint">Skip an intro: minutes:seconds.</span></div>
                </div></div></div>
              <div className="toggle-row"><Toggle label="Photo gallery" checked={c.x_gallery} onChange={(v) => set('x_gallery', v)} /><div className="body"><div className="top"><b>Photo gallery</b>{tag('Permata')}<span className="muted" style={{ fontSize: 12 }}>Up to {MAX_PHOTOS} photos</span></div>
                <div className="uploads" style={dim(c.x_gallery)}>
                  {c.photos.map((p, i) => <div className="ph" key={p}><img src={p} alt={`Photo ${i + 1}`} /><button type="button" aria-label="Remove photo" onClick={() => removeMedia(p, 'photo')}>✕</button></div>)}
                  {c.photos.length < MAX_PHOTOS && <label className="add">{uploading === 'photo' ? 'Uploading…' : <>Add photos<br /><small>pick several at once</small></>}<input type="file" accept="image/*" multiple disabled={!!uploading} onChange={(e) => { const fs = Array.from(e.target.files || []); e.target.value = ''; if (fs.length) uploadPhotos(fs); }} /></label>}
                </div></div></div>
              <div className="toggle-row"><Toggle label="Salam kaut" checked={c.x_gift} onChange={(v) => set('x_gift', v)} /><div className="body"><div className="top"><b>Salam kaut (money gift)</b>{tag('Permata')}</div>
                <div className="fieldset" style={dim(c.x_gift)}>
                  <div className="field full"><label htmlFor="f-giftmsg">Wording above the accounts (optional)</label>
                    <textarea id="f-giftmsg" rows={3} maxLength={300} value={c.giftMsg || ''} placeholder={T[c.lang === 'en' ? 'en' : 'ms'].giftSub} onChange={(e) => set('giftMsg', e.target.value)} />
                    <span className="hint">Leave empty to use the default wording shown here.</span></div>
                  <div className="field full"><span className="lbl">Accounts (up to 3)</span>
                    <div className="rows">
                      {c.gifts.map((g, i) => (
                        <div className="row-line c4" key={i}>
                          <select aria-label="Bank" value={g.bank} onChange={(e) => setGifts(c.gifts.map((x, j) => (j === i ? { ...x, bank: e.target.value } : x)))}>{BANKS.map((b) => <option key={b}>{b}</option>)}</select>
                          <input type="text" aria-label="Account holder" placeholder="Account holder" value={g.accName} maxLength={80} onChange={(e) => setGifts(c.gifts.map((x, j) => (j === i ? { ...x, accName: e.target.value } : x)))} />
                          <input type="text" aria-label="Account number" placeholder="Account number" inputMode="numeric" value={g.accNo} maxLength={40} onChange={(e) => setGifts(c.gifts.map((x, j) => (j === i ? { ...x, accNo: e.target.value } : x)))} />
                          <button type="button" className="icon-btn" aria-label="Remove account" disabled={c.gifts.length <= 1} onClick={() => setGifts(c.gifts.filter((_, j) => j !== i))}>✕</button>
                          <div className="gift-qr-row" style={{ gridColumn: '1 / -1' }}>
                            {g.qr ? <><span className="gq-thumb"><img src={g.qr} alt={`QR for ${g.bank}`} /><button type="button" className="icon-btn" aria-label="Remove QR" onClick={() => removeMedia(g.qr!, 'qr', i)}>✕</button></span><span className="muted" style={{ fontSize: 13 }}>QR for this account</span></>
                              : <><label className="btn btn-ghost btn-sm gq-add">{uploading === `qr${i}` ? 'Uploading…' : 'Upload QR for this account'}<input type="file" accept="image/*" hidden disabled={!!uploading} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) upload(f, 'qr', i); }} /></label><span className="muted" style={{ fontSize: 13 }}>Optional. Guests can zoom in or save it to pay from their bank app.</span></>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <button type="button" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start', marginTop: 8 }} disabled={c.gifts.length >= 3} onClick={() => setGifts([...c.gifts, { bank: 'Touch ’n Go eWallet', accName: '', accNo: '' }])}>Add account</button>
                  </div>
                  <div className="field full"><span className="lbl">One QR for all accounts, e.g. DuitNow (optional)</span><div className="uploads">
                    {c.qr ? <div className="ph"><img src={c.qr} alt="DuitNow QR" /><button type="button" aria-label="Remove QR" onClick={() => removeMedia(c.qr, 'qr')}>✕</button></div>
                      : <label className="add">{uploading === 'qr' ? 'Uploading…' : 'Upload QR'}<input type="file" accept="image/*" disabled={!!uploading} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) upload(f, 'qr'); }} /></label>}
                  </div></div>
                </div></div></div>
              <div className="toggle-row"><Toggle label="Gift wishlist" checked={c.x_wishlist} onChange={(v) => set('x_wishlist', v)} /><div className="body"><div className="top"><b>Gift wishlist</b>{tag('Permata')}<button type="button" className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto' }} disabled={c.wishlist.length >= 12} onClick={() => { setC((o) => ({ ...o, x_wishlist: true, wishlist: [...o.wishlist, { name: '', price: '', link: '' }] })); dirty.current = true; }}>Add item</button></div>
                <p className="muted" style={{ fontSize: 13 }}>Guests reserve an item so nobody brings the same gift. You see who reserved what in the dashboard.</p>
                <div className="field full" style={{ ...dim(c.x_wishlist), margin: '6px 0 10px' }}><label htmlFor="f-wlmsg">Wording above the wishlist (optional)</label>
                  <textarea id="f-wlmsg" rows={2} maxLength={300} value={c.wlMsg || ''} placeholder={T[c.lang === 'en' ? 'en' : 'ms'].wlSub} onChange={(e) => set('wlMsg', e.target.value)} />
                  <span className="hint">Leave empty to use the default wording shown here.</span></div>
                <div className="rows" style={dim(c.x_wishlist)}>
                  {c.wishlist.map((w, i) => (
                    <div className="row-line wl" key={i}>
                      <input type="text" aria-label="Item" placeholder="Item, e.g. Periuk nasi" value={w.name} maxLength={80} onChange={(e) => setWish(c.wishlist.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
                      <input type="text" aria-label="Price" placeholder="RM120" value={w.price} maxLength={20} onChange={(e) => setWish(c.wishlist.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))} />
                      <input type="url" aria-label="Shop link" placeholder="https://shopee.com.my/…" value={w.link} maxLength={300} onChange={(e) => setWish(c.wishlist.map((x, j) => (j === i ? { ...x, link: e.target.value } : x)))} />
                      <button type="button" className="icon-btn" aria-label="Remove item" onClick={() => setWish(c.wishlist.filter((_, j) => j !== i))}>✕</button>
                    </div>
                  ))}
                </div></div></div>
              <div className="toggle-row"><Toggle label="Gifts in a pop up" checked={c.giftSheet} onChange={(v) => set('giftSheet', v)} /><div className="body"><div className="top"><b>Gifts in a pop up</b></div><p className="muted" style={{ fontSize: 13 }}>Salam kaut and the wishlist stay off the page. Guests tap Gift at the bottom of the card to open them.</p></div></div>
              <div className="toggle-row"><Toggle label="Contacts" checked={c.x_contacts} onChange={(v) => set('x_contacts', v)} /><div className="body"><div className="top"><b>Contacts for guests</b>{tag('Permata')}<button type="button" className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto' }} disabled={c.contacts.length >= 3} onClick={() => set('contacts', [...c.contacts, { name: '', role: '', phone: '' }])}>Add contact</button></div>
                <div className="rows" style={dim(c.x_contacts)}>
                  {c.contacts.map((ct, i) => (
                    <div className="row-line c3" key={i}>
                      {(['name', 'role', 'phone'] as const).map((k) => <input key={k} type={k === 'phone' ? 'tel' : 'text'} aria-label={`Contact ${k}`} placeholder={k === 'name' ? 'Name' : k === 'role' ? 'Role, e.g. Bapa pengantin' : '012-345 6789'} value={ct[k]} maxLength={k === 'phone' ? 20 : 60}
                        onChange={(e) => set('contacts', c.contacts.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} />)}
                      <button type="button" className="icon-btn" aria-label="Remove contact" onClick={() => set('contacts', c.contacts.filter((_, j) => j !== i))}>✕</button>
                    </div>
                  ))}
                </div></div></div>
              <div className="toggle-row"><Toggle label="Personal guest links" checked={c.x_guestlinks} onChange={(v) => set('x_guestlinks', v)} /><div className="body"><div className="top"><b>Personal guest links</b>{tag('Permata')}</div><p className="muted" style={{ fontSize: 13 }}>Put each guest&apos;s name on the cover of their own link.</p></div></div>
              <div className="section-title" style={{ marginTop: 18 }}><h3>Sharing on WhatsApp</h3><span className="muted" style={{ fontSize: 12 }}>What guests see when you send the link</span></div>
              <div className="toggle-row"><span className="switch-sp" /><div className="body"><div className="top"><b>WhatsApp link preview</b>{tag('Asas')}</div><p className="muted" style={{ fontSize: 13 }}>The picture shown when you share your link on WhatsApp, Telegram or Facebook. Landscape works best; it is cropped to 1200×630. Without one, your first gallery photo is used.</p>
                <div className="og-prev">
                  {c.ogImage ? <><img src={c.ogImage} alt="Link preview" /><button type="button" className="icon-btn" aria-label="Remove link preview image" onClick={() => removeMedia(c.ogImage, 'og')}>✕</button></>
                    : <label className="add" style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--muted)', cursor: 'pointer', color: 'var(--muted)', fontSize: 12 }}>{uploading === 'og' ? 'Uploading…' : 'Upload preview image'}<input type="file" accept="image/*" hidden disabled={!!uploading} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) upload(f, 'og'); }} /></label>}
                </div></div></div>
              <ShareMessageField c={c} set={(v) => set('shareMsg', v)} guest={sampleGuest(c)} link={`${SITE_URL}/${slug || 'nama-anda'}${c.x_guestlinks ? '/k7m2qx' : ''}`} />
            </div>}

            {tab === 5 && <div className="panel on">
              <div className="summary"><dl>
                {([['Design', `${FAMILIES[themeOf(c.template).fam].name} · ${themeOf(c.template).name}`], ['Couple', `${c.brideShort || '—'} & ${c.groomShort || '—'}`], ['Event', L.ev[c.eventTitle]], ['Date', fmtDate(c.date, c.lang) || '—'],
                  ['Time', `${fmtTime(c.start, c.lang)} – ${fmtTime(c.end, c.lang)}`], ['Venue', c.venue || '—'], ...(c.events.length ? [['More sessions', c.events.map((e) => [e.label, e.date && fmtDate(e.date, c.lang), e.venue].filter(Boolean).join(', ')).join(' · ')]] : []), ['Language', c.lang === 'en' ? 'English' : 'Bahasa Melayu'],
                  ['Extras', ([['x_rsvp', 'RSVP'], ['x_counter', 'Attendance count'], ['x_epass', 'E-pass'], ['x_wishes', 'Ucapan'], ['x_music', 'Music'], ['x_gallery', 'Gallery'], ['x_gift', 'Salam kaut'], ['x_wishlist', 'Wishlist'], ['x_contacts', 'Contacts'], ['x_guestlinks', 'Guest links']] as const).filter(([k]) => c[k]).map(([, l]) => l).join(', ') || 'None']] as [string, string][])
                  .map(([a, b]) => <div key={a} style={{ display: 'contents' }}><dt>{a}</dt><dd>{b}</dd></div>)}
              </dl></div>
              <div className="pkg-bar">
                <div><span className="muted" style={{ fontSize: 13 }}>Your package</span><br /><b>{covered ? PKG[paidPkg!].name : PKG[pk.id].name}</b></div>
                <div style={{ textAlign: 'right' }}>
                  <b>{covered ? 'Paid' : live && paidPkg ? `+RM${Math.max(0, PKG[pk.id].price - PKG[paidPkg].price) + (addonDue ? ADDON_OWN : 0)}` : `RM${PKG[pk.id].price + (addonDue ? ADDON_OWN : 0)}`}</b><br />
                  <span className="muted" style={{ fontSize: 12 }}>{covered ? `Your ${PKG[paidPkg!].name} package covers these changes.` : live ? `Payment needed for ${[...(needPkg(c).id !== paidPkg && pk.why.length ? pk.why : []), ...(addonDue ? ['your own design'] : [])].join(', ')}. Until then it stays hidden from guests.` : `${pk.why.length ? `Needed for ${pk.why.join(', ')}` : 'Covers everything you turned on'}${addonDue ? ` · includes RM${ADDON_OWN} own design` : ''}`}</span>
                </div>
              </div>
            </div>}

            {tab === 5 && !live && <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>Your draft is saved to your account as you type. Previewing is free; the card goes live at its link only after payment. <button type="button" style={{ textDecoration: 'underline', padding: 0, border: 0, background: 'none', color: 'var(--fg)', cursor: 'pointer', font: 'inherit' }} onClick={laterPay}>Save and pay later</button></p>}
            <div className="foot-nav">
              <button type="button" className="btn btn-ghost" style={{ visibility: tab ? 'visible' : 'hidden' }} onClick={() => { setTab(tab - 1); scrollTo({ top: 0 }); }}>Back</button>
              {/* phones have no preview column, so the preview sits between Back and Next instead of floating over Next */}
              <button type="button" className="btn btn-ghost mob-only" onClick={() => setFull(true)}>Preview</button>
              <button type="button" className="btn btn-primary" onClick={() => { if (tab < 5) { setTab(tab + 1); scrollTo({ top: 0 }); } else proceed(); }}>
                {tab < 5 ? 'Next' : covered ? 'Save changes' : live ? 'Upgrade and pay' : 'Continue to payment'}
              </button>
            </div>
          </form>
        </div>
        <aside className="preview-col" aria-label="Live preview">
          <div className="phone"><div className="screen" ref={preview} /><div className="notch" /></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => (preview.current?.querySelector('.inv') as (HTMLElement & { reopen?: () => void }) | null)?.reopen?.()}>Show cover</button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFull(true)}>Full screen</button>
          </div>
        </aside>
      </div>
      {full && <InviteOverlay card={previewLang && previewLang !== c.lang ? ({ ...c, lang: previewLang, __trBase: c.lang } as Card) : c} opts={{ guest: c.x_guestlinks ? sampleGuest(c) : '' }} closeLabel="← Back to editor" onClose={() => setFull(false)} />}
      <div className={`toast ${toast ? 'on' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>
  );
}
