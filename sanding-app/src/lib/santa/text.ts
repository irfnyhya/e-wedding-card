// Words for the Christmas card pages, Malay and English. Client-safe (no server imports).
export type Lang = 'en' | 'ms';

export const TX = {
  en: {
    invited: 'You are invited to', host: 'Hosted by', date: 'Date', time: 'Time', venue: 'Venue', dress: 'Dress code',
    itinerary: 'Programme', song: 'Our song for the party', openMap: 'Open in Maps', rsvpBy: 'Kindly sign up by',
    addCal: 'Add to calendar',
    santaEyebrow: 'Secret Santa', santaTitle: 'Join the gift exchange',
    santaLead: 'Add your name and a little hint for your Secret Santa. After the draw, everyone gets a private link showing who they are buying for.',
    budget: 'Gift budget', joined: (n: number, of: number | null) => (of ? `${n} of ${of} have joined` : `${n} joined so far`),
    name: 'Your name', namePh: 'As your team knows you', wish: 'Gift hint or wishlist', wishPh: 'e.g. coffee, plants, a good book, anything cosy. Nothing too big!',
    join: 'Join Secret Santa', joining: 'Joining…',
    youreIn: (n: string) => `You’re in, ${n}!`, keepLink: 'This is your private link. Keep it: after the draw it shows who you’re buying for. Don’t share it.',
    openMine: 'Open my Secret Santa page', copy: 'Copy', copied: 'Copied',
    reset: 'Reset card', resetAsk: 'Clear this card on this phone and start again from the envelope? If you already joined, you stay in the Secret Santa: keep your private link.',
    closed: { drawn: 'The draw is done. Sign-ups are closed.', full: 'Everyone’s in. Sign-ups are closed.', deadline: 'Sign-ups have closed.', closed: 'Sign-ups are closed.' },
    already: 'You’ve joined on this phone.',
    err: {
      name: 'Please enter your name (at least 2 letters).', dup: 'Someone with that name has already joined. Add an initial?',
      drawn: 'Sorry, the draw has already happened.', full: 'Sorry, the group is full.', deadline: 'Sorry, sign-ups have closed.',
      rate: 'Too many tries. Please wait a few minutes.', not_found: 'This party link is not valid.', generic: 'Could not save. Please try again.',
    } as Record<string, string>,
    // reveal page
    hi: (n: string) => `Hi ${n},`, youAre: 'you are Secret Santa for', tapReveal: 'Tap to reveal', theirWish: 'Their gift hint',
    noWish: 'No hint given. Something thoughtful within budget will do!', notYet: 'The draw hasn’t happened yet.',
    notYetLead: 'Come back to this same link after the draw to see who you are buying for.',
    myWish: 'Your gift hint (what your Secret Santa sees)', save: 'Save', saved: 'Saved',
    secret: 'Keep it secret! Only you can see this page.', redrawn: 'The organiser redrew the names, so this is your new match.',
    party: 'The party', invalid: 'This link is not valid. Ask the organiser for yours.',
    seeCard: 'See the invitation',
  },
  ms: {
    invited: 'Anda dijemput ke', host: 'Dianjurkan oleh', date: 'Tarikh', time: 'Masa', venue: 'Tempat', dress: 'Kod pakaian',
    itinerary: 'Aturcara', song: 'Lagu untuk majlis', openMap: 'Buka di Maps', rsvpBy: 'Sila daftar sebelum',
    addCal: 'Tambah ke kalendar',
    santaEyebrow: 'Secret Santa', santaTitle: 'Sertai tukar hadiah',
    santaLead: 'Tulis nama anda dan sedikit petunjuk untuk Secret Santa anda. Selepas cabutan, setiap orang dapat pautan peribadi yang menunjukkan siapa penerima hadiah mereka.',
    budget: 'Bajet hadiah', joined: (n: number, of: number | null) => (of ? `${n} daripada ${of} sudah sertai` : `${n} sudah sertai`),
    name: 'Nama anda', namePh: 'Nama yang rakan sepasukan kenal', wish: 'Petunjuk hadiah atau senarai hajat', wishPh: 'cth. kopi, pokok hiasan, buku, apa-apa yang selesa. Jangan terlalu besar!',
    join: 'Sertai Secret Santa', joining: 'Sedang hantar…',
    youreIn: (n: string) => `Anda sudah sertai, ${n}!`, keepLink: 'Ini pautan peribadi anda. Simpan baik-baik: selepas cabutan ia menunjukkan siapa penerima hadiah anda. Jangan kongsi.',
    openMine: 'Buka halaman Secret Santa saya', copy: 'Salin', copied: 'Disalin',
    reset: 'Set semula kad', resetAsk: 'Kosongkan kad ini pada telefon ini dan mula semula dari sampul? Jika anda sudah sertai, anda kekal dalam Secret Santa: simpan pautan peribadi anda.',
    closed: { drawn: 'Cabutan sudah dibuat. Pendaftaran ditutup.', full: 'Semua sudah sertai. Pendaftaran ditutup.', deadline: 'Pendaftaran sudah ditutup.', closed: 'Pendaftaran ditutup.' },
    already: 'Anda sudah sertai dari telefon ini.',
    err: {
      name: 'Sila tulis nama anda (sekurang-kurangnya 2 huruf).', dup: 'Nama itu sudah didaftarkan. Tambah huruf awal?',
      drawn: 'Maaf, cabutan sudah dibuat.', full: 'Maaf, kumpulan sudah penuh.', deadline: 'Maaf, pendaftaran sudah ditutup.',
      rate: 'Terlalu banyak cubaan. Sila tunggu beberapa minit.', not_found: 'Pautan majlis ini tidak sah.', generic: 'Tidak dapat simpan. Sila cuba lagi.',
    } as Record<string, string>,
    hi: (n: string) => `Hai ${n},`, youAre: 'anda Secret Santa untuk', tapReveal: 'Tekan untuk buka', theirWish: 'Petunjuk hadiah mereka',
    noWish: 'Tiada petunjuk. Hadiah yang bermakna dalam bajet pun sudah cukup!', notYet: 'Cabutan belum dibuat.',
    notYetLead: 'Buka semula pautan yang sama selepas cabutan untuk tahu siapa penerima hadiah anda.',
    myWish: 'Petunjuk hadiah anda (yang Secret Santa anda nampak)', save: 'Simpan', saved: 'Disimpan',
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
