// Owner-granted free cards ("comp"): a RM0 payment row that goes through the same finalize_payment
// as a real one, so slug, package and "online until" are set exactly as for a paying couple.
// FREE is not a promo code: it is not in PROMOS, so couples cannot type it at checkout.

export const COMP_PROMO = 'FREE';

export type CompInput = { orderId: string; ownerId: string; slug: string; pkg: string; addonOwn: boolean };

/** The payments row for a free card. provider 'mock' keeps it out of the revenue figures. */
export function compPayment(i: CompInput) {
  return {
    order_id: i.orderId, owner_id: i.ownerId, provider: 'mock' as const, package: i.pkg, addon_own: i.addonOwn,
    slug: i.slug, amount_cents: 0, promo: COMP_PROMO, bill_code: `FREE-${i.orderId.replace(/-/g, '').slice(0, 12).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
  };
}

const ORDER = ['asas', 'premium', 'diraja'];

/** Package for a free grant: the higher of what the content needs and what the owner asked for.
 *  null when the request is unknown, or when a live card would not move up (nothing to grant). */
export function compPackage(needed: string, current: string | null, requested?: string | null): string | null {
  if (requested && !ORDER.includes(requested)) return null;
  const want = [needed, requested || needed].sort((a, b) => ORDER.indexOf(b) - ORDER.indexOf(a))[0];
  if (current && ORDER.indexOf(want) <= ORDER.indexOf(current)) return null;
  return want;
}

export const isComp = (p: { promo: string | null; amountCents: number }) => p.promo === COMP_PROMO && p.amountCents === 0;
