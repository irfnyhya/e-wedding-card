import type { NextRequest } from 'next/server';
import { createEvent, SantaError } from '@/lib/santa/core';
import { handle } from '@/lib/santa/http';
import { santaStore } from '@/lib/santa/store';

// Creates a Christmas party card. Returns the public id and the organiser key (shown once, stored hashed).
export async function POST(req: NextRequest) {
  return handle(req, async (b, ip) => {
    const store = santaStore();
    if (!(await store.rateOk('create:' + ip, 5, 3600))) throw new SantaError('rate');
    return createEvent(store, b.details);
  });
}
