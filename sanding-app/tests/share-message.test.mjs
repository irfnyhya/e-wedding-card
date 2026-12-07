// The couple's own WhatsApp invite wording (2026-12-08): placeholder fill, URL encoding, and the old text for cards without one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanShareMsg, fillShareMessage, legacyShareText, shareText, shareValues, waShareUrl, SHARE_TEMPLATES } from '../src/lib/shareMessage.ts';

const card = {
  lang: 'ms', tradition: 'malay', eventTitle: 'walimah', side: 'bride', nameOrder: 'bride',
  brideFull: 'Nur Aisyah binti Ahmad', brideShort: 'Aisyah', groomFull: 'Muhammad Aiman bin Ali', groomShort: 'Aiman',
  hosts: 'Ahmad bin Hassan & Siti binti Omar', date: '2027-01-23', start: '19:00', end: '22:00',
  venue: 'Dewan Seri Melati', address: '12, Jalan Mawar, 40000 Shah Alam', deadline: '2027-01-10',
};
const url = 'https://kadkahwin.website/aisyah-aiman/abc123';

// ---- fallback: cards without their own message send exactly the old text
test('no custom message: guest link text is the old fixed text, word for word', () => {
  assert.equal(shareText(card, url, 'Pak Long & keluarga'),
    `Kepada Pak Long & keluarga, dengan segala hormatnya kami menjemput anda ke majlis kami. Kad jemputan: ${url}`);
});
test('no custom message: an empty or blank shareMsg is the same as none', () => {
  for (const shareMsg of [undefined, '', '   \n  ']) assert.equal(shareText({ ...card, shareMsg }, url, 'Cik Ani'), legacyShareText(card, url, 'Cik Ani'));
});
test('no custom message: the general link keeps the old greeting text', () => {
  const t = shareText(card, 'https://kadkahwin.website/aisyah-aiman');
  assert.match(t, /^Assalamualaikum\. Dengan segala hormatnya kami menjemput anda ke /);
  assert.ok(t.includes('Aisyah & Aiman pada '));
  assert.ok(t.endsWith('Kad jemputan: https://kadkahwin.website/aisyah-aiman'));
});
test('saving: a blank message is dropped (card.ts then adds no shareMsg key), so old saved data is unchanged', () => {
  for (const v of [undefined, null, 42, '', '   \r\n ']) assert.equal(cleanShareMsg(v), '');
});
test('saving: a message is kept, trimmed, CRLF made LF and capped at 2000', () => {
  assert.equal(cleanShareMsg('  Hai {tetamu}\r\n{pautan}  '), 'Hai {tetamu}\n{pautan}');
  assert.equal(cleanShareMsg('x'.repeat(5000)).length, 2000);
  assert.equal(cleanShareMsg('🗓️ *Sabtu*'), '🗓️ *Sabtu*');
});

