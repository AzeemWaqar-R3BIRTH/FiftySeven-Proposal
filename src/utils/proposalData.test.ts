import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ACCOUNTABILITY_PILLARS,
  AGENCY_INFO,
  CHAPTERS,
  CHAPTER_01_HOOK,
  CHAPTER_01_SUBHOOK,
  CHAPTER_05_PILLARS,
  CHAPTER_06_PILLARS,
  CLIENT_PROFILE,
  CLIENT_RESPONSIBILITIES,
  COMPETITORS,
  GROWTH_SERVICES,
  IMMEDIATE_GAINS,
  NICHE_FOLLOWER_BENCHMARKS,
  OPTIONAL_ADDONS,
  PAID_ASSETS_STRENGTHS,
  PERFORMANCE_FUNNEL,
  ROADMAP_PHASES,
  STRATEGIC_LEAKS_FIXED,
  TOTAL_MONTHLY_INVESTMENT,
  WAITING_COSTS,
} from '../data/proposalData';
import { BOOKING_SCOPES, buildBookingBody, buildBookingSubject } from './bookingTemplates';

const HYPHEN_OR_DASH = /[-–—]/;

function assertNoHyphensOrDashes(value: string, label: string) {
  assert.equal(
    HYPHEN_OR_DASH.test(value),
    false,
    `Found forbidden hyphen or dash in ${label}: "${value}"`,
  );
}

test('proposal structural integrity: 8 chapters, local + UAE rivals, 8 services, exact PKR 350,000 monthly total', () => {
  assert.equal(CHAPTERS.length, 8);
  assert.equal(COMPETITORS.length, 9);
  assert.equal(COMPETITORS.filter((c) => c.market === 'Local Pakistan').length, 4);
  assert.equal(COMPETITORS.filter((c) => c.market === 'UAE & GCC').length, 5);
  assert.equal(GROWTH_SERVICES.length, 8);
  assert.equal(WAITING_COSTS.length, 4);
  assert.equal(IMMEDIATE_GAINS.length, 4);

  const serviceSum = GROWTH_SERVICES.reduce((acc, s) => acc + s.monthlyPricePkr, 0);
  assert.equal(serviceSum, TOTAL_MONTHLY_INVESTMENT);
  assert.equal(TOTAL_MONTHLY_INVESTMENT, 350000);
  assert.equal(/no website|no live website|coming soon/i.test(CHAPTER_01_HOOK), false);
});

test('agency contact details and CNAME match exact requirements', () => {
  assert.equal(AGENCY_INFO.name, 'Rex Media');
  assert.equal(AGENCY_INFO.email, 'contact@rexmedia.ae');
  assert.equal(AGENCY_INFO.phoneDisplay, '+923102908090');
  assert.equal(AGENCY_INFO.phoneHref, 'tel:+923102908090');
  assert.equal(AGENCY_INFO.whatsappHref, 'https://wa.me/923102908090');
  assert.equal(AGENCY_INFO.websiteUrl, 'https://www.rexmedia.ae');
  assert.equal(AGENCY_INFO.websiteLabel, 'www.rexmedia.ae');
  assert.equal(AGENCY_INFO.instagramHandle, '@rexmedia.ae');
  assert.equal(AGENCY_INFO.instagramUrl, 'https://www.instagram.com/rexmedia.ae/');

  const cname = fs.readFileSync(path.resolve(process.cwd(), 'public/CNAME'), 'utf8').trim();
  assert.equal(cname, CLIENT_PROFILE.subdomain);
  assert.equal(cname, 'fiftyseven.rexmedia.ae');
});

