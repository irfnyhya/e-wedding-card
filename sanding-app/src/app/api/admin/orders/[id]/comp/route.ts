import type { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { currentUser } from '@/lib/supabase/server';
import { isAdmin } from '@/lib/admin';
import { fail, json, sameOrigin, type OrderRow } from '@/lib/api';
import { missingField, quote, slugProblem } from '@/lib/card';
import { compPackage, compPayment } from '@/lib/comp';

// Owner only. POST { slug?, pkg? } -> publishes a draft, or upgrades a live card, for free (RM0).
// Package: the one its content needs, or pkg if higher. Content is untouched: finalize_payment changes only
// status, slug, package and dates.
export async function POST(req: NextRequest, ctx: RouteContext<'/api/admin/orders/[id]/comp'>) {
  if (!sameOrigin(req)) return fail('Bad origin.', 403);
  const { user } = await currentUser();
  if (!user || !isAdmin(user.email)) return fail('Not allowed.', 403);

  const admin = supabaseAdmin();
  const { data: order } = await admin.from('orders').select('*').eq('id', (await ctx.params).id).single<OrderRow>();
  if (!order) return fail('Card not found.', 404);
  const miss = missingField(order.content);
  if (miss) return fail(`The card still needs ${miss[2]}.`);

  const body = await req.json().catch(() => ({}));
  const q = quote(order.content, order.package, undefined, order.addon_own);
  const pkg = compPackage(q.pkg, order.status === 'live' ? order.package : null, body.pkg);
  if (!pkg) return fail(order.status === 'live' ? 'This card already has that package.' : 'Unknown package.');
  let slug = order.slug;
  if (!slug) {
    slug = String(body.slug || '').toLowerCase();
    const problem = slugProblem(slug);
    if (problem) return fail(problem);
    const { data: taken } = await admin.from('orders').select('id').eq('slug', slug).neq('id', order.id).maybeSingle();
    const { data: held } = await admin.from('payments').select('order_id').eq('slug', slug).eq('status', 'pending')
      .neq('order_id', order.id).gt('created_at', new Date(Date.now() - 30 * 60e3).toISOString()).maybeSingle();
    if (taken || held) return fail('That link is taken.', 409);
  }

  const { data: pay, error } = await admin.from('payments')
    .insert(compPayment({ orderId: order.id, ownerId: order.owner_id, slug, pkg, addonOwn: q.addonOwn }))
    .select('id').single();
  if (error || !pay) return fail(error?.message || 'Could not record the free card.', 500);
  const { error: e2 } = await admin.rpc('finalize_payment', { p_payment: pay.id, p_ref: `free by ${user.email}`, p_raw: null });
  if (e2) return fail(e2.message, 500);
  return json({ slug });
}
