// The WhatsApp invite text couples send with each guest link. No '@/' imports so it runs under `node --test`.
// A card with no saved message (every card before 2026-12-08) gets exactly the old fixed text, so nothing changes for it.
import { coverNames, fmtDate, fmtTime, greetingFor, groomFirst, T } from './invite/engine.js';
import type { Card } from './card';

/** The longest message a couple can save; WhatsApp links stay well under browser URL limits. */
export const SHARE_MSG_MAX = 2000;

/** What the server stores: capped, LF line breaks, trimmed. '' means "no message of their own". */
export const cleanShareMsg = (v: unknown) => (typeof v === 'string' ? v : '').slice(0, SHARE_MSG_MAX).replace(/\r\n?/g, '\n').trim();

type ShareCard = Partial<Card> & Pick<Card, 'lang' | 'eventTitle' | 'brideFull' | 'brideShort' | 'groomFull' | 'groomShort' | 'hosts'
  | 'date' | 'start' | 'end' | 'venue' | 'address' | 'deadline'>;

/** Placeholders the couple can type, with what each one becomes. Shown as chips in the editor. */
export const PLACEHOLDERS: { key: string; label: string }[] = [
  { key: 'tetamu', label: 'Guest name' },
  { key: 'pautan', label: 'Card link' },
  { key: 'pengantin', label: 'Names on cover' },
  { key: 'pengantin_penuh', label: 'Full names' },
  { key: 'tuan_rumah', label: 'Hosts' },
  { key: 'majlis', label: 'Event title' },
  { key: 'tarikh', label: 'Date' },
  { key: 'masa', label: 'Time' },
  { key: 'tempat', label: 'Venue' },
  { key: 'alamat', label: 'Address' },
  { key: 'rsvp_tarikh', label: 'RSVP by' },
];

/** Starting points offered in the editor. 'ringkas' is the old fixed text written with placeholders. */
export const SHARE_TEMPLATES: Record<'ms' | 'en', { id: string; name: string; text: string }[]> = {
  ms: [
    { id: 'ringkas', name: 'Ringkas', text: 'Kepada {tetamu}, dengan segala hormatnya kami menjemput anda ke majlis kami. Kad jemputan: {pautan}' },
    {
      id: 'formal', name: 'Formal', text: [
        '*JEMPUTAN WALIMATULURUS*', '', 'Assalamualaikum & Salam Sejahtera', '',
        'Dengan penuh kesyukuran, kami', '', '*{tuan_rumah}*', '',
        "menjemput {tetamu} ke majlis perkahwinan anakanda kami:", '', '*{pengantin_penuh}*', '',
        'yang akan berlangsung pada', '', '🗓️ *{tarikh}*', '⏰ *{masa}*', '📍 *{tempat}*', '{alamat}', '',
        'Sila RSVP kehadiran anda sebelum *{rsvp_tarikh}*', '', 'Tekan link di bawah untuk buka ekad', '{pautan}', '',
        'Kehadiran dan doa restu tuan/puan amat kami hargai bagi menyerikan lagi majlis ini. Terima kasih.',
      ].join('\n'),
    },
  ],
  en: [
    { id: 'ringkas', name: 'Short', text: 'Dear {tetamu}, we warmly invite you to our wedding. Your invitation: {pautan}' },
    {
      id: 'formal', name: 'Formal', text: [
        '*WEDDING INVITATION*', '', 'Dear {tetamu},', '', 'Together with our families,', '', '*{tuan_rumah}*', '',
        'request the pleasure of your company at the wedding of', '', '*{pengantin_penuh}*', '',
        '🗓️ *{tarikh}*', '⏰ *{masa}*', '📍 *{tempat}*', '{alamat}', '', 'Kindly RSVP by *{rsvp_tarikh}*', '',
        'Open your invitation here:', '{pautan}', '', 'Your presence and blessings would mean the world to us. Thank you.',
      ].join('\n'),
    },
  ],
};

