import type { NextRequest } from 'next/server';
import { organiserDraw, organiserView, removeMember, resetSanta, saveDetails, undoDraw, SantaError } from '@/lib/santa/core';
import { handle } from '@/lib/santa/http';
import { santaStore } from '@/lib/santa/store';

// Organiser actions. Every call needs the organiser key; the reply is the organiser list (never receivers).
export async function POST(req: NextRequest) {
  return handle(req, async (b, ip) => {
    const store = santaStore();
    if (!(await store.rateOk('org:' + ip, 60, 600))) throw new SantaError('rate');
    const key = b.key;
    if (b.action === 'save') await saveDetails(store, key, { details: b.details, headcount: b.headcount, autoDraw: b.autoDraw });
    else if (b.action === 'draw') await organiserDraw(store, key, b.confirmRedraw === true);
    else if (b.action === 'remove') await removeMember(store, key, b.memberId);
    else if (b.action === 'reset') await resetSanta(store, key);
    else if (b.action === 'undraw') await undoDraw(store, key);
    else if (b.action !== 'view') throw new SantaError('bad_request');
    return organiserView(store, key);
  });
}
