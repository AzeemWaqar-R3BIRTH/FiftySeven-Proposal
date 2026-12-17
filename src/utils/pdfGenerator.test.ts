import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAPTER_01_HOOK,
  COMPETITORS,
  GROWTH_SERVICES,
  TOTAL_MONTHLY_INVESTMENT,
  formatPkr,
} from '../data/proposalData';
import { buildProposalPdfDocument } from './pdfGenerator';

test('branded PDF generator produces multi-page document with logos, links, exact PKR pricing, dual rivals, and zero hyphens', () => {
  const result = buildProposalPdfDocument();

  assert.ok(result.pageCount >= 6, `Expected >= 6 pages, got ${result.pageCount}`);
  assert.equal(Object.keys(result.tocChapterPages).length, 8);

  const joined = result.renderedLines.join('\n');
  assert.ok(joined.includes(CHAPTER_01_HOOK), 'PDF must include exact Chapter 01 hook');
  assert.ok(
    joined.includes(`${formatPkr(TOTAL_MONTHLY_INVESTMENT)} / month`),
    'PDF must include exact Chapter 08 total monthly PKR price',
  );
  assert.equal(/14,500|2,100,000|2,700,000/.test(joined), false, 'PDF must not include old AED or 6-month cumulative totals');
  assert.equal(
    /landing page|no website|underperforming website|underutilized website|unoptimized website|passive catalog|website.*leak|coming soon/i.test(
      joined,
    ),
    false,
    'PDF must not contain negative website claims or missing landing page mentions',
  );

  for (const rival of COMPETITORS) {
    assert.ok(joined.includes(rival.name), `PDF must include competitor ${rival.name}`);
  }

  for (const svc of GROWTH_SERVICES) {
    assert.ok(joined.includes(svc.title), `PDF must include service ${svc.title}`);
    assert.ok(joined.includes(formatPkr(svc.monthlyPricePkr)), `PDF must include PKR price for ${svc.index}`);
  }

  // Clickable external links check
  assert.ok(result.externalLinks.includes('mailto:contact@rexmedia.ae'));
  assert.ok(result.externalLinks.includes('https://wa.me/923102908090'));
  assert.ok(result.externalLinks.includes('tel:+923102908090'));
  assert.ok(result.externalLinks.includes('https://www.rexmedia.ae'));
  assert.ok(result.externalLinks.includes('https://www.instagram.com/rexmedia.ae/'));
  assert.ok(joined.includes('@rexmedia.ae'), 'PDF must include Rex Media Instagram handle @rexmedia.ae');
  assert.ok(result.externalLinks.includes('https://fifty-seven.ae/'));
  assert.ok(result.externalLinks.includes('https://www.instagram.com/byfiftyseven/reels/'));

  // Zero hyphens, dashes, or unresolved template values in rendered PDF text
  for (const line of result.renderedLines) {
    assert.equal(
      /[-–—]/.test(line),
      false,
      `Found forbidden hyphen or dash in PDF line: "${line}"`,
    );
    assert.equal(
      /\b(undefined|NaN)\b/.test(line),
      false,
      `Found unresolved value in PDF line: "${line}"`,
    );
  }

  // Non-trivial PDF byte output (embedded PNG logos + multi-page layout)
  const buffer = result.doc.output('arraybuffer');
  assert.ok(buffer.byteLength > 15000, 'PDF output bytes should be > 15KB');

  // Strict editorial layout balance: exact 10 pages (Cover + Ch 01-08 with Ch 03 Local & UAE pages), zero overflows
  assert.equal(result.pageCount, 10, `Expected exact 10 balanced pages, got ${result.pageCount}`);
  assert.equal(result.boxOverflows, 0, `Detected ${result.boxOverflows} text-to-box overflows in PDF`);
  for (const m of result.pageMetrics) {
    assert.ok(
      m.maxY >= 180,
      `Page ${m.page} (${m.label}) looks sparse/orphaned (maxY=${m.maxY}mm < 180mm)`,
    );
    assert.ok(
      m.maxY <= 278,
      `Page ${m.page} (${m.label}) collides with footer zone (maxY=${m.maxY}mm > 278mm)`,
    );
  }
});
