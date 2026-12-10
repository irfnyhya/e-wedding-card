import type { NextRequest } from 'next/server';
import { updateMyWish, SantaError } from '@/lib/santa/core';
import { handle } from '@/lib/santa/http';
import { santaStore } from '@/lib/santa/store';

// A participant edits their own gift hint from their private page.
export async function POST(req: NextRequest) {
  return handle(req, async (b, ip) => {
    const store = santaStore();
    if (!(await store.rateOk('me:' + ip, 30, 600))) throw new SantaError('rate');
    await updateMyWish(store, b.token, b.wish);
    return { ok: true };
  });
}
