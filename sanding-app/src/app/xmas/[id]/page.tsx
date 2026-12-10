import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { publicView, songEmbed } from '@/lib/santa/core';
import { santaStore } from '@/lib/santa/store';
import { fmtDate } from '@/lib/santa/text';
import XmasCard from '../_ui/XmasCard';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps<'/xmas/[id]'>): Promise<Metadata> {
  const v = await publicView(santaStore(), (await params).id);
  if (!v) return { title: 'Christmas party' };
  const d = v.details, lang = d.lang;
  const desc = [fmtDate(d.date, lang), d.venue].filter(Boolean).join(' · ') + (lang === 'ms' ? ' · Sertai Secret Santa' : ' · Join the Secret Santa');
  // Teams and WhatsApp show this preview. Kept as a normal (non-referrer-sensitive) public page.
  return { title: { absolute: `🎄 ${d.title}` }, description: desc, openGraph: { title: `🎄 ${d.title}`, description: desc, type: 'website', images: [] } };
}

export default async function XmasCardPage({ params }: PageProps<'/xmas/[id]'>) {
  const v = await publicView(santaStore(), (await params).id);
  if (!v) notFound();
  return <XmasCard v={v} embed={v.details.song ? songEmbed(v.details.song) : null} />;
}
