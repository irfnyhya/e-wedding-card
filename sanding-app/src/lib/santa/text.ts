// Words for the Christmas card pages, Malay and English. Client-safe (no server imports).
import type { Details, Game, ItineraryItem } from './core';
export type Lang = 'en' | 'ms';

/** What one kind of guest sees on an askWhere card: their itinerary and only the games meant for them. */
export function forGuest(d: Pick<Details, 'itinerary' | 'itineraryOnline' | 'games' | 'start' | 'end'> & Partial<Pick<Details, 'startOnline' | 'endOnline'>>, online: boolean): { itinerary: ItineraryItem[]; games: Game[]; start: string; end: string } {
  const own = d.itineraryOnline ?? [];
  return {
    start: (online && d.startOnline) || d.start, end: (online && d.endOnline) || d.end,
    itinerary: online && own.length ? own : d.itinerary,
    games: (d.games ?? []).filter((g) => !g.who || g.who === 'all' || g.who === (online ? 'online' : 'my')),
  };
}

export const TX = {
  en: {
    invited: 'You are invited to', host: 'Hosted by', date: 'Date', time: 'Time', venue: 'Venue', dress: 'Dress code',
    itinerary: 'Itinerary', song: 'Our song for the party', openMap: 'Open in Maps', rsvpBy: 'Kindly sign up by',
    addCal: 'Add to calendar',
    meet: 'Join the online meeting', meetNote: 'For anyone joining from afar',
    // cards set to ask for an interest or theme instead of a wishlist
    theme: { wish: 'Gift hint (your interest or theme)', wishPh: 'e.g. travel, coffee, gaming, plants', wishNote: 'Your Secret Santa picks a gift around this.',
      theirWish: 'Their interest or theme', noWish: 'No theme given. Something thoughtful within budget will do!', myWish: 'Your interest or theme (what your Secret Santa sees)' },
    where: 'Are you in Malaysia?', whereLead: 'So we can show you the right invitation.', whereYes: 'Yes, I’m in Malaysia', whereNo: 'No, I’ll join online',
    online: 'Online', meetSoon: 'The meeting link will be shared here soon.', myTime: 'Malaysia time', deTime: 'German time',
    games: 'Games', gameNo: (n: number) => `Game ${n}`,
    game: 'Game details', gameSoon: 'Details coming soon. Check back here closer to the day.', gameTime: 'When', gameRules: 'How to play', gameBring: 'What to bring',
    santaEyebrow: 'Secret Santa', santaTitle: 'Join the gift exchange',
    santaLead: 'Add your name and a little hint for your Secret Santa. After the draw, everyone gets a private link showing who they are buying for.',
    budget: 'Gift budget', joined: (n: number, of: number | null) => (of ? `${n} of ${of} have joined` : `${n} joined so far`),
    name: 'Your name', namePh: 'As your team knows you', wish: 'Gift hint or wishlist', wishPh: 'e.g. coffee, plants, a good book, anything cosy. Nothing too big!',
    wish2027: 'My wish for 2027', wish2027Ph: 'What do you hope for in 2027? e.g. run a 10K, learn to cook, a calmer year…', wish2027Note: 'Only your Secret Santa sees this.',
    join: 'Join Secret Santa', joining: 'Joining…',
    youreIn: (n: string) => `You’re in, ${n}!`, keepLink: 'This is your private link. Keep it: after the draw it shows who you’re buying for. Don’t share it.',
    openMine: 'Open my Secret Santa page', copy: 'Copy', copied: 'Copied',
    closed: { drawn: 'The draw is done. Sign-ups are closed.', full: 'Everyone’s in. Sign-ups are closed.', deadline: 'Sign-ups have closed.', closed: 'Sign-ups are closed.' },
    already: 'You’ve joined on this phone.',
    err: {
      name: 'Please enter your name (at least 2 letters).', wish2027: 'Please write your wish for 2027.', dup: 'Someone with that name has already joined. Add an initial?',
      drawn: 'Sorry, the draw has already happened.', full: 'Sorry, the group is full.', deadline: 'Sorry, sign-ups have closed.',
      rate: 'Too many tries. Please wait a few minutes.', not_found: 'This party link is not valid.', generic: 'Could not save. Please try again.',
    } as Record<string, string>,
    // reveal page
    hi: (n: string) => `Hi ${n},`, youAre: 'you are Secret Santa for', tapReveal: 'Tap to reveal', theirWish: 'Their gift hint', theirWish2027: 'Their wish for 2027', noWish2027: 'Not written yet. Check back closer to the day.',
    noWish: 'No hint given. Something thoughtful within budget will do!', notYet: 'The draw hasn’t happened yet.',
    notYetLead: 'Come back to this same link after the draw to see who you are buying for.',
    myWish: 'Your gift hint (what your Secret Santa sees)', myWish2027: 'Your wish for 2027 (only your Secret Santa sees it)', addWish2027: 'Add your wish for 2027 so your Secret Santa can see it.', save: 'Save', saved: 'Saved',
    secret: 'Keep it secret! Only you can see this page.', redrawn: 'The organiser redrew the names, so this is your new match.',
    party: 'The party', invalid: 'This link is not valid. Ask the organiser for yours.',
    seeCard: 'See the invitation',
  },
  ms: {
    invited: 'Anda dijemput ke', host: 'Dianjurkan oleh', date: 'Tarikh', time: 'Masa', venue: 'Tempat', dress: 'Kod pakaian',
    itinerary: 'Aturcara', song: 'Lagu untuk majlis', openMap: 'Buka di Maps', rsvpBy: 'Sila daftar sebelum',
    addCal: 'Tambah ke kalendar',
    meet: 'Sertai mesyuarat dalam talian', meetNote: 'Untuk yang sertai dari jauh',
    theme: { wish: 'Petunjuk hadiah (minat atau tema anda)', wishPh: 'cth. melancong, kopi, permainan video, pokok', wishNote: 'Secret Santa anda pilih hadiah berkaitan.',
      theirWish: 'Minat atau tema mereka', noWish: 'Tiada tema diberi. Hadiah yang bermakna dalam bajet pun sudah cukup!', myWish: 'Minat atau tema anda (yang Secret Santa anda nampak)' },
    where: 'Anda berada di Malaysia?', whereLead: 'Supaya kami tunjukkan jemputan yang betul.', whereYes: 'Ya, saya di Malaysia', whereNo: 'Tidak, saya sertai dalam talian',
    online: 'Dalam talian', meetSoon: 'Pautan mesyuarat akan dikongsi di sini tidak lama lagi.', myTime: 'waktu Malaysia', deTime: 'waktu Jerman',
    games: 'Permainan', gameNo: (n: number) => `Permainan ${n}`,
    game: 'Butiran permainan', gameSoon: 'Butiran akan dikongsi. Semak semula di sini menjelang hari majlis.', gameTime: 'Masa', gameRules: 'Cara bermain', gameBring: 'Apa perlu dibawa',
    santaEyebrow: 'Secret Santa', santaTitle: 'Sertai tukar hadiah',
    santaLead: 'Tulis nama anda dan sedikit petunjuk untuk Secret Santa anda. Selepas cabutan, setiap orang dapat pautan peribadi yang menunjukkan siapa penerima hadiah mereka.',
    budget: 'Bajet hadiah', joined: (n: number, of: number | null) => (of ? `${n} daripada ${of} sudah sertai` : `${n} sudah sertai`),
    name: 'Nama anda', namePh: 'Nama yang rakan sepasukan kenal', wish: 'Petunjuk hadiah atau senarai hajat', wishPh: 'cth. kopi, pokok hiasan, buku, apa-apa yang selesa. Jangan terlalu besar!',
    wish2027: 'Hajat saya untuk 2027', wish2027Ph: 'Apa yang anda harapkan pada 2027? cth. lari 10K, belajar memasak, tahun yang lebih tenang…', wish2027Note: 'Hanya Secret Santa anda yang nampak.',
    join: 'Sertai Secret Santa', joining: 'Sedang hantar…',
    youreIn: (n: string) => `Anda sudah sertai, ${n}!`, keepLink: 'Ini pautan peribadi anda. Simpan baik-baik: selepas cabutan ia menunjukkan siapa penerima hadiah anda. Jangan kongsi.',
    openMine: 'Buka halaman Secret Santa saya', copy: 'Salin', copied: 'Disalin',
    closed: { drawn: 'Cabutan sudah dibuat. Pendaftaran ditutup.', full: 'Semua sudah sertai. Pendaftaran ditutup.', deadline: 'Pendaftaran sudah ditutup.', closed: 'Pendaftaran ditutup.' },
    already: 'Anda sudah sertai dari telefon ini.',
    err: {
      name: 'Sila tulis nama anda (sekurang-kurangnya 2 huruf).', wish2027: 'Sila tulis hajat anda untuk 2027.', dup: 'Nama itu sudah didaftarkan. Tambah huruf awal?',
      drawn: 'Maaf, cabutan sudah dibuat.', full: 'Maaf, kumpulan sudah penuh.', deadline: 'Maaf, pendaftaran sudah ditutup.',
      rate: 'Terlalu banyak cubaan. Sila tunggu beberapa minit.', not_found: 'Pautan majlis ini tidak sah.', generic: 'Tidak dapat simpan. Sila cuba lagi.',
    } as Record<string, string>,
    hi: (n: string) => `Hai ${n},`, youAre: 'anda Secret Santa untuk', tapReveal: 'Tekan untuk buka', theirWish: 'Petunjuk hadiah mereka', theirWish2027: 'Hajat mereka untuk 2027', noWish2027: 'Belum ditulis. Semak semula menjelang hari majlis.',
    noWish: 'Tiada petunjuk. Hadiah yang bermakna dalam bajet pun sudah cukup!', notYet: 'Cabutan belum dibuat.',
    notYetLead: 'Buka semula pautan yang sama selepas cabutan untuk tahu siapa penerima hadiah anda.',
    myWish: 'Petunjuk hadiah anda (yang Secret Santa anda nampak)', myWish2027: 'Hajat anda untuk 2027 (hanya Secret Santa anda nampak)', addWish2027: 'Tulis hajat anda untuk 2027 supaya Secret Santa anda boleh nampak.', save: 'Simpan', saved: 'Disimpan',
    secret: 'Rahsiakan! Hanya anda yang boleh lihat halaman ini.', redrawn: 'Penganjur telah membuat cabutan semula, jadi ini padanan baharu anda.',
    party: 'Majlis', invalid: 'Pautan ini tidak sah. Minta pautan anda daripada penganjur.',
    seeCard: 'Lihat kad jemputan',
  },
};

