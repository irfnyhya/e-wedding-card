import { NextResponse, type NextRequest } from 'next/server';

// Can this YouTube video play inside the card on phones? oEmbed says whether embedding is allowed at all;
// VEVO music videos are embeddable on computers but YouTube refuses them in embedded players on phones
// ("This video is unavailable"), so those are flagged too.
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id') || '';
  if (!/^[\w-]{11}$/.test(id)) return NextResponse.json({ status: 'bad' }, { status: 400 });
  try {
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`, { signal: AbortSignal.timeout(4000), next: { revalidate: 3600 } });
    if (!r.ok) return NextResponse.json({ status: 'blocked' });
    const j = (await r.json()) as { author_name?: string; title?: string };
    const vevo = /vevo$/i.test(j.author_name || '');
    return NextResponse.json({ status: vevo ? 'phone' : 'ok', title: j.title || '' });
  } catch {
    return NextResponse.json({ status: 'unknown' });
  }
}