test('strict zero-hyphen and zero-dash rule across all visible copy, meta tags, and templates', () => {
  assertNoHyphensOrDashes(CHAPTER_01_HOOK, 'CHAPTER_01_HOOK');
  assertNoHyphensOrDashes(CHAPTER_01_SUBHOOK, 'CHAPTER_01_SUBHOOK');
  assertNoHyphensOrDashes(CLIENT_PROFILE.brandName, 'CLIENT_PROFILE.brandName');
  assertNoHyphensOrDashes(CLIENT_PROFILE.industry, 'CLIENT_PROFILE.industry');
  assertNoHyphensOrDashes(CLIENT_PROFILE.positioning, 'CLIENT_PROFILE.positioning');
  assertNoHyphensOrDashes(CLIENT_PROFILE.cityAndDispatch, 'CLIENT_PROFILE.cityAndDispatch');
  assertNoHyphensOrDashes(CLIENT_PROFILE.websiteLabel, 'CLIENT_PROFILE.websiteLabel');
  CLIENT_PROFILE.verifiedAssets.forEach((a, i) => assertNoHyphensOrDashes(a, `verifiedAssets[${i}]`));

  for (const ch of CHAPTERS) {
    assertNoHyphensOrDashes(ch.shortNavLabel, `CHAPTERS[${ch.number}].shortNavLabel`);
    assertNoHyphensOrDashes(ch.title, `CHAPTERS[${ch.number}].title`);
    assertNoHyphensOrDashes(ch.eyebrow, `CHAPTERS[${ch.number}].eyebrow`);
  }

  for (const card of [...WAITING_COSTS, ...IMMEDIATE_GAINS]) {
    assertNoHyphensOrDashes(card.title, `card[${card.index}].title`);
    assertNoHyphensOrDashes(card.detail, `card[${card.index}].detail`);
    assertNoHyphensOrDashes(card.impactLabel, `card[${card.index}].impactLabel`);
  }

  for (const item of [...PAID_ASSETS_STRENGTHS, ...STRATEGIC_LEAKS_FIXED, ...NICHE_FOLLOWER_BENCHMARKS]) {
    assertNoHyphensOrDashes(item.index, `audit[${item.index}].index`);
    assertNoHyphensOrDashes(item.title, `audit[${item.index}].title`);
    assertNoHyphensOrDashes(item.detail, `audit[${item.index}].detail`);
  }

  for (const r of COMPETITORS) {
    assertNoHyphensOrDashes(r.name, `competitor[${r.index}].name`);
    assertNoHyphensOrDashes(r.positioning, `competitor[${r.index}].positioning`);
    assertNoHyphensOrDashes(r.howTheyCaptureDemand, `competitor[${r.index}].howTheyCaptureDemand`);
    assertNoHyphensOrDashes(r.counterStrategy, `competitor[${r.index}].counterStrategy`);
  }

  for (const s of GROWTH_SERVICES) {
    assertNoHyphensOrDashes(s.title, `service[${s.index}].title`);
    assertNoHyphensOrDashes(s.shortLabel, `service[${s.index}].shortLabel`);
    assertNoHyphensOrDashes(s.classification, `service[${s.index}].classification`);
    assertNoHyphensOrDashes(s.problemSolved, `service[${s.index}].problemSolved`);
    assertNoHyphensOrDashes(s.execution, `service[${s.index}].execution`);
    assertNoHyphensOrDashes(s.commercialOutcome, `service[${s.index}].commercialOutcome`);
  }

  for (const p of [...CHAPTER_05_PILLARS, ...CHAPTER_06_PILLARS]) {
    assertNoHyphensOrDashes(p.title, `pillar[${p.index}].title`);
    assertNoHyphensOrDashes(p.summary, `pillar[${p.index}].summary`);
    p.deliverables.forEach((d, i) => assertNoHyphensOrDashes(d, `pillar[${p.index}].deliverables[${i}]`));
  }

  for (const f of PERFORMANCE_FUNNEL) {
    assertNoHyphensOrDashes(f.stageName, `funnel[${f.step}].stageName`);
    assertNoHyphensOrDashes(f.objective, `funnel[${f.step}].objective`);
    assertNoHyphensOrDashes(f.channelMix, `funnel[${f.step}].channelMix`);
    assertNoHyphensOrDashes(f.conversionMetric, `funnel[${f.step}].conversionMetric`);
  }

  for (const ph of ROADMAP_PHASES) {
    assertNoHyphensOrDashes(ph.timeframe, `roadmap[${ph.phaseNumber}].timeframe`);
    assertNoHyphensOrDashes(ph.title, `roadmap[${ph.phaseNumber}].title`);
    assertNoHyphensOrDashes(ph.focus, `roadmap[${ph.phaseNumber}].focus`);
    ph.milestones.forEach((m, i) => assertNoHyphensOrDashes(m, `roadmap[${ph.phaseNumber}].milestones[${i}]`));
  }

  for (const ap of ACCOUNTABILITY_PILLARS) {
    assertNoHyphensOrDashes(ap.pillar, `accountability[${ap.index}].pillar`);
    assertNoHyphensOrDashes(ap.questionAnswered, `accountability[${ap.index}].questionAnswered`);
    assertNoHyphensOrDashes(ap.metricsTracked, `accountability[${ap.index}].metricsTracked`);
  }

  for (const addon of OPTIONAL_ADDONS) {
    assertNoHyphensOrDashes(addon.title, `addon[${addon.index}].title`);
    assertNoHyphensOrDashes(addon.scopeSummary, `addon[${addon.index}].scopeSummary`);
    assertNoHyphensOrDashes(addon.pricingNote, `addon[${addon.index}].pricingNote`);
  }

  CLIENT_RESPONSIBILITIES.forEach((r, i) => assertNoHyphensOrDashes(r, `responsibilities[${i}]`));

  for (const scope of BOOKING_SCOPES) {
    assertNoHyphensOrDashes(scope, 'booking scope');
    assertNoHyphensOrDashes(buildBookingSubject(scope), 'booking subject');
    assertNoHyphensOrDashes(
      buildBookingBody({
        scope,
        contactName: 'Noura Al Maktoum',
        preferredChannelNote: 'Thursday afternoon',
        includeAddOnNotes: 'Eid collection launch',
      }),
      'booking body',
    );
  }

  // Check index.html title & meta description/og tags
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  assert.ok(titleMatch, 'index.html must contain <title>');
  assertNoHyphensOrDashes(titleMatch[1], 'index.html <title>');

  const metaMatches = [...html.matchAll(/content="([^"]+)"/g)].map((m) => m[1]);
  for (const content of metaMatches) {
    if (!content.startsWith('http') && !content.includes('width=device-width')) {
      assertNoHyphensOrDashes(content, 'index.html meta content');
    }
  }
});

