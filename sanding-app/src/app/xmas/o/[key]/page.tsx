import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { organiserView, SantaError } from '@/lib/santa/core';
import { santaStore } from '@/lib/santa/store';
import Organiser from '../../_ui/Organiser';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: { absolute: 'Organiser · Christmas party' } };

export default async function OrganiserPage({ params }: PageProps<'/xmas/o/[key]'>) {
  const { key } = await params;
  const v = await organiserView(santaStore(), key).catch((e) => { if (e instanceof SantaError) return null; throw e; });
  if (!v) notFound();
  return <Organiser initial={v} orgKey={key} />;
}
