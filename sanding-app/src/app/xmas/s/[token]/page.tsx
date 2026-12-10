import type { Metadata } from 'next';
import { reveal } from '@/lib/santa/core';
import { santaStore } from '@/lib/santa/store';
import Reveal from '../../_ui/Reveal';

export const dynamic = 'force-dynamic';
// A neutral title, so a link preview in a group chat never shows anyone's name.
export const metadata: Metadata = { title: { absolute: '🎁 Your Secret Santa' }, openGraph: { title: '🎁 Your Secret Santa', description: 'Private link. Open only your own.', images: [] } };

export default async function SecretPage({ params }: PageProps<'/xmas/s/[token]'>) {
  const { token } = await params;
  return <Reveal r={await reveal(santaStore(), token)} token={token} />;
}
