/**
 * Common Malay wedding-card phrases and how they read on an English card (and back).
 * The free translators get these wrong ("Majlis Akad Nikah" -> "I'll leave this ceremony to"),
 * so a line that is one of these, or a few of them joined by "&" / "dan" / "and", uses this list instead.
 */

type Lang = 'en' | 'ms';

/** [English, ...Malay ways of writing it]. The first Malay entry is used when translating English to Malay. */
const PHRASES: [string, ...string[]][] = [
  ['Solemnisation Ceremony (Akad Nikah)', 'Majlis Akad Nikah', 'Akad Nikah', 'Majlis Pernikahan', 'Majlis Nikah', 'Upacara Akad Nikah'],
  ['Wedding Reception', 'Majlis Resepsi', 'Resepsi', 'Majlis Persandingan', 'Majlis Kenduri Kahwin', 'Kenduri Kahwin'],
  ['Bersanding Ceremony', 'Majlis Bersanding', 'Bersanding', 'Upacara Bersanding', 'Persandingan'],
  ['Wedding Ceremony', 'Majlis Perkahwinan', 'Majlis Walimatul Urus', 'Walimatul Urus', 'Walimatulurus'],
  ["Groom's Side Reception (Bertandang)", 'Majlis Bertandang', 'Bertandang', 'Majlis Menyambut Menantu', 'Majlis Sambut Menantu'],
  ['Engagement Ceremony', 'Majlis Pertunangan', 'Pertunangan', 'Majlis Bertunang'],
  ['Merisik Ceremony', 'Majlis Merisik', 'Merisik'],
  ['Berinai Night', 'Malam Berinai', 'Majlis Berinai', 'Berinai'],
  ['Arrival of guests', 'Ketibaan tetamu', 'Ketibaan tetamu jemputan', 'Ketibaan para tetamu', 'Kehadiran tetamu', 'Tetamu tiba'],
  ['Arrival of the bride and groom', 'Ketibaan pengantin', 'Ketibaan raja sehari', 'Ketibaan kedua mempelai', 'Ketibaan mempelai', 'Perarakan pengantin', 'Pengantin tiba'],
  ['Arrival of the groom', 'Ketibaan pengantin lelaki', 'Ketibaan rombongan pengantin lelaki', 'Ketibaan rombongan lelaki'],
  ['Arrival of the bride', 'Ketibaan pengantin perempuan', 'Ketibaan rombongan pengantin perempuan', 'Ketibaan rombongan perempuan'],
  ['Arrival of VIP guests', 'Ketibaan tetamu kehormat', 'Ketibaan VIP'],
  ['End of event', 'Majlis bersurai', 'Bersurai', 'Majlis tamat', 'Tamat', 'Majlis berakhir', 'Majlis selesai'],
  ['Makan beradab (formal meal of the bride and groom)', 'Makan beradab', 'Upacara makan beradab', 'Makan berdamai', 'Makan bersuap'],
  ['Meal is served', 'Jamuan makan', 'Jamuan', 'Makan beramai-ramai', 'Jamuan makan bermula'],
  ['Lunch', 'Jamuan makan tengah hari', 'Makan tengah hari'],
  ['Dinner', 'Jamuan makan malam', 'Makan malam'],
  ['Hi-tea', 'Minum petang', 'Jamuan minum petang'],
  ['Doa recitation', 'Bacaan doa', 'Bacaan doa selamat', 'Doa selamat', 'Bacaan doa restu', 'Doa'],
  ['Tahlil', 'Bacaan tahlil', 'Tahlil'],
  ['Yasin recitation', 'Bacaan Yasin', 'Bacaan surah Yasin'],
  ['Quran recitation', 'Bacaan Al-Quran', 'Bacaan ayat suci Al-Quran', 'Tilawah Al-Quran'],
  ['Marhaban', 'Marhaban', 'Bacaan marhaban'],
  ['Berzanji', 'Berzanji', 'Bacaan berzanji'],
  ['Merenjis (blessing ceremony)', 'Upacara merenjis', 'Merenjis', 'Renjis', 'Tepung tawar', 'Upacara tepung tawar'],
  ['Batal air sembahyang (first touch after the akad)', 'Upacara membatalkan air sembahyang', 'Membatal air sembahyang', 'Batal air sembahyang', 'Batal wuduk'],
  ['Exchange of gifts (hantaran)', 'Penyerahan hantaran', 'Pertukaran hantaran', 'Pertukaran dulang hantaran', 'Hantaran'],
  ['Cake cutting', 'Potong kek', 'Upacara potong kek', 'Memotong kek'],
  ['Photo session', 'Sesi bergambar', 'Sesi fotografi', 'Sesi foto', 'Bergambar'],
  ['Kompang procession', 'Paluan kompang', 'Perarakan kompang', 'Kompang'],
  ['Silat performance', 'Persembahan silat', 'Silat pengantin', 'Silat'],
  ['Performance', 'Persembahan', 'Persembahan kebudayaan'],
  ['Speech', 'Ucapan', 'Ucapan aluan', 'Ucapan alu-aluan'],
  ['Welcoming speech', 'Ucapan alu-aluan tuan rumah', 'Kata-kata aluan'],
  ['Programme', 'Aturcara majlis', 'Aturcara', 'Tentatif majlis', 'Tentatif', 'Atur cara majlis'],
  ['Dress code', 'Kod pakaian', 'Tema pakaian', 'Pakaian'],
  ['Baju Melayu', 'Baju Melayu'],
  ['Baju Kurung', 'Baju Kurung'],
  ['Traditional Malay attire', 'Pakaian tradisional Melayu', 'Pakaian tradisional', 'Busana Melayu'],
  ['Smart casual', 'Kasual kemas', 'Pakaian kasual kemas'],
  ['Father of the bride', 'Bapa pengantin perempuan', 'Ayah pengantin perempuan'],
  ['Mother of the bride', 'Ibu pengantin perempuan', 'Emak pengantin perempuan'],
  ['Father of the groom', 'Bapa pengantin lelaki', 'Ayah pengantin lelaki'],
  ['Mother of the groom', 'Ibu pengantin lelaki', 'Emak pengantin lelaki'],
  ['Family representative', 'Wakil keluarga', 'Wakil tuan rumah'],
  ['Host', 'Tuan rumah'],
  ['Groom', 'Pengantin lelaki'],
  ['Bride', 'Pengantin perempuan'],
  ['Bride and groom', 'Pengantin', 'Kedua mempelai', 'Mempelai', 'Raja sehari'],
];