/** What each placeholder becomes for this card and guest. `guest` is empty when the link is for everyone. */
export function shareValues(card: ShareCard, url: string, guest = ''): Record<string, string> {
  const lang = card.lang === 'en' ? 'en' : 'ms';
  const L = T[lang] || T.ms;
  const full = groomFirst(card) ? [card.groomFull || card.groomShort, card.brideFull || card.brideShort] : [card.brideFull || card.brideShort, card.groomFull || card.groomShort];
  const start = fmtTime(card.start, lang), end = fmtTime(card.end, lang);
  return {
    tetamu: guest.trim() || (lang === 'en' ? 'our guest' : NO_GUEST_MS),
    pautan: url,
    pengantin: coverNames(card).filter(Boolean).join(' & '),
    pengantin_penuh: full.filter(Boolean).join('\n&\n'),
    tuan_rumah: (card.hosts || '').trim(),
    majlis: L.ev?.[card.eventTitle] || L.ev?.walimah || '',
    tarikh: fmtDate(card.date, lang),
    masa: start && end ? `${start} – ${end}` : start,
    tempat: (card.venue || '').trim(),
    alamat: (card.address || '').trim(),
    rsvp_tarikh: fmtDate(card.deadline, lang),
  };
}

/** {tetamu} on a link that is not for one named guest: every title, as printed invitations write it. */
export const NO_GUEST_MS = "Dato'/Datin/Tuan/Puan/Encik/Cik";

const PH = /\{([a-z_]+)\}/g;
/** A placeholder, with the WhatsApp mark around it if it has one: *{x}*, _{x}_, ~{x}~ or plain {x}. */
const MARKED = /([*_~]?)\{([a-z_]+)\}\1/g;

/** Fills the placeholders in one pass, so a guest name that itself contains "{pautan}" is never expanded.
 *  A line whose placeholders all come out empty (no RSVP date, no address) is dropped instead of left half-written.
 *  Unknown placeholders stay as typed. If the couple left out {pautan}, the link is added at the end:
 *  a guest must always get the card. */
export function fillShareMessage(template: string, values: Record<string, string>): string {
  const has = (k: string) => Object.prototype.hasOwnProperty.call(values, k);
  const lines = template.replace(/\r\n?/g, '\n').split('\n').flatMap((line) => {
    const keys = [...line.matchAll(PH)].map((m) => m[1]).filter(has);
    if (keys.length && keys.every((k) => !values[k])) return [];
    // WhatsApp's *bold* / _italic_ / ~strike~ stop at a line break, so a marked multi-line value is marked line by line
    return [line.replace(MARKED, (m, mk: string, k: string) => {
      if (!has(k)) return m;
      const v = values[k];
      return mk && v.includes('\n') ? v.split('\n').map((l) => (l.trim() ? `${mk}${l.trim()}${mk}` : '')).join('\n') : `${mk}${v}${mk}`;
    })];
  });
  let out = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!/\{pautan\}/.test(template) && values.pautan) out = `${out}\n\n${values.pautan}`.trim();
  return out;
}

/** The old fixed texts, kept word for word for cards without their own message. */
export function legacyShareText(card: ShareCard, url: string, guest?: string): string {
  if (guest != null) return `Kepada ${guest}, dengan segala hormatnya kami menjemput anda ke majlis kami. Kad jemputan: ${url}`;
  const L = T[card.lang] || T.ms;
  return `${greetingFor(card)}. Dengan segala hormatnya kami menjemput anda ke ${L.ev[card.eventTitle]} ${coverNames(card).join(' & ')} pada ${fmtDate(card.date, 'ms')}. Kad jemputan: ${url}`;
}

/** The invite text for one guest link (`guest` given) or the card's general link (`guest` left out). */
export function shareText(card: ShareCard, url: string, guest?: string): string {
  const own = (card.shareMsg || '').trim();
  if (!own) return legacyShareText(card, url, guest);
  return fillShareMessage(own, shareValues(card, url, guest || ''));
}

/** A wa.me link that opens WhatsApp with the text ready to send. encodeURIComponent keeps emoji (with their
 *  variation selectors), line breaks and *bold* intact; WhatsApp decodes them back. */
export const waShareUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
