import test from 'node:test';
import assert from 'node:assert/strict';
import { computeCanPose, computeTrioRevealProgress } from './scrollChoreography';

test('computeCanPose starts tilted to reveal top pull-tab on left at progress 0', () => {
  const pose = computeCanPose(0, 1440);
  assert.ok(pose.x < -0.5, 'can starts on left side of first benefit card');
  assert.ok(pose.rotX > 0.4, 'can tilts forward to reveal aluminium lid');
});

test('computeCanPose rotates past 180 deg midway to display Tiruchirapalli back label', () => {
  const midPose = computeCanPose(0.54, 1440);
  assert.ok(midPose.rotY > Math.PI, 'can rotates past PI radians to show back nutrition table');
  assert.ok(midPose.x < 0, 'can glides left beside Card 3');
});

test('computeCanPose lands dead center facing front at progress 1', () => {
  const endPose = computeCanPose(1, 1440);
  assert.equal(endPose.x, 0);
  assert.equal(endPose.rotX, 0);
  assert.equal(endPose.rotZ, 0);
  assert.ok(Math.abs(endPose.rotY - Math.PI * 2) < 1e-6);
});

test('computeCanPose scales horizontal travel cleanly on mobile viewports', () => {
  const desktopPose = computeCanPose(0.32, 1440);
  const mobilePose = computeCanPose(0.32, 390);
  assert.ok(Math.abs(mobilePose.x) < Math.abs(desktopPose.x) * 0.4);
});

test('computeTrioRevealProgress stays 0 until 82% scroll and hits 1 at end', () => {
  assert.equal(computeTrioRevealProgress(0.5), 0);
  assert.equal(computeTrioRevealProgress(0.82), 0);
  assert.ok(computeTrioRevealProgress(0.9) > 0.4);
  assert.equal(computeTrioRevealProgress(1), 1);
});
