import type { NextRequest } from 'next/server';
import { updateMyWish, updateMyWish2027, SantaError } from '@/lib/santa/core';
import { handle } from '@/lib/santa/http';
import { santaStore } from '@/lib/santa/store';

// A participant edits their own gift hint and wish for 2027 from their private page (only the fields sent).
export async function POST(req: NextRequest) {
  return handle(req, async (b, ip) => {
    const store = santaStore();
    if (!(await store.rateOk('me:' + ip, 30, 600))) throw new SantaError('rate');
    if ('wish' in b) await updateMyWish(store, b.token, b.wish);
    if ('wish2027' in b) await updateMyWish2027(store, b.token, b.wish2027);
    return { ok: true };
  });
}
