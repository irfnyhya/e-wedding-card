import type { Metadata } from 'next';
import Create from './_ui/Create';

export const metadata: Metadata = { title: 'Christmas party card with Secret Santa' };

export default function XmasHome() {
  return <Create />;
}
