import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRelativeLuminance,
  parseCssColor,
  resolveCursorThemeFromStack,
} from './cursorTheme';
import {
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
