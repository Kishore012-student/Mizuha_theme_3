import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEsgImpact, validateEsgInquiryForm } from './esgImpact';

test('calculateEsgImpact computes accurate plastic, CO2, energy, and Indian scrap recovery metrics', () => {
  const wedding = calculateEsgImpact(3000);
  assert.equal(wedding.petBottlesEliminated, 3000);
  assert.equal(wedding.plasticDivertedKg, 54);
  assert.equal(wedding.recycledAluKg, 39);
  assert.equal(wedding.co2SavedKg, 204);
  assert.equal(wedding.energySavedKwh, 519);
  assert.equal(wedding.safaiSaathiValueInr, 5655);
});

test('calculateEsgImpact clamps non-positive values safely to at least 1 can', () => {
  const minImpact = calculateEsgImpact(0);
  assert.equal(minImpact.cansCount, 1);
  assert.equal(minImpact.petBottlesEliminated, 1);
});

test('validateEsgInquiryForm validates required corporate/event ESG fields', () => {
  const invalid = validateEsgInquiryForm({
    organization: '',
    contactName: 'R',
    email: 'not-an-email',
    eventType: 'corporate',
    estimatedCans: 10,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.organization);
  assert.ok(invalid.errors.contactName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.estimatedCans);

  const valid = validateEsgInquiryForm({
    organization: 'Kaveri Tech Park',
    contactName: 'Divya Natarajan',
    email: 'divya@kaveritech.in',
    eventType: 'corporate',
    estimatedCans: 5000,
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