/** English ways of writing a phrase that also map back to the Malay one (for English cards). */
const EN_EXTRA: [string, ...string[]][] = [
  ['Majlis Akad Nikah', 'Solemnisation ceremony', 'Solemnization ceremony', 'Solemnisation', 'Solemnization', 'Akad Nikah', 'Nikah ceremony', 'Marriage solemnisation'],
  ['Majlis Resepsi', 'Reception', 'Wedding reception', 'Wedding feast', 'Kenduri'],
  ['Ketibaan tetamu', 'Guest arrival', 'Guests arrive', 'Arrival of guests', 'Guests arrival'],
  ['Ketibaan pengantin', 'Arrival of the couple', 'Bride and groom arrive', 'Couple arrives', 'Newlyweds arrive', 'Grand entrance', 'Arrival of the newlyweds'],
  ['Majlis bersurai', 'Event ends', 'End', 'End of ceremony', 'Close', 'Closing', 'Programme ends', 'Ends'],
  ['Jamuan makan', 'Food is served', 'Buffet', 'Buffet lunch', 'Meal'],
  ['Bacaan doa', 'Prayers', 'Prayer', 'Doa', 'Recitation of doa', 'Blessing prayer', 'Prayer recitation'],
  ['Sesi bergambar', 'Photography session', 'Photos', 'Photo taking', 'Photography'],
  ['Kod pakaian', 'Attire', 'Dress'],
  ['Aturcara majlis', 'Schedule', 'Program', 'Itinerary', 'Event schedule'],
];

/** Names and Malay terms keep their capital after "&"; plain English words don't ("Lunch & photo session"). */
const KEEP_CAP = /^(Doa|Tahlil|Yasin|Quran|Marhaban|Berzanji|Baju|Makan|Merenjis|Batal|Kompang|Silat|Majlis|Ketibaan|Bacaan|Jamuan|Sesi|Potong|Hi-tea|Solemnisation|Bersanding|Berinai|Merisik|VIP)\b/;

const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').replace(/[.:!]+$/, '').trim();

let maps: Record<Lang, Map<string, string>> | null = null;
function lookup(to: Lang): Map<string, string> {
  if (!maps) {
    const toEn = new Map<string, string>(), toMs = new Map<string, string>();
    for (const [en, ...ms] of PHRASES) {
      for (const m of ms) if (!toEn.has(norm(m))) toEn.set(norm(m), en);
      if (!toMs.has(norm(en))) toMs.set(norm(en), ms[0]);
      // The English label without its bracketed note, e.g. "Merenjis".
      const bare = en.replace(/\s*\(.*\)$/, '');
      if (bare !== en && !toMs.has(norm(bare))) toMs.set(norm(bare), ms[0]);
    }
    for (const [ms, ...ens] of EN_EXTRA) for (const e of ens) if (!toMs.has(norm(e))) toMs.set(norm(e), ms);
    maps = { en: toEn, ms: toMs };
  }
  return maps[to];
}

/**
 * The phrase-list translation of a whole line, or null when any part of it is not on the list.
 * "Makan beradab & bacaan doa" -> "Makan beradab (formal meal of the bride and groom) & Doa recitation".
 */
export function phraseFor(line: string, from: Lang, to: Lang): string | null {
  if (from === to) return null;
  const map = lookup(to);
  const whole = map.get(norm(line));
  if (whole) return whole;
  const parts = line.split(/\s+(&|dan|and|\+|\/)\s+/i);
  if (parts.length < 3) return null;
  const out: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    if (i % 2) { const j = parts[i].toLowerCase(); out.push(j === 'dan' ? 'and' : j === 'and' ? 'dan' : parts[i]); continue; }
    const hit = map.get(norm(parts[i]));
    if (!hit) return null;
    out.push(i && !KEEP_CAP.test(hit) ? hit.charAt(0).toLowerCase() + hit.slice(1) : hit);
  }
  return out.join(' ');
}
