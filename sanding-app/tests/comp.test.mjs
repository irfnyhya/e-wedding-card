// Owner-granted free card (2026-12-08): a RM0 payment that is not a promo code couples can type.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COMP_PROMO, compPayment, isComp } from '../src/lib/comp.ts';

const input = { orderId: '1b2c3d4e-0000-4000-8000-123456789abc', ownerId: 'u1', slug: 'aesya-test', pkg: 'premium', addonOwn: true };

test('compPayment is RM0, keeps the package and add-on, and stays out of revenue', () => {
  const p = compPayment(input);
  assert.equal(p.amount_cents, 0);
  assert.equal(p.promo, COMP_PROMO);
  assert.equal(p.package, 'premium');
  assert.equal(p.addon_own, true);
  assert.equal(p.slug, 'aesya-test');
  assert.equal(p.order_id, input.orderId);
  assert.equal(p.provider, 'mock'); // allowed by the payments.provider check; admin revenue counts toyyibpay only
  assert.match(p.bill_code, /^FREE-[0-9A-F]{12}-[0-9A-Z]+$/);
});

test('isComp only marks RM0 FREE rows', () => {
  assert.equal(isComp({ promo: 'FREE', amountCents: 0 }), true);
  assert.equal(isComp({ promo: 'FREE', amountCents: 1900 }), false);
  assert.equal(isComp({ promo: 'SANDING10', amountCents: 0 }), false);
  assert.equal(isComp({ promo: null, amountCents: 0 }), false);
});

test('FREE is not a checkout promo code', async () => {
  const src = await import('node:fs').then((fs) => fs.readFileSync(new URL('../src/lib/card.ts', import.meta.url), 'utf8'));
  const promos = src.match(/export const PROMOS[^;]*;/)[0];
  assert.doesNotMatch(promos, /FREE/);
});

test('compPackage: drafts get what the content needs, or the higher package asked for', async () => {
  const { compPackage } = await import('../src/lib/comp.ts');
  assert.equal(compPackage('asas', null), 'asas');
  assert.equal(compPackage('premium', null, 'diraja'), 'diraja');
  assert.equal(compPackage('diraja', null, 'asas'), 'diraja'); // never below what the content needs
  assert.equal(compPackage('asas', null, 'gold'), null);
});

test('compPackage: a live card only ever moves up', async () => {
  const { compPackage } = await import('../src/lib/comp.ts');
  assert.equal(compPackage('asas', 'asas', 'diraja'), 'diraja');
  assert.equal(compPackage('asas', 'premium', 'diraja'), 'diraja');
  assert.equal(compPackage('asas', 'diraja', 'diraja'), null);
  assert.equal(compPackage('asas', 'premium'), null); // no package asked, nothing to grant
});
