import type { NextRequest } from 'next/server';
import { signup, SantaError } from '@/lib/santa/core';
import { handle } from '@/lib/santa/http';
import { santaStore } from '@/lib/santa/store';

// A guest joins the Secret Santa. Returns only their own private token.
export async function POST(req: NextRequest) {
  return handle(req, async (b, ip) => {
    const store = santaStore();
    if (!(await store.rateOk('join:' + ip, 12, 600))) throw new SantaError('rate');
    const { token } = await signup(store, String(b.id || ''), { name: b.name, wish: b.wish, wish2027: b.wish2027 });
    return { token };
  });
}