// ---- placeholder fill
test('fills every placeholder for the guest', () => {
  const t = shareText({ ...card, shareMsg: 'Kepada {tetamu}\n{pengantin}\n{tarikh}\n{masa}\n{tempat}\n{alamat}\n{rsvp_tarikh}\n{tuan_rumah}\n{majlis}\n{pautan}' }, url, 'Encik Ahmad & keluarga');
  const lines = t.split('\n');
  assert.equal(lines[0], 'Kepada Encik Ahmad & keluarga');
  assert.equal(lines[1], 'Aisyah & Aiman');
  assert.equal(lines[2], 'Sabtu, 23 Januari 2027');
  assert.match(lines[3], /^7\.00 .+ – 10\.00 .+$/);
  assert.equal(lines[4], 'Dewan Seri Melati');
  assert.equal(lines[5], '12, Jalan Mawar, 40000 Shah Alam');
  assert.equal(lines[6], 'Ahad, 10 Januari 2027');
  assert.equal(lines[7], 'Ahmad bin Hassan & Siti binti Omar');
  assert.ok(lines[8].length > 0);
  assert.equal(lines[9], url);
});
test('full names follow the card order, each on its own line', () => {
  assert.equal(shareValues(card, url).pengantin_penuh, 'Nur Aisyah binti Ahmad\n&\nMuhammad Aiman bin Ali');
  assert.equal(shareValues({ ...card, side: 'groom' }, url).pengantin_penuh, 'Muhammad Aiman bin Ali\n&\nNur Aisyah binti Ahmad');
});
test('the general link (no guest) addresses every title', () => {
  assert.equal(shareText({ ...card, shareMsg: 'menjemput {tetamu} ke majlis, {pautan}' }, url), `menjemput Dato'/Datin/Tuan/Puan/Encik/Cik ke majlis, ${url}`);
  assert.equal(shareText({ ...card, lang: 'en', shareMsg: 'Dear {tetamu}, {pautan}' }, url), `Dear our guest, ${url}`);
});
test('a guest name containing a placeholder is not expanded again', () => {
  assert.equal(fillShareMessage('Kepada {tetamu}: {pautan}', { tetamu: '{pautan}', pautan: 'L' }), 'Kepada {pautan}: L');
});
test('*bold* around a multi-line value is applied line by line, so WhatsApp still shows it bold', () => {
  assert.equal(fillShareMessage('*{pengantin_penuh}*', { pengantin_penuh: 'A binti B\n&\nC bin D' }), '*A binti B*\n*&*\n*C bin D*');
  assert.equal(fillShareMessage('*{tuan_rumah}*', { tuan_rumah: 'Ahmad\n\nBERSAMA\n\nAli' }), '*Ahmad*\n\n*BERSAMA*\n\n*Ali*');
  assert.equal(fillShareMessage('*{tarikh}* dan *{tetamu}', { tarikh: 'Sabtu', tetamu: 'X' }), '*Sabtu* dan *X');
});
test('unknown placeholders stay as typed', () => {
  assert.equal(fillShareMessage('{halo} {pautan}', { pautan: 'L' }), '{halo} L');
});
test('a line whose placeholders are all empty is dropped, not left half-written', () => {
  const t = shareText({ ...card, deadline: '', address: '', shareMsg: 'Hai\n📍 {tempat}\n{alamat}\n\nSila RSVP sebelum *{rsvp_tarikh}*\n\n{pautan}' }, url, 'A');
  assert.equal(t, `Hai\n📍 Dewan Seri Melati\n\n${url}`);
});
test('the link is added at the end when the couple leaves {pautan} out', () => {
  assert.equal(shareText({ ...card, shareMsg: 'Jemputan ke majlis kami' }, url, 'A'), `Jemputan ke majlis kami\n\n${url}`);
});
test('the formal template fills cleanly for a full card', () => {
  const t = shareText({ ...card, shareMsg: SHARE_TEMPLATES.ms.find((x) => x.id === 'formal').text }, url, 'Dato Rahim & keluarga');
  assert.ok(!/\{[a-z_]+\}/.test(t), t);
  assert.ok(t.startsWith('*JEMPUTAN WALIMATULURUS*'));
  assert.ok(t.includes('menjemput Dato Rahim & keluarga ke majlis perkahwinan anakanda kami:'));
  assert.equal(t.split('Dato Rahim').length, 2, 'the guest name appears once');
  assert.ok(t.includes('🗓️ *Sabtu, 23 Januari 2027*'));
  assert.ok(t.includes('Sila RSVP kehadiran anda sebelum *Ahad, 10 Januari 2027*'));
  assert.ok(t.includes(`Tekan link di bawah untuk buka ekad\n${url}`));
});
test('the short template written with placeholders equals the old fixed text', () => {
  assert.equal(shareText({ ...card, shareMsg: SHARE_TEMPLATES.ms[0].text }, url, 'Cik Ani'), legacyShareText(card, url, 'Cik Ani'));
});

// ---- encoding
test('WhatsApp link keeps emoji, *bold*, line breaks and & through encoding', () => {
  const text = '*JEMPUTAN*\n🗓️ *Sabtu*\n⏰ 7.00 malam\n📍 Dewan & Taman\nhttps://kadkahwin.website/a-b/xyz?x=1#y';
  const link = waShareUrl(text);
  assert.ok(link.startsWith('https://wa.me/?text='));
  const q = link.slice('https://wa.me/?text='.length);
  assert.ok(!/[\s&#?\n]/.test(q), 'no raw space, &, #, ? or newline in the query');
  assert.ok(q.includes('%0A'), 'newlines are encoded');
  assert.ok(q.includes('*JEMPUTAN*'), 'asterisks stay readable for WhatsApp bold');
  assert.ok(q.includes('%F0%9F%97%93%EF%B8%8F'), '🗓️ with its variation selector');
  assert.equal(decodeURIComponent(q), text);
  assert.equal(new URL(link).searchParams.get('text'), text);
});
test('a full formal message survives the round trip unchanged', () => {
  const t = shareText({ ...card, shareMsg: SHARE_TEMPLATES.ms[1].text }, url, 'Encik Ahmad & keluarga');
  assert.equal(new URL(waShareUrl(t)).searchParams.get('text'), t);
});
