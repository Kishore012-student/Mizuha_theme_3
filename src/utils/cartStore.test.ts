import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementItem,
  calculateCartTotals,
  formatINR,
  FREE_SHIPPING_THRESHOLD_INR,
  STANDARD_SHIPPING_INR,
  updateItemQuantity,
  validateCheckoutForm,
} from './cartStore';

test('cart calculates subtotal, total cans, and free shipping threshold at ₹499', () => {
  const singlePack = addOrIncrementItem([], {
    packId: 'pack-6',
    name: '6-Pack Daily',
    unitPriceInr: 299,
    cansPerPack: 6,
  });

  const totals1 = calculateCartTotals(singlePack);
  assert.equal(totals1.itemCount, 1);
  assert.equal(totals1.totalCans, 6);
  assert.equal(totals1.subtotalInr, 299);
  assert.equal(totals1.qualifiesForFreeShipping, false);
  assert.equal(totals1.shippingInr, STANDARD_SHIPPING_INR);
  assert.equal(totals1.freeShippingRemainingInr, FREE_SHIPPING_THRESHOLD_INR - 299);

  const twoPacks = updateItemQuantity(singlePack, 'pack-6', 1);
  const totals2 = calculateCartTotals(twoPacks);
  assert.equal(totals2.subtotalInr, 598);
  assert.equal(totals2.totalCans, 12);
  assert.equal(totals2.qualifiesForFreeShipping, true);
  assert.equal(totals2.shippingInr, 0);
  assert.equal(totals2.totalInr, 598);
});

test('formatINR uses Indian numbering format', () => {
  assert.equal(formatINR(299), '₹299');
  assert.equal(formatINR(1899), '₹1,899');
});

test('validateCheckoutForm rejects invalid Indian phone and pincode and accepts valid ones', () => {
  const bad = validateCheckoutForm({
    fullName: 'A',
    phone: '12345',
    city: '',
    pincode: '012345',
    paymentMethod: 'upi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.city);
  assert.ok(bad.errors.pincode);

  const good = validateCheckoutForm({
    fullName: 'Karthik Subramanian',
    phone: '+91 98765 43210',
    city: 'Tiruchirapalli',
    pincode: '620015',
    paymentMethod: 'upi',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});
