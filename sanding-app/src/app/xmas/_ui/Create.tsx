'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Snow, Sprig, Star } from './bits';

// Start a party card. The organiser link it opens is the only way back in, so the page says so plainly.
export default function Create() {
  const router = useRouter();
  const [busy, setBusy] = useState(false), [err, setErr] = useState('');
  async function go() {
    setBusy(true); setErr('');
    const r = await fetch('/api/xmas', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }).catch(() => null);
    const b = await r?.json().catch(() => null);
    if (!r?.ok || !b?.key) { setBusy(false); setErr(b?.error === 'rate' ? 'Too many new cards from this connection. Try again later.' : 'Could not create the card. Try again.'); return; }
    router.push(`/xmas/o/${b.key}`);
  }
  return (
    <div className="xm xm-night">
      <Snow />
      <main className="xm-main">
        <div className="xm-reveal">
          <Star className="xm-star-top" />
          <p className="xm-eyebrow xm-eyebrow-gold">Sanding · Christmas</p>
          <h1 className="xm-santa-h">A Christmas party card with Secret Santa built in</h1>
          <p className="xm-reveal-lead">One link for the invitation and the sign-up. The names are drawn for you, and everyone gets a private link to their match.</p>
          <Sprig />
          <button type="button" className="xm-btn xm-btn-gold" onClick={go} disabled={busy}>{busy ? 'Creating…' : 'Create a party card'}</button>
          {err && <p className="xm-err">{err}</p>}
          <p className="xm-small xm-light">You will get an organiser link. Bookmark it: it is the only way back to edit the card and run the draw.</p>
        </div>
      </main>
    </div>
  );
}
