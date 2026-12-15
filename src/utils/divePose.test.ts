import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DIVE_DURATION_SEC,
  computeResponsiveCameraFraming,
  evaluateDivePose,
  shouldBypassIntro,
} from './divePose';

test('evaluateDivePose enforces exact 0 and 1 boundary clamping', () => {
  const start = evaluateDivePose(0);
  assert.equal(start.progress, 0);
  assert.equal(start.claspAngleRad, 0);
  assert.equal(start.lidAngleRad, 0);
  assert.equal(start.veilOpacity, 0);
  assert.equal(start.done, false);

  const negative = evaluateDivePose(-5);
  assert.equal(negative.progress, 0);
  assert.equal(negative.done, false);

  const end = evaluateDivePose(DIVE_DURATION_SEC);
  assert.equal(end.progress, 1);
  assert.equal(end.veilOpacity, 1);
  assert.equal(end.done, true);

  const pastEnd = evaluateDivePose(DIVE_DURATION_SEC + 10);
  assert.equal(pastEnd.progress, 1);
  assert.equal(pastEnd.veilOpacity, 1);
  assert.equal(pastEnd.done, true);
});

test('clasp unlatches first and doors swing past 90 degrees before plunge starts', () => {
  const claspPhase = evaluateDivePose(0.25);
  assert.ok(claspPhase.claspAngleRad > 0.2, 'clasp should open in phase 1');

  const prePlunge = evaluateDivePose(1.25);
  assert.ok(
    prePlunge.lidAngleRad > Math.PI / 2,
    `lidAngleRad (${prePlunge.lidAngleRad}) must exceed 90 degrees (${Math.PI / 2}) before camera plunges`,
  );
  assert.ok(prePlunge.interiorGlow > 0.7, 'interior glow should illuminate chamber');

  const midPlunge = evaluateDivePose(1.9);
  assert.ok(midPlunge.fovBoostDeg > 5, 'camera FOV should widen during plunge');
  assert.ok(midPlunge.cameraPos[2] < 3.0, 'camera should move toward portal interior');
});

test('shouldBypassIntro honors ?autostart=1 and prefers-reduced-motion', () => {
  assert.equal(shouldBypassIntro('?autostart=1', false), true);
  assert.equal(shouldBypassIntro('foo=bar&autostart=1', false), true);
  assert.equal(shouldBypassIntro('', true), true);
  assert.equal(shouldBypassIntro('', false), false);
  assert.equal(shouldBypassIntro('?autostart=0', false), false);
});

test('computeResponsiveCameraFraming guarantees horizontal fit on narrow mobile screens', () => {
  const radius = 1.65;
  const mobile = computeResponsiveCameraFraming(390 / 844, radius, 1.0);
  const desktop = computeResponsiveCameraFraming(1440 / 900, radius, 1.0);

  assert.ok(
    mobile.camPos[2] > desktop.camPos[2],
    'portrait phone camera must pull back further than desktop to avoid side clipping',
  );

  // Check horizontal half-width visible at z = mobile.camPos[2] strictly exceeds object radius
  const tanV = Math.tan(((mobile.fov * Math.PI) / 180) * 0.5);
  const visibleHalfWidth = mobile.camPos[2] * tanV * (390 / 844);
  assert.ok(
    visibleHalfWidth > radius * 1.15,
    `visibleHalfWidth (${visibleHalfWidth}) must comfortably exceed subject radius (${radius})`,
  );
});
