import type { Metadata } from 'next';
import './xmas.css';

// Christmas party cards live apart from the wedding cards: own pages, own tables, own styles.
// Private links (organiser, Secret Santa) are never indexed and never leak through the Referer header: other sites
// get only the origin (https://kadkahwin.website/), never the path. Not 'no-referrer': YouTube refuses embedded
// videos on phones when no referrer is sent ("This video is unavailable"), so the background song could not play.
export const metadata: Metadata = { robots: { index: false, follow: false }, referrer: 'strict-origin-when-cross-origin' };

export default function XmasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