export function fmtDate(iso: string, lang: Lang, withDay = true) {
  if (!iso) return '';
  const d = new Date(iso + 'T12:00:00+08:00');
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === 'ms' ? 'ms-MY' : 'en-GB', { ...(withDay ? { weekday: 'long' } : {}), day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' });
}
/** A clock time as typed by an organiser ("14:30", "14.30", "9:05") as HH:MM, or '' when it is not one. */
export function asHHMM(t: string) {
  const m = /^\s*(\d{1,2})[:.](\d{2})\s*$/.exec(t || '');
  return m && +m[1] < 24 && +m[2] < 60 ? `${m[1].padStart(2, '0')}:${m[2]}` : '';
}
/** A Malaysia clock time on the party day as the clock time in Germany (HH:MM). The date decides winter or summer time. */
export function germanTime(hhmm: string, date: string) {
  const t = asHHMM(hhmm); if (!t) return '';
  const at = new Date(`${/^\d{4}-\d{2}-\d{2}$/.test(date) ? date : new Date().toISOString().slice(0, 10)}T${t}:00+08:00`);
  if (isNaN(at.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(at);
}
/** Free text with clock times in it ("13:45 - 14:00") with each one turned into German time; '' when it holds none. */
export function germanText(text: string, date: string, lang: Lang) {
  let hit = false;
  const out = (text || '').replace(/\b\d{1,2}[:.]\d{2}\b/g, (m) => { const g = germanTime(m, date); if (!g) return m; hit = true; return fmtTime(g, lang); });
  return hit ? out : '';
}
export function fmtTime(hhmm: string, lang: Lang) {
  if (!/^\d{2}:\d{2}$/.test(hhmm)) return hhmm;
  const [h, m] = hhmm.split(':').map(Number);
  const h12 = ((h + 11) % 12) + 1, mm = m ? `:${String(m).padStart(2, '0')}` : '';
  if (lang === 'ms') return `${h12}${mm} ${h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam'}`;
  return `${h12}${mm} ${h < 12 ? 'am' : 'pm'}`;
}

/** Google Calendar link for the party (no account data, just the event). */
export function gcalUrl(d: { title: string; date: string; start: string; end: string; venue: string; address: string }) {
  if (!d.date) return '';
  const stamp = (t: string) => d.date.replace(/-/g, '') + 'T' + (t || '19:00').replace(':', '') + '00';
  const q = new URLSearchParams({ action: 'TEMPLATE', text: d.title, dates: `${stamp(d.start)}/${stamp(d.end || d.start)}`, ctz: 'Asia/Kuala_Lumpur', location: [d.venue, d.address].filter(Boolean).join(', ') });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function copyText(text: string) {
  try { return navigator.clipboard.writeText(text).then(() => true, () => fallback()); } catch { return Promise.resolve(fallback()); }
  function fallback() {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch { /* ignore */ } ta.remove(); return true;
  }
}

/** The closing script line of the Christmas Eve design: the organiser's own words, or by default
 *  "Happy New Year <year>" for a party in January and "Merry Christmas" otherwise. */
export function endTitleOf(d: { endTitle?: string; date: string }, lang: Lang) {
  if (d.endTitle) return d.endTitle;
  const m = /^(\d{4})-01-/.exec(d.date || '');
  if (m) return lang === 'ms' ? `Selamat Tahun Baru ${m[1]}` : `Happy New Year ${m[1]}`;
  return lang === 'ms' ? 'Selamat Hari Krismas' : 'Merry Christmas';
}
