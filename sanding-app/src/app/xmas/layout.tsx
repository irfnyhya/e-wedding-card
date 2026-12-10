import type { Metadata } from 'next';
import './xmas.css';

// Christmas party cards live apart from the wedding cards: own pages, own tables, own styles.
// Private links (organiser, Secret Santa) are never indexed and never leak through the Referer header.
export const metadata: Metadata = { robots: { index: false, follow: false }, referrer: 'no-referrer' };

export default function XmasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
