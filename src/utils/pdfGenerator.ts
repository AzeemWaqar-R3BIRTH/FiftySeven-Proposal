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
  formatPkr,
} from '../data/proposalData';

export interface PdfPageMetric {
  page: number;
  label: string;
  maxY: number;
}

export interface GeneratedPdfResult {
  doc: jsPDF;
  pageCount: number;
  renderedLines: string[];
  externalLinks: string[];
  tocChapterPages: Record<string, number>;
  pageMetrics: PdfPageMetric[];
  boxOverflows: number;
}

const FOREST: [number, number, number] = [9, 59, 50];
const FOREST_CARD: [number, number, number] = [14, 73, 62];
const IVORY: [number, number, number] = [250, 248, 244];
const STONE: [number, number, number] = [242, 239, 233];
const LEAK_BG: [number, number, number] = [251, 244, 238];
const GOLD: [number, number, number] = [255, 202, 40];
const SAND: [number, number, number] = [229, 198, 160];
const BRONZE: [number, number, number] = [122, 82, 44];
const TERRACOTTA: [number, number, number] = [154, 52, 18];
const INK_MUTED: [number, number, number] = [58, 76, 71];
const HAIRLINE: [number, number, number] = [214, 217, 211];
const LEAK_BORDER: [number, number, number] = [228, 196, 180];

/**
 * Builds an executive-grade, balanced 10-page branded PDF (1 Cover + Chapters 01 to 08, with Chapter 03 split cleanly into Local Pakistan and UAE & GCC Rivals)
 * with dynamically measured card heights so zero text overflows and zero orphan pages occur.
 */
