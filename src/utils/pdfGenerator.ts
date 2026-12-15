import { jsPDF } from 'jspdf';
import { REX_MEDIA_LOGO_DARK_PNG, REX_MEDIA_LOGO_LIGHT_PNG } from '../assets/brandLogos';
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
  formatAed,
} from '../data/proposalData';

export interface GeneratedPdfResult {
  doc: jsPDF;
  pageCount: number;
  renderedLines: string[];
  externalLinks: string[];
  tocChapterPages: Record<string, number>;
}

const FOREST: [number, number, number] = [9, 59, 50];
const IVORY: [number, number, number] = [250, 248, 244];
const STONE: [number, number, number] = [242, 239, 233];
const GOLD: [number, number, number] = [255, 202, 40];
const BRONZE: [number, number, number] = [122, 82, 44];
const TERRACOTTA: [number, number, number] = [154, 52, 18];
const INK_MUTED: [number, number, number] = [66, 84, 79];

/**
 * Builds the complete multi-page branded PDF synchronously.
 * Tracks every rendered line and external hyperlink for automated verification.
 */
export function buildProposalPdfDocument(): GeneratedPdfResult {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  const renderedLines: string[] = [];
  const externalLinks: string[] = [];
  const tocChapterPages: Record<string, number> = {};

  const recordText = (
    text: string,
    x: number,
    y: number,
    options?: { maxWidth?: number; align?: 'left' | 'center' | 'right' },
  ) => {
    renderedLines.push(text);
    doc.text(text, x, y, options);
  };

  const recordLink = (label: string, x: number, y: number, url: string) => {
    renderedLines.push(label);
    externalLinks.push(url);
    doc.textWithLink(label, x, y, { url });
  };

  const drawLightPageChrome = (pageLabel: string) => {
    doc.setFillColor(...IVORY);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    doc.addImage(REX_MEDIA_LOGO_DARK_PNG, 'PNG', margin, 9.2, 29, 9.1);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...BRONZE);
    recordText(`${CLIENT_PROFILE.brandName.toUpperCase()} · ${pageLabel}`, pageWidth - margin, 15.2, {
      align: 'right',
    });

    doc.setDrawColor(9, 59, 50);
    doc.setLineWidth(0.25);
    doc.line(margin, 20.5, pageWidth - margin, 20.5);

    // Footer bar
    doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);
    doc.setFontSize(8);
    doc.setTextColor(...INK_MUTED);
    recordText(
      `${AGENCY_INFO.name} · ${AGENCY_INFO.email} · ${AGENCY_INFO.phoneDisplay}`,
      margin,
      pageHeight - 10,
    );
    recordLink(AGENCY_INFO.websiteLabel, pageWidth - margin - 26, pageHeight - 10, AGENCY_INFO.websiteUrl);
  };

  const ensureSpace = (cursorY: number, neededHeight: number, pageLabel: string): number => {
    if (cursorY + neededHeight > pageHeight - 22) {
      doc.addPage();
      drawLightPageChrome(pageLabel);
      return 29;
    }
    return cursorY;
  };

  const drawWrapped = (
    text: string,
    x: number,
    y: number,
    maxW: number,
    lineHeight = 4.6,
  ): number => {
    renderedLines.push(text);
    const lines = doc.splitTextToSize(text, maxW) as string[];
    doc.text(lines, x, y);
    return y + lines.length * lineHeight;
  };

  // =========================================================================
  // PAGE 1: COVER + CLICKABLE TABLE OF CONTENTS (ZERO PRICING ON COVER)
  // =========================================================================
  doc.setFillColor(...FOREST);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Architectural gold rule frame
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.45);
  doc.rect(11, 11, pageWidth - 22, pageHeight - 22);

  doc.addImage(REX_MEDIA_LOGO_LIGHT_PNG, 'PNG', margin, 19, 44, 13.8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...GOLD);
  recordText('BESPOKE COMMERCIAL GROWTH PROPOSAL', margin, 44);

  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  doc.setTextColor(...IVORY);
  recordText(CLIENT_PROFILE.displayWordmark, margin, 60);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(229, 198, 160);
  let coverY = drawWrapped(
    `${CLIENT_PROFILE.industry} · ${CLIENT_PROFILE.cityAndDispatch}`,
    margin,
    70,
    contentWidth,
    5.6,
  );

  doc.setDrawColor(229, 198, 160);
  doc.setLineWidth(0.25);
  doc.line(margin, coverY + 4, pageWidth - margin, coverY + 4);

  // Executive Hook Box on Cover (zero prices)
  doc.setFillColor(14, 75, 64);
  doc.rect(margin, coverY + 10, contentWidth, 34, 'F');
  doc.setFont('times', 'bold');
  doc.setFontSize(12.5);
  doc.setTextColor(...IVORY);
  drawWrapped(CHAPTER_01_HOOK, margin + 5, coverY + 18, contentWidth - 10, 5.4);

  // Clickable Chapter Table of Contents (we will populate page numbers once all pages are built,
  // or deterministically assign exact pages: let's build chapter pages deterministically and update!)
  const tocStartY = coverY + 54;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...GOLD);
  recordText('CONTENTS · CLICK ANY CHAPTER TO JUMP DIRECTLY', margin, tocStartY);

  // Contact footer on cover
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...IVORY);
  recordText(`Prepared by ${AGENCY_INFO.name}`, margin, 256);
  recordLink(AGENCY_INFO.email, margin, 262, `mailto:${AGENCY_INFO.email}`);
  recordLink(`WhatsApp ${AGENCY_INFO.phoneDisplay}`, margin + 48, 262, AGENCY_INFO.whatsappHref);
  recordLink(`Call ${AGENCY_INFO.phoneDisplay}`, margin + 98, 262, AGENCY_INFO.phoneHref);
  recordLink(AGENCY_INFO.websiteLabel, margin + 140, 262, AGENCY_INFO.websiteUrl);
  recordLink(CLIENT_PROFILE.instagramHandle, margin, 268, CLIENT_PROFILE.instagramUrl);
  recordLink(CLIENT_PROFILE.websiteLabel, margin + 48, 268, CLIENT_PROFILE.websiteUrl);

  // =========================================================================
  // CHAPTER 01: THE URGENT WAKE UP
  // =========================================================================
  doc.addPage();
  tocChapterPages['01'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 01 · The Urgent Wake Up');

  let y = 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[0].eyebrow.toUpperCase(), margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...FOREST);
  y = drawWrapped(CHAPTER_01_HOOK, margin, y, contentWidth, 6.8) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(...INK_MUTED);
  y = drawWrapped(CHAPTER_01_SUBHOOK, margin, y, contentWidth, 4.8) + 4;

  // Verified Client Profile Summary Box
  doc.setFillColor(...STONE);
  doc.rect(margin, y, contentWidth, 26, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...FOREST);
  recordText(`Verified Client Snapshot · ${CLIENT_PROFILE.displayWordmark}`, margin + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...INK_MUTED);
  recordText(
    `${CLIENT_PROFILE.instagramHandle} · Active Since 2018 · 15.7K Followers · 134 Posts · ${CLIENT_PROFILE.cityAndDispatch}`,
    margin + 4,
    y + 12.5,
  );
  doc.setTextColor(...BRONZE);
  recordLink('Instagram Reels', margin + 4, y + 19, CLIENT_PROFILE.instagramUrl);
  recordLink('Official Storefront', margin + 40, y + 19, CLIENT_PROFILE.websiteUrl);
  recordLink('Dubai Atelier Map', margin + 84, y + 19, CLIENT_PROFILE.mapsQueryUrl);
  y += 32;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...TERRACOTTA);
  recordText('WHAT WAITING COSTS YOU EVERY DAY', margin, y);
  y += 5;

  for (const item of WAITING_COSTS) {
    y = ensureSpace(y, 18, 'Chapter 01 · The Urgent Wake Up');
    doc.setFillColor(251, 246, 241);
    doc.rect(margin, y, contentWidth, 16, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...TERRACOTTA);
    recordText(`${item.index} · ${item.title} (${item.impactLabel})`, margin + 3.5, y + 5.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK_MUTED);
    drawWrapped(item.detail, margin + 3.5, y + 10.5, contentWidth - 7, 4.0);
    y += 18.5;
  }

  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...FOREST);
  recordText('IMMEDIATE BUSINESS GAINS', margin, y);
  y += 5;

  for (const gain of IMMEDIATE_GAINS) {
    y = ensureSpace(y, 18, 'Chapter 01 · The Urgent Wake Up');
    doc.setFillColor(...STONE);
    doc.rect(margin, y, contentWidth, 16, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...FOREST);
    recordText(`${gain.index} · ${gain.title} (${gain.impactLabel})`, margin + 3.5, y + 5.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK_MUTED);
    drawWrapped(gain.detail, margin + 3.5, y + 10.5, contentWidth - 7, 4.0);
    y += 18.5;
  }

  // =========================================================================
  // CHAPTER 02 & CHAPTER 03
  // =========================================================================
  doc.addPage();
  tocChapterPages['02'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 02 · Brand Audit & Revenue Leak');
  y = 30;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[1].eyebrow.toUpperCase(), margin, y);
  y += 7;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  recordText(CHAPTERS[1].title, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...BRONZE);
  recordText('NICHE FOLLOWER & DIGITAL INFRASTRUCTURE BENCHMARK (2018 TO DATE)', margin, y);
  y += 4;

  const colGap = 2.5;
  const colW = (contentWidth - colGap * 3) / 4;
  NICHE_FOLLOWER_BENCHMARKS.forEach((bm, idx) => {
    const bx = margin + idx * (colW + colGap);
    const isGap = idx === 0;
    doc.setFillColor(isGap ? 251 : 242, isGap ? 246 : 239, isGap ? 241 : 233);
    doc.rect(bx, y, colW, 25, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...(isGap ? TERRACOTTA : BRONZE));
    recordText(bm.index.toUpperCase(), bx + 2.5, y + 4.5);
    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...(isGap ? TERRACOTTA : FOREST));
    recordText(bm.title, bx + 2.5, y + 10);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...INK_MUTED);
    drawWrapped(bm.detail, bx + 2.5, y + 14.2, colW - 5, 3.2);
  });
  y += 30;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...FOREST);
  recordText('ASSETS ALREADY PAID FOR (STRENGTHS TO PROTECT)', margin, y);
  y += 5;
  for (const s of PAID_ASSETS_STRENGTHS) {
    y = ensureSpace(y, 14, 'Chapter 02 · Brand Audit');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...FOREST);
    recordText(`${s.index} · ${s.title}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...INK_MUTED);
    y = drawWrapped(s.detail, margin, y + 4.3, contentWidth, 4.1) + 2.5;
  }

  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...TERRACOTTA);
  recordText('SPECIFIC STRATEGIC LEAKS FIXED', margin, y);
  y += 5;
  for (const l of STRATEGIC_LEAKS_FIXED) {
    y = ensureSpace(y, 14, 'Chapter 02 · Brand Audit');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...TERRACOTTA);
    recordText(`${l.index} · ${l.title}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...INK_MUTED);
    y = drawWrapped(l.detail, margin, y + 4.3, contentWidth, 4.1) + 2.5;
  }

  // CHAPTER 03: COMPETITIVE LANDSCAPE
  doc.addPage();
  tocChapterPages['03'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 03 · The Competitive Landscape');
  y = 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[2].eyebrow.toUpperCase(), margin, y);
  y += 7;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  recordText(CHAPTERS[2].title, margin, y);
  y += 8;

  for (const rival of COMPETITORS) {
    y = ensureSpace(y, 38, 'Chapter 03 · Competitive Landscape');
    doc.setFillColor(...STONE);
    doc.rect(margin, y, contentWidth, 34, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...FOREST);
    recordText(`${rival.index} · ${rival.name}`, margin + 4, y + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...BRONZE);
    recordLink(rival.domainLabel, pageWidth - margin - 32, y + 6, rival.domainUrl);

    doc.setTextColor(...INK_MUTED);
    let ry = drawWrapped(`Positioning: ${rival.positioning}`, margin + 4, y + 11.5, contentWidth - 8, 3.9);
    ry = drawWrapped(`Why They Capture Orders: ${rival.howTheyCaptureDemand}`, margin + 4, ry + 1.2, contentWidth - 8, 3.9);
    doc.setTextColor(...FOREST);
    drawWrapped(`fifty seven Counter Strategy: ${rival.counterStrategy}`, margin + 4, ry + 1.2, contentWidth - 8, 3.9);
    y += 37.5;
  }

  // =========================================================================
  // CHAPTER 04: CORE GROWTH ARCHITECTURE (NO PRICES)
  // =========================================================================
  doc.addPage();
  tocChapterPages['04'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 04 · Core Growth Architecture');
  y = 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[3].eyebrow.toUpperCase(), margin, y);
  y += 7;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  recordText(CHAPTERS[3].title, margin, y);
  y += 8;

  for (const svc of GROWTH_SERVICES) {
    y = ensureSpace(y, 28, 'Chapter 04 · Core Growth Architecture');
    doc.setFillColor(...STONE);
    doc.rect(margin, y, contentWidth, 25, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(...FOREST);
    recordText(`${svc.index} · ${svc.title}`, margin + 4, y + 5.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...BRONZE);
    recordText(svc.classification, margin + 4, y + 10);
    doc.setTextColor(...INK_MUTED);
    const sy = drawWrapped(`Solves: ${svc.problemSolved}`, margin + 4, y + 14.5, contentWidth - 8, 3.8);
    doc.setTextColor(...FOREST);
    drawWrapped(`Outcome: ${svc.commercialOutcome}`, margin + 4, sy + 0.8, contentWidth - 8, 3.8);
    y += 27.5;
  }

  // =========================================================================
  // CHAPTER 05 & CHAPTER 06
  // =========================================================================
  doc.addPage();
  tocChapterPages['05'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 05 · Search, Reviews & Conversion');
  y = 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[4].eyebrow.toUpperCase(), margin, y);
  y += 7;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  recordText(CHAPTERS[4].title, margin, y);
  y += 8;

  for (const p of CHAPTER_05_PILLARS) {
    y = ensureSpace(y, 32, 'Chapter 05 · Search & Conversion');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...FOREST);
    recordText(`${p.index} · ${p.title}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...INK_MUTED);
    y = drawWrapped(p.summary, margin, y + 4.5, contentWidth, 4.1) + 1.5;
    for (const d of p.deliverables) {
      y = drawWrapped(`· ${d}`, margin + 4, y, contentWidth - 4, 4.0);
    }
    y += 4;
  }

  doc.addPage();
  tocChapterPages['06'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 06 · Local Buzz & Repeat Loyalty');
  y = 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[5].eyebrow.toUpperCase(), margin, y);
  y += 7;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  recordText(CHAPTERS[5].title, margin, y);
  y += 8;

  for (const p of CHAPTER_06_PILLARS) {
    y = ensureSpace(y, 28, 'Chapter 06 · Buzz & Loyalty');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...FOREST);
    recordText(`${p.index} · ${p.title}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...INK_MUTED);
    y = drawWrapped(p.summary, margin, y + 4.5, contentWidth, 4.1) + 2.5;
  }

  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...BRONZE);
  recordText('4 STAGE FULL MARGIN PERFORMANCE FUNNEL', margin, y);
  y += 5;

  for (const f of PERFORMANCE_FUNNEL) {
    y = ensureSpace(y, 18, 'Chapter 06 · Performance Funnel');
    doc.setFillColor(...STONE);
    doc.rect(margin, y, contentWidth, 16, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...FOREST);
    recordText(`${f.step} · ${f.stageName}`, margin + 4, y + 5.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...INK_MUTED);
    drawWrapped(`${f.objective} (${f.conversionMetric})`, margin + 4, y + 10.5, contentWidth - 8, 3.9);
    y += 18.5;
  }

  // =========================================================================
  // CHAPTER 07: 6 MONTH ROADMAP & 3 PILLAR ACCOUNTABILITY
  // =========================================================================
  doc.addPage();
  tocChapterPages['07'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 07 · 6 Month Roadmap & Accountability');
  y = 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[6].eyebrow.toUpperCase(), margin, y);
  y += 7;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  recordText(CHAPTERS[6].title, margin, y);
  y += 8;

  for (const phase of ROADMAP_PHASES) {
    y = ensureSpace(y, 34, 'Chapter 07 · Roadmap');
    doc.setFillColor(...STONE);
    doc.rect(margin, y, contentWidth, 30, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(...FOREST);
    recordText(`${phase.phaseNumber} · ${phase.timeframe} · ${phase.title}`, margin + 4, y + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...INK_MUTED);
    let py = drawWrapped(phase.focus, margin + 4, y + 11, contentWidth - 8, 3.8) + 1;
    for (const m of phase.milestones.slice(0, 2)) {
      py = drawWrapped(`· ${m}`, margin + 4, py, contentWidth - 8, 3.8);
    }
    y += 33;
  }

  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...BRONZE);
  recordText('3 PILLAR COMMERCIAL ACCOUNTABILITY', margin, y);
  y += 6;
  for (const ap of ACCOUNTABILITY_PILLARS) {
    y = ensureSpace(y, 16, 'Chapter 07 · Accountability');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(...FOREST);
    recordText(`${ap.index} · ${ap.pillar}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK_MUTED);
    y = drawWrapped(`${ap.questionAnswered} Tracked: ${ap.metricsTracked}`, margin, y + 4.3, contentWidth, 4.0) + 3;
  }

  // =========================================================================
  // CHAPTER 08: INVESTMENT & ORDER YOUR GROWTH (ONLY PRICE CHAPTER)
  // =========================================================================
  doc.addPage();
  tocChapterPages['08'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 08 · Investment & Order Your Growth');
  y = 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[7].eyebrow.toUpperCase(), margin, y);
  y += 7;
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  recordText(CHAPTERS[7].title, margin, y);
  y += 8;

  // Confirmed Retainer Banner
  doc.setFillColor(...FOREST);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...GOLD);
  recordText('CONFIRMED MONTHLY GROWTH RETAINER (AD SPEND SEPARATE)', margin + 5, y + 7);
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...IVORY);
  recordText(`${formatAed(TOTAL_MONTHLY_INVESTMENT)} / month`, margin + 5, y + 17);
  y += 30;

  // Mandatory Single-Column Vertical Deliverables List (01..08)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...BRONZE);
  recordText('MONTHLY DELIVERABLES BREAKDOWN (ITEMS 01 TO 08)', margin, y);
  y += 5;

  for (const svc of GROWTH_SERVICES) {
    y = ensureSpace(y, 13, 'Chapter 08 · Deliverables');
    doc.setFillColor(...STONE);
    doc.rect(margin, y, contentWidth, 11, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...FOREST);
    recordText(`${svc.index} · ${svc.title}`, margin + 3.5, y + 7);
    recordText(`${formatAed(svc.monthlyPriceAed)}`, pageWidth - margin - 3.5, y + 7, {
      align: 'right',
    });
    y += 12.5;
  }

  y = ensureSpace(y, 26, 'Chapter 08 · Add Ons');
  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...BRONZE);
  recordText('OPTIONAL CUSTOM ADD ONS (OUT OF SCOPE)', margin, y);
  y += 5;
  for (const addon of OPTIONAL_ADDONS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...FOREST);
    recordText(`${addon.index} · ${addon.title} · ${addon.pricingNote}`, margin, y);
    y += 5;
  }

  y = ensureSpace(y, 32, 'Chapter 08 · Order Your Growth');
  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...BRONZE);
  recordText('CLIENT RESPONSIBILITIES', margin, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...INK_MUTED);
  for (const resp of CLIENT_RESPONSIBILITIES) {
    y = drawWrapped(`· ${resp}`, margin, y, contentWidth, 4.0);
  }

  y = ensureSpace(y, 26, 'Chapter 08 · Direct Booking');
  y += 4;
  doc.setFillColor(...FOREST);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...GOLD);
  recordText('ORDER YOUR GROWTH · DIRECT REX MEDIA CONTACT', margin + 5, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...IVORY);
  recordLink(`Email ${AGENCY_INFO.email}`, margin + 5, y + 14, `mailto:${AGENCY_INFO.email}`);
  recordLink(`WhatsApp ${AGENCY_INFO.phoneDisplay}`, margin + 62, y + 14, AGENCY_INFO.whatsappHref);
  recordLink(`Call ${AGENCY_INFO.phoneDisplay}`, margin + 124, y + 14, AGENCY_INFO.phoneHref);
  recordLink(AGENCY_INFO.websiteLabel, margin + 5, y + 20, AGENCY_INFO.websiteUrl);

  // Return to Page 1 to populate clickable Chapter TOC with actual page numbers
  doc.setPage(1);
  let tocY = tocStartY + 8;
  for (const ch of CHAPTERS) {
    const targetPage = tocChapterPages[ch.number] ?? 2;
    doc.setFillColor(12, 68, 58);
    doc.rect(margin, tocY - 4.5, contentWidth, 9, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...GOLD);
    recordText(`Chapter ${ch.number}`, margin + 3, tocY + 1);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...IVORY);
    const label = `${ch.title} (Page ${targetPage})`;
    renderedLines.push(label);
    doc.textWithLink(label, margin + 28, tocY + 1, { pageNumber: targetPage });
    tocY += 11;
  }

  return {
    doc,
    pageCount: doc.getNumberOfPages(),
    renderedLines,
    externalLinks,
    tocChapterPages,
  };
}

export function downloadProposalPdf(): void {
  const { doc } = buildProposalPdfDocument();
  doc.save('Rex_Media_fifty_seven_Commercial_Growth_Proposal.pdf');
}
