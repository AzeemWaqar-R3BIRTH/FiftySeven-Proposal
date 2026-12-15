import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTER_01_HOOK, GROWTH_SERVICES, TOTAL_MONTHLY_INVESTMENT, formatAed } from '../data/proposalData';
import { buildProposalPdfDocument } from './pdfGenerator';

test('branded PDF generator produces multi-page document with logos, links, exact pricing, and zero hyphens', () => {
  const result = buildProposalPdfDocument();

  assert.ok(result.pageCount >= 6, `Expected >= 6 pages, got ${result.pageCount}`);
  assert.equal(Object.keys(result.tocChapterPages).length, 8);

  const joined = result.renderedLines.join('\n');
  assert.ok(joined.includes(CHAPTER_01_HOOK), 'PDF must include exact Chapter 01 hook');
  assert.ok(
    joined.includes(`${formatAed(TOTAL_MONTHLY_INVESTMENT)} / month`),
    'PDF must include exact Chapter 08 total monthly price',
  );

  for (const svc of GROWTH_SERVICES) {
    assert.ok(joined.includes(svc.title), `PDF must include service ${svc.title}`);
    assert.ok(joined.includes(formatAed(svc.monthlyPriceAed)), `PDF must include price for ${svc.index}`);
  }

  // Clickable external links check
  assert.ok(result.externalLinks.includes('mailto:contact@rexmedia.ae'));
  assert.ok(result.externalLinks.includes('https://wa.me/923102908090'));
  assert.ok(result.externalLinks.includes('tel:+923102908090'));
  assert.ok(result.externalLinks.includes('https://www.rexmedia.ae'));
  assert.ok(result.externalLinks.includes('https://fifty-seven.ae/'));
  assert.ok(result.externalLinks.includes('https://www.instagram.com/byfiftyseven/reels/'));

  // Zero hyphens or dashes in rendered PDF text
  for (const line of result.renderedLines) {
    assert.equal(
      /[-–—]/.test(line),
      false,
      `Found forbidden hyphen or dash in PDF line: "${line}"`,
    );
  }

  // Non-trivial PDF byte output (embedded PNG logos + multi-page layout)
  const buffer = result.doc.output('arraybuffer');
  assert.ok(buffer.byteLength > 15000, 'PDF output bytes should be > 15KB');
});
