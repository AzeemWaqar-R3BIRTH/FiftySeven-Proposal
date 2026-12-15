import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRelativeLuminance,
  parseCssColor,
  resolveCursorThemeFromStack,
  resolveLogoInkForSurface,
  resolveLogoSurfaceFromStack,
} from './cursorTheme';
import {
  compute2DConduitPath,
  compute2DNodePosition,
  computeNodeWorldPosition,
  filterServiceNodes,
  getUniqueConduitEdges,
} from './orbitalGraph';

test('adaptive cursor luminance calculation switches between obsidian and gold correctly', () => {
  const forestLum = computeRelativeLuminance(9, 59, 50); // #093B32
  const ivoryLum = computeRelativeLuminance(250, 248, 244); // #FAF8F4
  assert.ok(forestLum < 0.1, 'Deep Forest must be dark');
  assert.ok(ivoryLum > 0.9, 'Ivory paper must be light');

  assert.deepEqual(parseCssColor('rgb(9, 59, 50)'), [9, 59, 50, 1]);
  assert.deepEqual(parseCssColor('rgba(250, 248, 244, 0.95)'), [250, 248, 244, 0.95]);

  assert.equal(
    resolveCursorThemeFromStack([{ explicitTheme: 'dark', backgroundColor: 'rgb(250,248,244)' }]),
    'dark',
  );
  assert.equal(
    resolveCursorThemeFromStack([{ backgroundColor: 'rgba(0, 0, 0, 0)' }, { backgroundColor: 'rgb(9, 59, 50)' }]),
    'dark',
  );
  assert.equal(
    resolveCursorThemeFromStack([{ backgroundColor: 'rgb(242, 239, 233)' }]),
    'light',
  );
});

test('adaptive logo surface & ink resolver switches seamlessly between light and dark backgrounds', () => {
  const darkSurface = resolveLogoSurfaceFromStack([
    { backgroundColor: 'rgba(0, 0, 0, 0)' },
    { backgroundColor: 'rgb(9, 59, 50)' },
  ]);
  assert.equal(darkSurface, 'dark');
  assert.equal(resolveLogoInkForSurface(darkSurface), '#FAF8F4');

  const lightSurface = resolveLogoSurfaceFromStack([
    { backgroundColor: 'rgba(250, 248, 244, 0.95)' },
  ]);
  assert.equal(lightSurface, 'light');
  assert.equal(resolveLogoInkForSurface(lightSurface), '#093B32');

  const stoneSurface = resolveLogoSurfaceFromStack([
    { backgroundColor: 'rgb(242, 239, 233)' },
  ]);
  assert.equal(stoneSurface, 'light');
  assert.equal(resolveLogoInkForSurface(stoneSurface), '#093B32');
});

test('Chapter 04 orbital graph presets and conduit edges work deterministically', () => {
  assert.equal(filterServiceNodes('all').length, 8);
  assert.ok(filterServiceNodes('demand').length >= 3);
  assert.ok(filterServiceNodes('trust').length >= 3);
  assert.ok(filterServiceNodes('conversion').length >= 3);

  const edges = getUniqueConduitEdges();
  assert.ok(edges.length >= 8, 'Expected interconnected conduit arcs across 8 stations');

  const node = filterServiceNodes('all')[0];
  const collapsed = computeNodeWorldPosition(node, 0);
  const exploded = computeNodeWorldPosition(node, 1);
  assert.ok(
    Math.hypot(exploded[0], exploded[2]) > Math.hypot(collapsed[0], collapsed[2]),
    'Explode slider should expand orbital radius outward',
  );
  assert.ok(exploded[1] > collapsed[1], 'Explode slider should elevate station layer');
});

test('2D couture blueprint positions stay inside safe mobile bounds with zero overlap', () => {
  for (const spread of [0, 0.25, 1]) {
    const pts = Array.from({ length: 8 }, (_, idx) => compute2DNodePosition(idx, 8, spread));
    for (const p of pts) {
      assert.ok(p.leftPct >= 10 && p.leftPct <= 90, `leftPct out of safe bounds: ${p.leftPct}`);
      assert.ok(p.topPct >= 10 && p.topPct <= 90, `topPct out of safe bounds: ${p.topPct}`);
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        assert.ok(dist >= 140, `Nodes ${i} and ${j} too close for touch targets: ${dist}`);
      }
    }
    const path = compute2DConduitPath(pts[0], pts[3]);
    assert.ok(path.startsWith('M ') && path.includes(' Q '), 'Expected valid SVG quadratic path');
  }
});