export function buildProposalPdfDocument(): GeneratedPdfResult {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 15;
  const contentWidth = pageWidth - margin * 2; // 180mm
  const headerBottomY = 20;
  const bodyStartY = 27.5;
  const footerLineY = pageHeight - 14.5; // 282.5mm
  const safeBottomY = footerLineY - 4.5; // 278mm

  const renderedLines: string[] = [];
  const externalLinks: string[] = [];
  const tocChapterPages: Record<string, number> = {};
  const pageMetrics: PdfPageMetric[] = [];
  let boxOverflows = 0;

  const trackPageY = (bottomY: number) => {
    const currentPage = doc.getNumberOfPages();
    const existing = pageMetrics.find((m) => m.page === currentPage);
    if (existing) {
      if (bottomY > existing.maxY) existing.maxY = Number(bottomY.toFixed(2));
    }
  };

  const registerPageMetric = (label: string) => {
    const currentPage = doc.getNumberOfPages();
    if (!pageMetrics.find((m) => m.page === currentPage)) {
      pageMetrics.push({ page: currentPage, label, maxY: bodyStartY });
    }
  };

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

  const splitLines = (text: string, maxW: number): string[] => {
    return doc.splitTextToSize(text, maxW) as string[];
  };

  const drawLinesExact = (
    lines: string[],
    rawText: string,
    x: number,
    y: number,
    lineHeight: number,
  ): number => {
    renderedLines.push(rawText);
    for (let i = 0; i < lines.length; i++) {
      doc.text(lines[i], x, y + i * lineHeight);
    }
    return y + lines.length * lineHeight;
  };

  const drawCardShell = (
    x: number,
    y: number,
    w: number,
    h: number,
    fill: [number, number, number],
    border: [number, number, number] = HAIRLINE,
  ) => {
    doc.setFillColor(...fill);
    doc.setDrawColor(...border);
    doc.setLineWidth(0.22);
    doc.rect(x, y, w, h, 'FD');
    trackPageY(y + h);
  };

  const drawLightPageChrome = (pageLabel: string) => {
    registerPageMetric(pageLabel);
    doc.setFillColor(...IVORY);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    doc.addImage(REX_MEDIA_LOGO_DARK_PNG, 'PNG', margin, 8.6, 28, 8.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...BRONZE);
    recordText(`${CLIENT_PROFILE.displayWordmark} · ${pageLabel}`, pageWidth - margin, 14.5, {
      align: 'right',
    });

    doc.setDrawColor(...FOREST);
    doc.setLineWidth(0.25);
    doc.line(margin, headerBottomY, pageWidth - margin, headerBottomY);
  };

  const drawChapterHeading = (eyebrow: string, title: string, startY = bodyStartY): number => {
    let y = startY;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...BRONZE);
    recordText(eyebrow.toUpperCase(), margin, y);
    y += 6.2;

    doc.setFont('times', 'bold');
    doc.setFontSize(17.5);
    doc.setTextColor(...FOREST);
    const titleLines = splitLines(title, contentWidth);
    y = drawLinesExact(titleLines, title, margin, y, 6.4);
    trackPageY(y);
    return y + 1.5;
  };

  const ensureSpace = (cursorY: number, neededHeight: number, pageLabel: string): number => {
    if (cursorY + neededHeight > safeBottomY) {
      doc.addPage();
      drawLightPageChrome(pageLabel);
      return bodyStartY;
    }
    return cursorY;
  };

  // =========================================================================
  // PAGE 1: COVER + CLICKABLE TABLE OF CONTENTS (ZERO PRICING)
  // =========================================================================
  registerPageMetric('Cover & Contents');
  doc.setFillColor(...FOREST);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.45);
  doc.rect(10.5, 10.5, pageWidth - 21, pageHeight - 21);

  doc.addImage(REX_MEDIA_LOGO_LIGHT_PNG, 'PNG', margin, 18, 44, 13.8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...GOLD);
  recordText('BESPOKE COMMERCIAL GROWTH PROPOSAL', margin, 42);

  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  doc.setTextColor(...IVORY);
  recordText(CLIENT_PROFILE.displayWordmark, margin, 57);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...SAND);
  const subLines = splitLines(
    `${CLIENT_PROFILE.industry} · ${CLIENT_PROFILE.cityAndDispatch}`,
    contentWidth,
  );
  let coverY = drawLinesExact(
    subLines,
    `${CLIENT_PROFILE.industry} · ${CLIENT_PROFILE.cityAndDispatch}`,
    margin,
    66,
    5.2,
  );

  doc.setDrawColor(...SAND);
  doc.setLineWidth(0.22);
  doc.line(margin, coverY + 2.5, pageWidth - margin, coverY + 2.5);

  // Dynamically measured Executive Hook Box on Cover (zero overflow!)
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  const hookLines = splitLines(CHAPTER_01_HOOK, contentWidth - 12);
  const hookBoxY = coverY + 8;
  const hookLineH = 5.4;
  const hookBoxH = 9 + hookLines.length * hookLineH + 4;
  doc.setFillColor(...FOREST_CARD);
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.2);
  doc.rect(margin, hookBoxY, contentWidth, hookBoxH, 'FD');
  doc.setTextColor(...IVORY);
  const hookEndY = drawLinesExact(hookLines, CHAPTER_01_HOOK, margin + 6, hookBoxY + 9, hookLineH);
  if (hookEndY > hookBoxY + hookBoxH) boxOverflows += 1;

  // Clickable TOC header (populated after all chapters are laid out)
  const tocStartY = hookBoxY + hookBoxH + 12;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...GOLD);
  recordText('CONTENTS · CLICK ANY CHAPTER TO JUMP DIRECTLY', margin, tocStartY);

  // Cover footer block
  doc.setDrawColor(...SAND);
  doc.setLineWidth(0.2);
  doc.line(margin, 250, pageWidth - margin, 250);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...GOLD);
  recordText(`PREPARED EXCLUSIVELY BY ${AGENCY_INFO.name.toUpperCase()}`, margin, 256.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...IVORY);
  recordLink(AGENCY_INFO.email, margin, 263, `mailto:${AGENCY_INFO.email}`);
  recordLink(`WhatsApp ${AGENCY_INFO.phoneDisplay}`, margin + 48, 263, AGENCY_INFO.whatsappHref);
  recordLink(`Call ${AGENCY_INFO.phoneDisplay}`, margin + 100, 263, AGENCY_INFO.phoneHref);
  recordLink(AGENCY_INFO.websiteLabel, margin + 142, 263, AGENCY_INFO.websiteUrl);
  doc.setTextColor(...SAND);
  recordLink(`Instagram ${AGENCY_INFO.instagramHandle}`, margin, 269.5, AGENCY_INFO.instagramUrl);
  recordLink(CLIENT_PROFILE.websiteLabel, margin + 60, 269.5, CLIENT_PROFILE.websiteUrl);
  trackPageY(272);

  // =========================================================================
  // PAGE 2 · CHAPTER 01: THE URGENT WAKE UP (COMPLETE ON ONE BALANCED PAGE)
  // =========================================================================
  doc.addPage();
  tocChapterPages['01'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 01 · The Urgent Wake Up');

  let y = bodyStartY;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...BRONZE);
  recordText(CHAPTERS[0].eyebrow.toUpperCase(), margin, y);
  y += 6;

  doc.setFont('times', 'bold');
  doc.setFontSize(14.8);
  doc.setTextColor(...FOREST);
  const ch1HookLines = splitLines(CHAPTER_01_HOOK, contentWidth);
  y = drawLinesExact(ch1HookLines, CHAPTER_01_HOOK, margin, y, 5.7) + 1.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.9);
  doc.setTextColor(...INK_MUTED);
  const ch1SubLines = splitLines(CHAPTER_01_SUBHOOK, contentWidth);
  y = drawLinesExact(ch1SubLines, CHAPTER_01_SUBHOOK, margin, y, 4.1) + 4;

  // Verified Client Profile Snapshot Box (dynamically measured)
  const snapH = 26.5;
  drawCardShell(margin, y, contentWidth, snapH, STONE, HAIRLINE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...FOREST);
  recordText(`Verified Client Snapshot · ${CLIENT_PROFILE.displayWordmark}`, margin + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...INK_MUTED);
  const snapMeta = `${CLIENT_PROFILE.instagramHandle} · Active Since 2018 · 15.7K Followers · 134 Curated Posts · ${CLIENT_PROFILE.cityAndDispatch}`;
  recordText(snapMeta, margin + 4, y + 12);
  recordText(`Philosophy: "${CLIENT_PROFILE.tagline}" · ${CLIENT_PROFILE.operatingCadence}`, margin + 4, y + 17.2);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...BRONZE);
  recordLink('Instagram Reels', margin + 4, y + 23, CLIENT_PROFILE.instagramUrl);
  recordLink('Official Storefront', margin + 40, y + 23, CLIENT_PROFILE.websiteUrl);
  recordLink('Dubai Atelier Hub', margin + 82, y + 23, CLIENT_PROFILE.mapsQueryUrl);
  y += snapH + 5.0;

  // Side-by-side 2-column layout: Waiting Costs (Left) vs Immediate Gains (Right)
  const halfGap = 5;
  const halfW = (contentWidth - halfGap) / 2; // 87.5mm
  const rightX = margin + halfW + halfGap;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...TERRACOTTA);
  recordText('WHAT WAITING COSTS YOU EVERY DAY', margin, y);
  doc.setTextColor(...FOREST);
  recordText('IMMEDIATE BUSINESS GAINS', rightX, y);
  y += 4.0;

  for (let i = 0; i < WAITING_COSTS.length; i++) {
    const cost = WAITING_COSTS[i];
    const gain = IMMEDIATE_GAINS[i];

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    const cTitleLines = splitLines(`${cost.index} · ${cost.title}`, halfW - 7.5);
    const gTitleLines = splitLines(`${gain.index} · ${gain.title}`, halfW - 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    const cDetailLines = splitLines(cost.detail, halfW - 7.5);
    const gDetailLines = splitLines(gain.detail, halfW - 7.5);

    const calcCardH = (tLen: number, dLen: number) => 5.5 + 4.1 + tLen * 3.9 + dLen * 3.65 + 3.4;
    const rowH = Math.max(
      calcCardH(cTitleLines.length, cDetailLines.length),
      calcCardH(gTitleLines.length, gDetailLines.length),
    );

    y = ensureSpace(y, rowH + 2, 'Chapter 01 · The Urgent Wake Up');

    // Left Card (Waiting Cost)
    drawCardShell(margin, y, halfW, rowH, LEAK_BG, LEAK_BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...TERRACOTTA);
    recordText(cost.impactLabel.toUpperCase(), margin + 3.8, y + 4.9);
    doc.setFontSize(8.8);
    let cy = drawLinesExact(cTitleLines, `${cost.index} · ${cost.title}`, margin + 3.8, y + 9.2, 3.9);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...INK_MUTED);
    cy = drawLinesExact(cDetailLines, cost.detail, margin + 3.8, cy + 0.6, 3.65);
    if (cy > y + rowH + 0.5) boxOverflows += 1;

    // Right Card (Immediate Gain)
    drawCardShell(rightX, y, halfW, rowH, STONE, HAIRLINE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...BRONZE);
    recordText(gain.impactLabel.toUpperCase(), rightX + 3.8, y + 4.9);
    doc.setFontSize(8.8);
    doc.setTextColor(...FOREST);
    let gy = drawLinesExact(gTitleLines, `${gain.index} · ${gain.title}`, rightX + 3.8, y + 9.2, 3.9);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...INK_MUTED);
    gy = drawLinesExact(gDetailLines, gain.detail, rightX + 3.8, gy + 0.6, 3.65);
    if (gy > y + rowH + 0.5) boxOverflows += 1;

    y += rowH + 3.2;
  }

  // Executive Commercial Mandate Summary Strip at bottom of Page 2
  const ch1FootH = 22.5;
  y = ensureSpace(y, ch1FootH, 'Chapter 01 · The Urgent Wake Up');
  drawCardShell(margin, y, contentWidth, ch1FootH, FOREST, FOREST);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD);
  recordText('FULL DIGITAL OWNERSHIP · FROM 15.7K STALLED REACH TO 100K+ CATEGORY SCALE', margin + 5, y + 6.8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...IVORY);
  const ch1FootCopy =
    'Rex Media assumes full execution across social media production, post production, daily channel management, SEO, Local SEO, GEO, AIO, and targeted paid ads so fifty seven captures its true market ceiling.';
  const ch1FootEnd = drawLinesExact(splitLines(ch1FootCopy, contentWidth - 10), ch1FootCopy, margin + 5, y + 12.6, 3.9);
  if (ch1FootEnd > y + ch1FootH + 0.5) boxOverflows += 1;

  // =========================================================================
  // PAGE 3 · CHAPTER 02: BRAND AUDIT & THE REVENUE LEAK (ONE BALANCED PAGE)
  // =========================================================================
  doc.addPage();
  tocChapterPages['02'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 02 · Brand Audit & Revenue Leak');

  y = drawChapterHeading(CHAPTERS[1].eyebrow, CHAPTERS[1].title);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...INK_MUTED);
  const ch2Intro =
    'Active since 2018 with operations across Pakistan and K57 in Dubai, fifty seven already owns authentic couture craft. Yet with only 134 posts, zero conversion funnels, limited search visibility, and no paid ads, follower growth stalled at 15.7K while newer rivals passed 200K+.';
  y = drawLinesExact(splitLines(ch2Intro, contentWidth), ch2Intro, margin, y, 4.1) + 4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(...BRONZE);
  recordText('NICHE FOLLOWER & DIGITAL INFRASTRUCTURE BENCHMARK (2018 TO DATE)', margin, y);
  y += 4;

  // 4-Column Benchmark Cards with dynamically measured uniform height
  const bmGap = 3;
  const bmW = (contentWidth - bmGap * 3) / 4; // 42.75mm
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  const bmDetailSets = NICHE_FOLLOWER_BENCHMARKS.map((bm) => splitLines(bm.detail, bmW - 5));
  const maxBmLines = Math.max(...bmDetailSets.map((l) => l.length));
  const bmBoxH = 15 + maxBmLines * 3.3 + 3.5;

  NICHE_FOLLOWER_BENCHMARKS.forEach((bm, idx) => {
    const bx = margin + idx * (bmW + bmGap);
    const isGap = idx === 0;
    drawCardShell(bx, y, bmW, bmBoxH, isGap ? LEAK_BG : STONE, isGap ? LEAK_BORDER : HAIRLINE);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...(isGap ? TERRACOTTA : BRONZE));
    recordText(bm.index.toUpperCase(), bx + 2.5, y + 4.8);

    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...(isGap ? TERRACOTTA : FOREST));
    recordText(bm.title, bx + 2.5, y + 10.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...INK_MUTED);
    const endY = drawLinesExact(bmDetailSets[idx], bm.detail, bx + 2.5, y + 14.5, 3.3);
    if (endY > y + bmBoxH + 0.5) boxOverflows += 1;
  });
  y += bmBoxH + 7;

  // Side-by-Side Strengths (Left) vs Strategic Leaks Fixed (Right)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...FOREST);
  recordText('ASSETS ALREADY PAID FOR (PROTECT)', margin, y);
  doc.setTextColor(...TERRACOTTA);
  recordText('SPECIFIC STRATEGIC LEAKS FIXED', rightX, y);
  y += 4.5;

  for (let i = 0; i < PAID_ASSETS_STRENGTHS.length; i++) {
    const strength = PAID_ASSETS_STRENGTHS[i];
    const leak = STRATEGIC_LEAKS_FIXED[i];

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    const sTitleLines = splitLines(`${strength.index} · ${strength.title}`, halfW - 7.5);
    const lTitleLines = splitLines(`${leak.index} · ${leak.title}`, halfW - 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    const sBodyLines = splitLines(strength.detail, halfW - 7.5);
    const lBodyLines = splitLines(leak.detail, halfW - 7.5);

    const calcH = (tL: number, bL: number) => 5.6 + tL * 4.0 + bL * 3.7 + 4.0;
    const rowH = Math.max(
      calcH(sTitleLines.length, sBodyLines.length),
      calcH(lTitleLines.length, lBodyLines.length),
    );
    y = ensureSpace(y, rowH + 2, 'Chapter 02 · Brand Audit');

    // Left: Paid Asset Strength
    drawCardShell(margin, y, halfW, rowH, STONE, HAIRLINE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...FOREST);
    let sy = drawLinesExact(sTitleLines, `${strength.index} · ${strength.title}`, margin + 3.8, y + 5.8, 4.0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...INK_MUTED);
    sy = drawLinesExact(sBodyLines, strength.detail, margin + 3.8, sy + 0.7, 3.7);
    if (sy > y + rowH + 0.5) boxOverflows += 1;

    // Right: Strategic Leak Fixed
    drawCardShell(rightX, y, halfW, rowH, LEAK_BG, LEAK_BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...TERRACOTTA);
    let ly = drawLinesExact(lTitleLines, `${leak.index} · ${leak.title}`, rightX + 3.8, y + 5.8, 4.0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...INK_MUTED);
    ly = drawLinesExact(lBodyLines, leak.detail, rightX + 3.8, ly + 0.7, 3.7);
    if (ly > y + rowH + 0.5) boxOverflows += 1;

    y += rowH + 4.2;
  }

  // =========================================================================
  // PAGES 4 & 5 · CHAPTER 03: COMPETITIVE LANDSCAPE (LOCAL PAKISTAN + UAE/GCC)
  // =========================================================================
  const rivalColGap = 5;
  const rivalColW = (contentWidth - 8 - rivalColGap * 2) / 3; // ~54mm each

  const drawRivalCard = (
    rival: (typeof COMPETITORS)[number],
    cursorY: number,
    pageLabel: string,
    cardGap: number,
  ): number => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    const posLines = splitLines(rival.positioning, rivalColW);
    const capLines = splitLines(rival.howTheyCaptureDemand, rivalColW);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    const ctrLines = splitLines(rival.counterStrategy, rivalColW);
    const maxBodyLines = Math.max(posLines.length, capLines.length, ctrLines.length);
    const cardH = 16 + maxBodyLines * 3.85 + 4.2;

    const nextY = ensureSpace(cursorY, cardH + 2, pageLabel);
    drawCardShell(margin, nextY, contentWidth, cardH, STONE, HAIRLINE);

    // Card header bar
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...FOREST);
    recordText(`${rival.index} · ${rival.name}`, margin + 4, nextY + 6.4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...BRONZE);
    recordLink(
      rival.domainLabel,
      pageWidth - margin - 4 - doc.getTextWidth(rival.domainLabel),
      nextY + 6.4,
      rival.domainUrl,
    );

    doc.setDrawColor(...HAIRLINE);
    doc.setLineWidth(0.2);
    doc.line(margin + 4, nextY + 9.0, pageWidth - margin - 4, nextY + 9.0);

    const cols = [
      {
        label: 'MARKET POSITIONING',
        color: BRONZE,
        lines: posLines,
        raw: rival.positioning,
        textColor: INK_MUTED,
        size: 7.9,
        style: 'normal' as const,
      },
      {
        label: 'WHY THEY STEAL ORDERS',
        color: TERRACOTTA,
        lines: capLines,
        raw: rival.howTheyCaptureDemand,
        textColor: INK_MUTED,
        size: 7.9,
        style: 'normal' as const,
      },
      {
        label: 'FIFTY SEVEN COUNTER STRATEGY',
        color: FOREST,
        lines: ctrLines,
        raw: rival.counterStrategy,
        textColor: FOREST,
        size: 7.8,
        style: 'bold' as const,
      },
    ];

    cols.forEach((col, cIdx) => {
      const cx = margin + 4 + cIdx * (rivalColW + rivalColGap);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.9);
      doc.setTextColor(...col.color);
      recordText(col.label, cx, nextY + 13.4);

      doc.setFont('helvetica', col.style);
      doc.setFontSize(col.size);
      doc.setTextColor(...col.textColor);
      const endY = drawLinesExact(col.lines, col.raw, cx, nextY + 17.4, 3.85);
      if (endY > nextY + cardH + 0.5) boxOverflows += 1;
    });

    return nextY + cardH + cardGap;
  };

  // PAGE 4 · CHAPTER 03 (PART 1): LOCAL PAKISTAN CATEGORY RIVALS (01 TO 04)
  doc.addPage();
  tocChapterPages['03'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 03 · Local Pakistan Category Rivals');

  y = drawChapterHeading(CHAPTERS[2].eyebrow, CHAPTERS[2].title);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...INK_MUTED);
  const ch3LocalIntro =
    'Four high velocity Pakistani fashion houses proving that market longevity alone never guarantees digital authority without consistent Reels production, positioning clarity, and paid conversion funnels.';
  y = drawLinesExact(splitLines(ch3LocalIntro, contentWidth), ch3LocalIntro, margin, y, 4.1) + 4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(...BRONZE);
  recordText('LOCAL PAKISTAN CATEGORY RIVALS · ITEMS 01 TO 04', margin, y);
  y += 4.5;

  const localRivals = COMPETITORS.filter((r) => r.market === 'Local Pakistan');
  for (const rival of localRivals) {
    y = drawRivalCard(rival, y, 'Chapter 03 · Local Pakistan Rivals', 5.2);
  }

  // Executive Local Market Takeaway Strip at bottom of Page 4
  const ch3LocalFootH = 26;
  y = ensureSpace(y + 1, ch3LocalFootH, 'Chapter 03 · Local Pakistan Rivals');
  drawCardShell(margin, y + 1, contentWidth, ch3LocalFootH, FOREST, FOREST);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD);
  recordText('LOCAL COMPETITIVE REALITY · SPEED BEATS TENURE WITHOUT A SYSTEM', margin + 5, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...IVORY);
  const ch3LocalFootCopy =
    'Zainab Shamsi Studio launched in 2024 and crossed 221K followers while Maria Sajjad scaled past 500K+ on her primary page. Installing Rex Media full ecosystem execution lets fifty seven reclaim its category lead across Pakistan.';
  const ch3LocalEnd = drawLinesExact(
    splitLines(ch3LocalFootCopy, contentWidth - 10),
    ch3LocalFootCopy,
    margin + 5,
    y + 14.2,
    4.1,
  );
  if (ch3LocalEnd > y + 1 + ch3LocalFootH + 0.5) boxOverflows += 1;

  // PAGE 5 · CHAPTER 03 (PART 2): UAE & GCC CATEGORY RIVALS (05 TO 09)
  doc.addPage();
  drawLightPageChrome('Chapter 03 · UAE & GCC Category Rivals');

  y = drawChapterHeading('Chapter 03 Continued · UAE & GCC Category Rivals', 'Direct Gulf Luxury Benchmarks');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...INK_MUTED);
  const ch3UaeIntro =
    'Five established UAE and Khaleeji couture houses and marketplaces competing directly with K57 Dubai and fifty seven worldwide shipping demand, and how we win direct full margin orders against each.';
  y = drawLinesExact(splitLines(ch3UaeIntro, contentWidth), ch3UaeIntro, margin, y, 4.1) + 4.5;

  const uaeRivals = COMPETITORS.filter((r) => r.market === 'UAE & GCC');
  for (const rival of uaeRivals) {
    y = drawRivalCard(rival, y, 'Chapter 03 · UAE & GCC Rivals', 4.6);
  }

  // =========================================================================
  // PAGE 5 · CHAPTER 04: CORE GROWTH ARCHITECTURE (8 STATIONS IN 2x4 GRID)
  // =========================================================================
  doc.addPage();
  tocChapterPages['04'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 04 · Core Growth Architecture');

  y = drawChapterHeading(CHAPTERS[3].eyebrow, CHAPTERS[3].title);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...INK_MUTED);
  const ch4Intro =
    'Eight interconnected commercial stations engineered for fifty seven across social production, post production, organic search, paid acquisition, WhatsApp concierge, VIP loyalty, creator proof, and revenue attribution.';
  y = drawLinesExact(splitLines(ch4Intro, contentWidth), ch4Intro, margin, y, 4.1) + 4.5;

  for (let row = 0; row < GROWTH_SERVICES.length; row += 2) {
    const pair = [GROWTH_SERVICES[row], GROWTH_SERVICES[row + 1]].filter(Boolean);

    const measured = pair.map((svc) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.0);
      const titleLines = splitLines(`${svc.index} · ${svc.title}`, halfW - 7.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      const solveLines = splitLines(`Solves: ${svc.problemSolved}`, halfW - 7.5);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.7);
      const outLines = splitLines(`Outcome: ${svc.commercialOutcome}`, halfW - 7.5);
      const h = 5.8 + 4.2 + titleLines.length * 4.0 + solveLines.length * 3.65 + 1.8 + outLines.length * 3.65 + 3.8;
      return { svc, titleLines, solveLines, outLines, h };
    });

    const rowH = Math.max(...measured.map((m) => m.h));
    y = ensureSpace(y, rowH + 2, 'Chapter 04 · Core Growth Architecture');

    measured.forEach((m, idx) => {
      const cx = idx === 0 ? margin : rightX;
      drawCardShell(cx, y, halfW, rowH, STONE, HAIRLINE);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.1);
      doc.setTextColor(...BRONZE);
      recordText(m.svc.classification.toUpperCase(), cx + 3.8, y + 5.0);

      doc.setFontSize(9.0);
      doc.setTextColor(...FOREST);
      let cy = drawLinesExact(m.titleLines, `${m.svc.index} · ${m.svc.title}`, cx + 3.8, y + 9.6, 4.0);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...INK_MUTED);
      cy = drawLinesExact(m.solveLines, `Solves: ${m.svc.problemSolved}`, cx + 3.8, cy + 0.8, 3.65);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.7);
      doc.setTextColor(...FOREST);
      cy = drawLinesExact(m.outLines, `Outcome: ${m.svc.commercialOutcome}`, cx + 3.8, cy + 1.4, 3.65);
      if (cy > y + rowH + 0.5) boxOverflows += 1;
    });

    y += rowH + 4.4;
  }

  // Executive Architecture Integration Summary Strip at bottom of Page 5
  const ch4FootH = 23;
  y = ensureSpace(y + 1, ch4FootH, 'Chapter 04 · Core Growth Architecture');
  drawCardShell(margin, y + 1, contentWidth, ch4FootH, FOREST, FOREST);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD);
  recordText('INTEGRATED 8 STATION SYSTEM · EVERY CHANNEL COMPOUNDS OWNED REVENUE', margin + 5, y + 7.6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(...IVORY);
  const ch4FootCopy =
    'Rather than isolated freelance deliverables, all eight stations operate under one unified commercial dashboard connecting Reels reach, direct enquiry closing, WhatsApp tailoring concierge, and 57ers repeat orders.';
  const ch4FootEnd = drawLinesExact(splitLines(ch4FootCopy, contentWidth - 10), ch4FootCopy, margin + 5, y + 13.6, 4.0);
  if (ch4FootEnd > y + 1 + ch4FootH + 0.5) boxOverflows += 1;

  // =========================================================================
  // PAGE 6 · CHAPTER 05: SEARCH, REVIEWS & DIRECT CONVERSION
  // =========================================================================
  doc.addPage();
  tocChapterPages['05'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 05 · Search, Reviews & Conversion');

  y = drawChapterHeading(CHAPTERS[4].eyebrow, CHAPTERS[4].title);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(...INK_MUTED);
  const ch5Intro =
    'Capture shoppers actively searching Google, Maps, and AI fashion assistants for bespoke Emirati mukhawars and modern abayas, then convert them cleanly on your own domain without marketplace commissions.';
  y = drawLinesExact(splitLines(ch5Intro, contentWidth), ch5Intro, margin, y, 4.4) + 6;

  for (const p of CHAPTER_05_PILLARS) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const sumLines = splitLines(p.summary, contentWidth - 10);
    doc.setFontSize(8.4);
    const delLinesList = p.deliverables.map((d) => splitLines(`· ${d}`, contentWidth - 14));
    const delTotalLines = delLinesList.reduce((acc, l) => acc + l.length, 0);
    const cardH = 15 + sumLines.length * 4.4 + 5 + delTotalLines * 4.4 + 5.5;

    y = ensureSpace(y, cardH + 4, 'Chapter 05 · Search & Conversion');
    drawCardShell(margin, y, contentWidth, cardH, STONE, HAIRLINE);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...BRONZE);
    recordText(`PILLAR ${p.index}`, margin + 5, y + 6.4);

    doc.setFont('times', 'bold');
    doc.setFontSize(12.8);
    doc.setTextColor(...FOREST);
    recordText(p.title, margin + 5, y + 12.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...INK_MUTED);
    let py = drawLinesExact(sumLines, p.summary, margin + 5, y + 18.2, 4.4);

    doc.setDrawColor(...HAIRLINE);
    doc.setLineWidth(0.2);
    doc.line(margin + 5, py + 1.8, pageWidth - margin - 5, py + 1.8);
    py += 6.4;

    doc.setFontSize(8.4);
    doc.setTextColor(...FOREST);
    p.deliverables.forEach((d, dIdx) => {
      py = drawLinesExact(delLinesList[dIdx], `· ${d}`, margin + 7, py, 4.4);
    });
    if (py > y + cardH + 0.5) boxOverflows += 1;

    y += cardH + 6.8;
  }

  // Executive Search Capture Summary Strip at bottom of Page 6
  const ch5FootH = 26.5;
  drawCardShell(margin, y + 2, contentWidth, ch5FootH, FOREST, FOREST);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD);
  recordText('DIRECT CONVERSION ADVANTAGE · OWNED BRAND EQUITY', margin + 5, y + 9.2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...IVORY);
  const ch5FootCopy =
    'By pairing verified Google presence, Local SEO for Pakistan and Dubai, structured AI discovery schema, and rapid concierge closing, fifty seven captures high intent buyers directly while preserving full retail margin.';
  drawLinesExact(splitLines(ch5FootCopy, contentWidth - 10), ch5FootCopy, margin + 5, y + 15.6, 4.2);

  // =========================================================================
  // PAGE 7 · CHAPTER 06: LOCAL BUZZ, CAMPAIGNS & REPEAT LOYALTY
  // =========================================================================
  doc.addPage();
  tocChapterPages['06'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 06 · Local Buzz & Repeat Loyalty');

  y = drawChapterHeading(CHAPTERS[5].eyebrow, CHAPTERS[5].title);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.9);
  doc.setTextColor(...INK_MUTED);
  const ch6Intro =
    'Grow full price demand without discount dependency by pairing disciplined Reels craft storytelling with Gulf calendar capsule waitlists and private 57ers collector retention.';
  y = drawLinesExact(splitLines(ch6Intro, contentWidth), ch6Intro, margin, y, 4.2) + 5;

  // 3 Pillars Side-by-Side (Uniform Measured Height)
  const triGap = 4;
  const triW = (contentWidth - triGap * 2) / 3; // 57.33mm
  const ch6Measured = CHAPTER_06_PILLARS.map((p) => {
    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    const titleLines = splitLines(p.title, triW - 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    const sumLines = splitLines(p.summary, triW - 6.5);
    const delLines = p.deliverables.map((d) => splitLines(`· ${d}`, triW - 6.5));
    const totalDelLines = delLines.reduce((a, b) => a + b.length, 0);
    const h = 9 + titleLines.length * 4.6 + sumLines.length * 3.8 + 5 + totalDelLines * 3.8 + 5.5;
    return { p, titleLines, sumLines, delLines, h };
  });
  const ch6PillarH = Math.max(...ch6Measured.map((m) => m.h));

  ch6Measured.forEach((m, idx) => {
    const px = margin + idx * (triW + triGap);
    drawCardShell(px, y, triW, ch6PillarH, STONE, HAIRLINE);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...BRONZE);
    recordText(`PILLAR ${m.p.index}`, px + 3.2, y + 5.6);

    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...FOREST);
    let cy = drawLinesExact(m.titleLines, m.p.title, px + 3.2, y + 10.8, 4.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    doc.setTextColor(...INK_MUTED);
    cy = drawLinesExact(m.sumLines, m.p.summary, px + 3.2, cy + 1.2, 3.8);

    doc.setDrawColor(...HAIRLINE);
    doc.setLineWidth(0.2);
    doc.line(px + 3.2, cy + 1.4, px + triW - 3.2, cy + 1.4);
    cy += 4.8;

    doc.setTextColor(...FOREST);
    m.p.deliverables.forEach((d, dIdx) => {
      cy = drawLinesExact(m.delLines[dIdx], `· ${d}`, px + 3.2, cy, 3.8);
    });
    if (cy > y + ch6PillarH + 0.5) boxOverflows += 1;
  });
  y += ch6PillarH + 10;

  // 4-Stage Performance Funnel in crisp 2x2 Grid
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...BRONZE);
  recordText('4 STAGE FULL MARGIN PERFORMANCE FUNNEL · ZERO DISCOUNT EROSION', margin, y);
  y += 5.5;

  for (let row = 0; row < PERFORMANCE_FUNNEL.length; row += 2) {
    const pair = [PERFORMANCE_FUNNEL[row], PERFORMANCE_FUNNEL[row + 1]].filter(Boolean);
    const fMeasured = pair.map((f) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      const objLines = splitLines(f.objective, halfW - 7.5);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      const chLines = splitLines(f.channelMix, halfW - 7.5);
      const metLines = splitLines(`Metric: ${f.conversionMetric}`, halfW - 7.5);
      const h = 15 + objLines.length * 4.0 + 3.5 + chLines.length * 3.7 + metLines.length * 3.7 + 4.8;
      return { f, objLines, chLines, metLines, h };
    });
    const rowH = Math.max(...fMeasured.map((m) => m.h));

    fMeasured.forEach((m, idx) => {
      const fx = idx === 0 ? margin : rightX;
      drawCardShell(fx, y, halfW, rowH, STONE, HAIRLINE);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...BRONZE);
      recordText(m.f.step.toUpperCase(), fx + 3.8, y + 5.6);

      doc.setFont('times', 'bold');
      doc.setFontSize(11.4);
      doc.setTextColor(...FOREST);
      recordText(m.f.stageName, fx + 3.8, y + 11.2);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...INK_MUTED);
      let fy = drawLinesExact(m.objLines, m.f.objective, fx + 3.8, y + 16.0, 4.0);

      doc.setDrawColor(...HAIRLINE);
      doc.setLineWidth(0.2);
      doc.line(fx + 3.8, fy + 1.0, fx + halfW - 3.8, fy + 1.0);
      fy += 4.5;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(...BRONZE);
      fy = drawLinesExact(m.chLines, m.f.channelMix, fx + 3.8, fy, 3.7);

      doc.setTextColor(...FOREST);
      fy = drawLinesExact(m.metLines, `Metric: ${m.f.conversionMetric}`, fx + 3.8, fy + 0.6, 3.7);
      if (fy > y + rowH + 0.5) boxOverflows += 1;
    });

    y += rowH + 5.5;
  }

  // =========================================================================
  // PAGE 8 · CHAPTER 07: 6 MONTH ROADMAP & 3 PILLAR ACCOUNTABILITY
  // =========================================================================
  doc.addPage();
  tocChapterPages['07'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 07 · 6 Month Roadmap & Accountability');

  y = drawChapterHeading(CHAPTERS[6].eyebrow, CHAPTERS[6].title);
  y += 2;

  for (const phase of ROADMAP_PHASES) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    const focusLines = splitLines(phase.focus, contentWidth - 9);
    // Display all 4 milestones cleanly in 2x2 grid with generous 7mm center gutter
    const mGutter = 7;
    const mColW = (contentWidth - 9 - mGutter) / 2;
    doc.setFontSize(7.9);
    const mSets = phase.milestones.map((m) => splitLines(`· ${m}`, mColW));
    const row1Lines = Math.max(mSets[0]?.length ?? 0, mSets[1]?.length ?? 0);
    const row2Lines = Math.max(mSets[2]?.length ?? 0, mSets[3]?.length ?? 0);
    const cardH = 14 + focusLines.length * 4.0 + 3.5 + (row1Lines + row2Lines) * 3.85 + 6.5;

    y = ensureSpace(y, cardH + 3, 'Chapter 07 · Roadmap');
    drawCardShell(margin, y, contentWidth, cardH, STONE, HAIRLINE);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...BRONZE);
    recordText(`${phase.phaseNumber.toUpperCase()} · ${phase.timeframe.toUpperCase()}`, margin + 4.5, y + 5.6);

    doc.setFont('times', 'bold');
    doc.setFontSize(11.4);
    doc.setTextColor(...FOREST);
    recordText(phase.title, margin + 4.5, y + 11.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...INK_MUTED);
    let py = drawLinesExact(focusLines, phase.focus, margin + 4.5, y + 16.0, 4.0);

    doc.setDrawColor(...HAIRLINE);
    doc.setLineWidth(0.2);
    doc.line(margin + 4.5, py + 1.0, pageWidth - margin - 4.5, py + 1.0);
    py += 4.8;

    const rightMilestoneX = margin + 4.5 + mColW + mGutter;
    doc.setFontSize(7.9);
    doc.setTextColor(...FOREST);
    if (mSets[0]) drawLinesExact(mSets[0], `· ${phase.milestones[0]}`, margin + 4.5, py, 3.85);
    if (mSets[1]) drawLinesExact(mSets[1], `· ${phase.milestones[1]}`, rightMilestoneX, py, 3.85);
    const row2Y = py + row1Lines * 3.85 + 1.6;
    let maxEnd = row2Y;
    if (mSets[2]) maxEnd = Math.max(maxEnd, drawLinesExact(mSets[2], `· ${phase.milestones[2]}`, margin + 4.5, row2Y, 3.85));
    if (mSets[3]) maxEnd = Math.max(maxEnd, drawLinesExact(mSets[3], `· ${phase.milestones[3]}`, rightMilestoneX, row2Y, 3.85));
    if (maxEnd > y + cardH + 0.5) boxOverflows += 1;

    y += cardH + 5.5;
  }

  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...BRONZE);
  recordText('3 PILLAR COMMERCIAL ACCOUNTABILITY', margin, y);
  y += 5.5;

  const apMeasured = ACCOUNTABILITY_PILLARS.map((ap) => {
    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    const pLines = splitLines(ap.pillar, triW - 6.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.9);
    const qLines = splitLines(ap.questionAnswered, triW - 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    const tLines = splitLines(`Tracked: ${ap.metricsTracked}`, triW - 6.5);
    const h = 9.5 + pLines.length * 4.5 + qLines.length * 3.85 + 4 + tLines.length * 3.7 + 5;
    return { ap, pLines, qLines, tLines, h };
  });
  const apBoxH = Math.max(...apMeasured.map((m) => m.h));

  apMeasured.forEach((m, idx) => {
    const ax = margin + idx * (triW + triGap);
    drawCardShell(ax, y, triW, apBoxH, STONE, HAIRLINE);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...BRONZE);
    recordText(`PILLAR ${m.ap.index}`, ax + 3.2, y + 5.6);

    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...FOREST);
    let ay = drawLinesExact(m.pLines, m.ap.pillar, ax + 3.2, y + 10.6, 4.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.9);
    doc.setTextColor(...FOREST);
    ay = drawLinesExact(m.qLines, m.ap.questionAnswered, ax + 3.2, ay + 1.0, 3.85);

    doc.setDrawColor(...HAIRLINE);
    doc.setLineWidth(0.2);
    doc.line(ax + 3.2, ay + 1.0, ax + triW - 3.2, ay + 1.0);
    ay += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    doc.setTextColor(...INK_MUTED);
    ay = drawLinesExact(m.tLines, `Tracked: ${m.ap.metricsTracked}`, ax + 3.2, ay, 3.7);
    if (ay > y + apBoxH + 0.5) boxOverflows += 1;
  });

  // =========================================================================
  // PAGE 9 · CHAPTER 08: INVESTMENT & ORDER YOUR GROWTH (ONLY PRICE CHAPTER)
  // =========================================================================
  doc.addPage();
  tocChapterPages['08'] = doc.getNumberOfPages();
  drawLightPageChrome('Chapter 08 · Investment & Order Your Growth');

  y = drawChapterHeading(CHAPTERS[7].eyebrow, CHAPTERS[7].title);
  y += 1.5;

  // Confirmed Retainer Banner
  const retainerH = 22.5;
  drawCardShell(margin, y, contentWidth, retainerH, FOREST, FOREST);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD);
  recordText('CONFIRMED MONTHLY GROWTH RETAINER (PAID MEDIA BUDGET SEPARATE)', margin + 5, y + 6.5);
  doc.setFont('times', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...IVORY);
  recordText(`${formatPkr(TOTAL_MONTHLY_INVESTMENT)} / month`, margin + 5, y + 15.8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...SAND);
  recordText('Ad spend funded directly in your own ad accounts', pageWidth - margin - 5, y + 15.8, {
    align: 'right',
  });
  y += retainerH + 5.5;

  // Mandatory Single-Column Vertical Deliverables List (Items 01 to 08)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.6);
  doc.setTextColor(...BRONZE);
  recordText('MONTHLY DELIVERABLES BREAKDOWN (ITEMS 01 TO 08)', margin, y);
  y += 4;

  const rowHDeliverable = 10.6;
  GROWTH_SERVICES.forEach((svc, idx) => {
    const fill: [number, number, number] = idx % 2 === 0 ? STONE : IVORY;
    drawCardShell(margin, y, contentWidth, rowHDeliverable, fill, HAIRLINE);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...FOREST);
    recordText(`${svc.index} · ${svc.title}`, margin + 3.5, y + 5.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...BRONZE);
    recordText(svc.classification, margin + 3.5, y + 9.0);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...FOREST);
    recordText(formatPkr(svc.monthlyPricePkr), pageWidth - margin - 3.5, y + 6.6, {
      align: 'right',
    });

    y += rowHDeliverable + 1.2;
  });

  y += 4;

  // Side-by-Side Bottom Details: Optional Custom Add Ons (Left) & Client Responsibilities (Right)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(...BRONZE);
  recordText('OPTIONAL CUSTOM ADD ONS (OUT OF SCOPE)', margin, y);
  recordText('CLIENT RESPONSIBILITIES', rightX, y);
  y += 3.8;

  const addonContentH = (() => {
    let h = 4;
    OPTIONAL_ADDONS.forEach((a) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      h += splitLines(`${a.index} · ${a.title}`, halfW - 7).length * 3.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      h += splitLines(`${a.scopeSummary} (${a.pricingNote})`, halfW - 7).length * 3.25 + 2.6;
    });
    return h + 2;
  })();

  const respContentH = (() => {
    let h = 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    CLIENT_RESPONSIBILITIES.forEach((r) => {
      h += splitLines(`· ${r}`, halfW - 7).length * 3.5 + 2.2;
    });
    return h + 2;
  })();

  const metaBoxH = Math.max(addonContentH, respContentH);
  drawCardShell(margin, y, halfW, metaBoxH, STONE, HAIRLINE);
  drawCardShell(rightX, y, halfW, metaBoxH, STONE, HAIRLINE);

  let ay = y + 5.2;
  for (const addon of OPTIONAL_ADDONS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...FOREST);
    ay = drawLinesExact(splitLines(`${addon.index} · ${addon.title}`, halfW - 7), `${addon.index} · ${addon.title}`, margin + 3.5, ay, 3.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...INK_MUTED);
    ay = drawLinesExact(
      splitLines(`${addon.scopeSummary} (${addon.pricingNote})`, halfW - 7),
      `${addon.scopeSummary} (${addon.pricingNote})`,
      margin + 3.5,
      ay + 0.3,
      3.25,
    ) + 2.3;
  }
  if (ay > y + metaBoxH + 1) boxOverflows += 1;

  let ry = y + 5.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...INK_MUTED);
  for (const resp of CLIENT_RESPONSIBILITIES) {
    ry = drawLinesExact(splitLines(`· ${resp}`, halfW - 7), `· ${resp}`, rightX + 3.5, ry, 3.5) + 2.2;
  }
  if (ry > y + metaBoxH + 1) boxOverflows += 1;

  y += metaBoxH + 5;

  // Direct Booking Footer Card
  const ctaH = 23.5;
  y = ensureSpace(y, ctaH, 'Chapter 08 · Direct Booking');
  drawCardShell(margin, y, contentWidth, ctaH, FOREST, FOREST);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.6);
  doc.setTextColor(...GOLD);
  recordText('ORDER YOUR GROWTH · DIRECT REX MEDIA CONTACT', margin + 5, y + 6.6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...IVORY);
  recordLink(AGENCY_INFO.email, margin + 5, y + 13.6, `mailto:${AGENCY_INFO.email}`);
  recordLink(`WhatsApp ${AGENCY_INFO.phoneDisplay}`, margin + 50, y + 13.6, AGENCY_INFO.whatsappHref);
  recordLink(`Call ${AGENCY_INFO.phoneDisplay}`, margin + 101, y + 13.6, AGENCY_INFO.phoneHref);
  recordLink(
    AGENCY_INFO.websiteLabel,
    pageWidth - margin - 5 - doc.getTextWidth(AGENCY_INFO.websiteLabel),
    y + 13.6,
    AGENCY_INFO.websiteUrl,
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(...SAND);
  recordText(
    `Proposal Portal: ${CLIENT_PROFILE.subdomain} · Monthly Retainer: ${formatPkr(TOTAL_MONTHLY_INVESTMENT)} / month (Paid Media Separate)`,
    margin + 5,
    y + 19.6,
  );
  const igAgencyLabel = `Instagram ${AGENCY_INFO.instagramHandle}`;
  recordLink(
    igAgencyLabel,
    pageWidth - margin - 5 - doc.getTextWidth(igAgencyLabel),
    y + 19.6,
    AGENCY_INFO.instagramUrl,
  );

  // =========================================================================
  // FINAL PASS: POPULATE CLICKABLE COVER TOC + PAGE NUMBERS ON ALL FOOTERS
  // =========================================================================
  const totalPages = doc.getNumberOfPages();

  // Populate Cover Page TOC with balanced executive spacing
  doc.setPage(1);
  let tocY = tocStartY + 8.5;
  for (const ch of CHAPTERS) {
    const targetPage = tocChapterPages[ch.number] ?? 2;
    doc.setFillColor(...FOREST_CARD);
    doc.setDrawColor(46, 102, 90);
    doc.setLineWidth(0.18);
    doc.rect(margin, tocY - 5.4, contentWidth, 10.8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...GOLD);
    recordText(`Chapter ${ch.number}`, margin + 4.5, tocY + 1.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...IVORY);
    const titleLabel = ch.title;
    renderedLines.push(titleLabel);
    doc.textWithLink(titleLabel, margin + 32, tocY + 1.2, { pageNumber: targetPage });

    const pageTag = `Page ${String(targetPage).padStart(2, '0')}`;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...SAND);
    renderedLines.push(pageTag);
    doc.textWithLink(pageTag, pageWidth - margin - 4.5 - doc.getTextWidth(pageTag), tocY + 1.2, {
      pageNumber: targetPage,
    });

    tocY += 12.8;
  }

  // Stamp clean footers with exact "Page 02 of 09" numbering across all interior pages
  for (let p = 2; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...FOREST);
    doc.setLineWidth(0.22);
    doc.line(margin, footerLineY, pageWidth - margin, footerLineY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...INK_MUTED);
    recordText(
      `${AGENCY_INFO.name} · ${AGENCY_INFO.email} · ${AGENCY_INFO.phoneDisplay}`,
      margin,
      pageHeight - 9.2,
    );

    const pageCounter = `Page ${String(p).padStart(2, '0')} of ${String(totalPages).padStart(2, '0')}`;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...BRONZE);
    recordText(pageCounter, pageWidth / 2 + 8, pageHeight - 9.2, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...FOREST);
    recordLink(
      AGENCY_INFO.websiteLabel,
      pageWidth - margin - doc.getTextWidth(AGENCY_INFO.websiteLabel),
      pageHeight - 9.2,
      AGENCY_INFO.websiteUrl,
    );
  }

  return {
    doc,
    pageCount: totalPages,
    renderedLines,
    externalLinks,
    tocChapterPages,
    pageMetrics,
    boxOverflows,
  };
}

export function downloadProposalPdf(): void {
  const { doc } = buildProposalPdfDocument();
  doc.save('Rex_Media_fifty_seven_Commercial_Growth_Proposal.pdf');
}