test('chapters 01 to 07 copy contains zero pricing figures, zero AED, and zero negative website or landing page claims', () => {
  const allCopyText = JSON.stringify({
    CHAPTER_01_HOOK,
    CHAPTER_01_SUBHOOK,
    NICHE_FOLLOWER_BENCHMARKS,
    WAITING_COSTS,
    IMMEDIATE_GAINS,
    PAID_ASSETS_STRENGTHS,
    STRATEGIC_LEAKS_FIXED,
    COMPETITORS,
    GROWTH_SERVICES,
    CHAPTER_05_PILLARS,
    CHAPTER_06_PILLARS,
    PERFORMANCE_FUNNEL,
    ROADMAP_PHASES,
    ACCOUNTABILITY_PILLARS,
    OPTIONAL_ADDONS,
    CLIENT_RESPONSIBILITIES,
  });

  const preChapter08Text = JSON.stringify({
    CHAPTER_01_HOOK,
    CHAPTER_01_SUBHOOK,
    NICHE_FOLLOWER_BENCHMARKS,
    WAITING_COSTS,
    IMMEDIATE_GAINS,
    PAID_ASSETS_STRENGTHS,
    STRATEGIC_LEAKS_FIXED,
    COMPETITORS,
    CHAPTER_05_PILLARS,
    CHAPTER_06_PILLARS,
    PERFORMANCE_FUNNEL,
    ROADMAP_PHASES,
    ACCOUNTABILITY_PILLARS,
  });
  assert.equal(/350,000|90,000|55,000|2,100,000|2,700,000|14,500|\bAED\b/.test(preChapter08Text), false);
  assert.equal(
    /landing page|no website|underperforming website|underutilized website|unoptimized website|passive catalog|website[^"]{0,40}leak|coming soon/i.test(
      allCopyText,
    ),
    false,
  );
});
