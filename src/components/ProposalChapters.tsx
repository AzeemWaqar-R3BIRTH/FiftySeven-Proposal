import React from 'react';
import {
  ExternalLink,
  MapPin,
  Instagram,
  Globe,
  FileDown,
  MessageSquare,
  Phone,
  Mail,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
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
import { GrowthArchitecture3D } from './GrowthArchitecture3D';
import { RexMediaLogo } from './RexMediaLogo';

interface ProposalChaptersProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenBooking: () => void;
  onDownloadPdf: () => void;
  onReplayEntrance: () => void;
}

export const ProposalChapters: React.FC<ProposalChaptersProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenBooking,
  onDownloadPdf,
  onReplayEntrance,
}) => {
  return (
    <main className="w-full overflow-x-clip">
      {/* =================================================================== */}
      {/* CHAPTER 01 · THE URGENT WAKE UP (Ivory #FAF8F4 · ZERO PRICING)      */}
      {/* =================================================================== */}
      <section
        id="chapter-01"
        data-cursor-theme="light"
        className="scroll-mt-20 border-b band-border bg-[#FAF8F4] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#7A522C]">
            {CHAPTERS[0].eyebrow}
          </p>

          <h1 className="font-display mt-4 max-w-4xl text-[26px] font-semibold leading-[1.15] tracking-tight text-[#093B32] sm:text-4xl lg:text-5xl">
            {CHAPTER_01_HOOK}
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#093B32]/80 sm:mt-6 sm:text-lg">
            {CHAPTER_01_SUBHOOK}
          </p>

          {/* Verified Client & Branch Snapshot Card */}
          <div className="mt-8 border band-border bg-[#F2EFE9] p-4 sm:mt-10 sm:p-8">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start lg:gap-6">
              <div className="max-w-2xl">
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.15em] text-[#7A522C] sm:text-xs sm:tracking-[0.16em]">
                  Verified Brand Audit Baseline · {CLIENT_PROFILE.displayWordmark}
                </p>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#093B32] sm:text-2xl">
                  {CLIENT_PROFILE.industry}
                </h2>
                <p className="mt-2 text-sm text-[#093B32]/80">
                  {CLIENT_PROFILE.positioning} · {CLIENT_PROFILE.cityAndDispatch}
                </p>
                <p className="mt-1 text-sm text-[#7A522C]">
                  Philosophy: &ldquo;{CLIENT_PROFILE.tagline}&rdquo; · {CLIENT_PROFILE.operatingCadence}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0 sm:gap-2.5">
                <a
                  href={CLIENT_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[#093B32]/25 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32] sm:min-h-[42px] sm:px-4"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#7A522C]" />
                  <span>{CLIENT_PROFILE.instagramHandle} Reels</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={CLIENT_PROFILE.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[#093B32]/25 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32] sm:min-h-[42px] sm:px-4"
                >
                  <Globe className="h-3.5 w-3.5 text-[#7A522C]" />
                  <span>{CLIENT_PROFILE.websiteLabel}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={CLIENT_PROFILE.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[#093B32]/25 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32] sm:min-h-[42px] sm:px-4"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#7A522C]" />
                  <span>Dubai Atelier Hub</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t band-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {CLIENT_PROFILE.verifiedAssets.map((asset, idx) => (
                <div key={asset} className="text-sm leading-relaxed text-[#093B32]/85">
                  <span className="font-mono-tabular mr-2 text-xs font-semibold text-[#7A522C]">
                    0{idx + 1}
                  </span>
                  {asset}
                </div>
              ))}
            </div>
          </div>

          {/* 4 Waiting Cost Cards + 4 Immediate Business Gains Cards */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
                What Waiting Costs You Every Day
              </p>
              <div className="mt-4 space-y-4">
                {WAITING_COSTS.map((card) => (
                  <article
                    key={card.index}
                    className="border border-[#9A3412]/20 bg-[#FBF6F1] p-5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-[#9A3412]">
                        {card.index} · {card.impactLabel}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-xl font-semibold text-[#9A3412]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#093B32]/85">
                      {card.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#093B32]">
                Immediate Business Gains
              </p>
              <div className="mt-4 space-y-4">
                {IMMEDIATE_GAINS.map((card) => (
                  <article
                    key={card.index}
                    className="border band-border bg-[#F2EFE9] p-5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-[#7A522C]">
                        {card.index} · {card.impactLabel}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-xl font-semibold text-[#093B32]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#093B32]/85">
                      {card.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 02 · BRAND AUDIT & THE REVENUE LEAK (Warm Stone #F2EFE9)    */}
      {/* =================================================================== */}
      <section
        id="chapter-02"
        data-cursor-theme="light"
        className="scroll-mt-20 border-b band-border bg-[#F2EFE9] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#7A522C]">
            {CHAPTERS[1].eyebrow}
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold text-[#093B32] sm:text-4xl">
            {CHAPTERS[1].title}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#093B32]/80">
            Active since 2018 with operations spanning Pakistan and K57 in Dubai, fifty seven already owns authentic couture craft. Yet with only 134 posts, zero conversion funnels, limited search visibility, and no paid ads, follower growth stalled at 15.7K while newer rivals passed 200K+.
          </p>

          {/* 2018 Origin vs. Niche Follower Trajectory Benchmark Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NICHE_FOLLOWER_BENCHMARKS.map((bm, idx) => {
              const isCurrentGap = idx === 0;
              return (
                <div
                  key={bm.index}
                  className={`border p-5 ${
                    isCurrentGap
                      ? 'border-[#9A3412]/30 bg-[#FBF6F1]'
                      : 'band-border bg-[#FAF8F4]'
                  }`}
                >
                  <p
                    className={`font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.14em] ${
                      isCurrentGap ? 'text-[#9A3412]' : 'text-[#7A522C]'
                    }`}
                  >
                    {bm.index}
                  </p>
                  <p
                    className={`font-display mt-1.5 text-2xl font-semibold ${
                      isCurrentGap ? 'text-[#9A3412]' : 'text-[#093B32]'
                    }`}
                  >
                    {bm.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#093B32]/80">
                    {bm.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
            <div className="border band-border bg-[#FAF8F4] p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#093B32]">
                Assets Already Paid For · Strengths to Protect
              </p>
              <div className="mt-6 divide-y divide-[#093B32]/12">
                {PAID_ASSETS_STRENGTHS.map((item) => (
                  <div key={item.index} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-lg font-semibold text-[#093B32]">
                      <span className="font-mono-tabular mr-2.5 text-xs text-[#7A522C]">
                        {item.index}
                      </span>
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#093B32]/80">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#9A3412]/25 bg-[#FBF6F1] p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
                Specific Strategic Leaks Fixed
              </p>
              <div className="mt-6 divide-y divide-[#9A3412]/15">
                {STRATEGIC_LEAKS_FIXED.map((item) => (
                  <div key={item.index} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-lg font-semibold text-[#9A3412]">
                      <span className="font-mono-tabular mr-2.5 text-xs text-[#9A3412]/80">
                        {item.index}
                      </span>
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#093B32]/85">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 03 · THE COMPETITIVE LANDSCAPE (Local Pakistan + UAE & GCC) */}
      {/* =================================================================== */}
      <section
        id="chapter-03"
        data-cursor-theme="light"
        className="scroll-mt-20 border-b band-border bg-[#FAF8F4] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#7A522C]">
            {CHAPTERS[2].eyebrow}
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold text-[#093B32] sm:text-4xl">
            {CHAPTERS[2].title}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#093B32]/80">
            Nine direct rivals across Pakistan and UAE luxury fashion competing for modest couture, pret, abaya, and mukhawar buyers today, and how fifty seven outperforms both local benchmarks and Gulf houses without eroding retail margins.
          </p>

          {(
            [
              {
                market: 'Local Pakistan' as const,
                eyebrow: 'Local Pakistan Category Rivals · Items 01 to 04',
                note: 'High velocity local designer houses proving how consistent Reels production, strong positioning, and performance marketing outpace older accounts.',
              },
              {
                market: 'UAE & GCC' as const,
                eyebrow: 'UAE & GCC Category Rivals · Items 05 to 09',
                note: 'Established Gulf couture houses and marketplaces competing directly with K57 Dubai and fifty seven worldwide shipping demand.',
              },
            ]
          ).map((group, gIdx) => {
            const groupRivals = COMPETITORS.filter((r) => r.market === group.market);
            return (
              <div key={group.market} className={gIdx === 0 ? 'mt-10' : 'mt-12'}>
                <div className="mb-4 flex flex-col justify-between gap-2 border-b band-border pb-3 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7A522C]">
                      {group.eyebrow}
                    </p>
                    <p className="mt-1 text-sm text-[#093B32]/75">{group.note}</p>
                  </div>
                  <span className="font-mono-tabular shrink-0 text-xs font-semibold text-[#093B32]">
                    {groupRivals.length} Tracked Rivals
                  </span>
                </div>

                <div className="space-y-4">
                  {groupRivals.map((rival) => (
                    <article
                      key={rival.index}
                      className="border band-border bg-[#F2EFE9] p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b band-border pb-3">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3 className="font-display text-xl font-semibold text-[#093B32]">
                            <span className="font-mono-tabular mr-3 text-xs text-[#7A522C]">
                              {rival.index}
                            </span>
                            {rival.name}
                          </h3>
                          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#7A522C]">
                            · {rival.market}
                          </span>
                        </div>
                        <a
                          href={rival.domainUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tabular text-xs text-[#7A522C] hover:text-[#093B32]"
                        >
                          <span>{rival.domainLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                        <div>
                          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#7A522C]">
                            Market Positioning
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#093B32]/85">
                            {rival.positioning}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#9A3412]">
                            Why They Steal Orders
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#093B32]/85">
                            {rival.howTheyCaptureDemand}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#093B32]">
                            fifty seven Counter Strategy
                          </p>
                          <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#093B32]">
                            {rival.counterStrategy}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 04 · CORE GROWTH ARCHITECTURE (Deep Forest #093B32 3D Stage)*/}
      {/* =================================================================== */}
      <section
        id="chapter-04"
        data-cursor-theme="dark"
        className="scroll-mt-20 border-b band-border-dark bg-[#093B32] px-4 py-12 text-[#FAF8F4] sm:px-6 sm:py-16 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#FFCA28]">
            {CHAPTERS[3].eyebrow}
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-2xl font-semibold text-[#FAF8F4] sm:text-4xl">
            {CHAPTERS[3].title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E5C6A0] sm:text-base">
            Explore the eight bespoke fashion growth stations arranged around the fifty seven Couture Atelier 2D Blueprint. Tap any station on the diagram or filter by growth pillar to inspect its full commercial role.
          </p>

          <div className="mt-8 sm:mt-10">
            <GrowthArchitecture3D
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
            />
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 05 · SEARCH, REVIEWS & DIRECT CONVERSION (Ivory #FAF8F4)    */}
      {/* =================================================================== */}
      <section
        id="chapter-05"
        data-cursor-theme="light"
        className="scroll-mt-20 border-b band-border bg-[#FAF8F4] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#7A522C]">
            {CHAPTERS[4].eyebrow}
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold text-[#093B32] sm:text-4xl">
            {CHAPTERS[4].title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#093B32]/80">
            Capture shoppers actively searching Google, Maps, and AI fashion assistants for bespoke Emirati mukhawars and modern abayas, then convert them on your own domain.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHAPTER_05_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col justify-between border band-border bg-[#F2EFE9] p-6"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#7A522C]">
                    Pillar {pillar.index}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#093B32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#093B32]/80">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t band-border pt-4 text-sm text-[#093B32]/90">
                  {pillar.deliverables.map((d) => (
                    <li key={d} className="leading-relaxed">
                      · {d}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 06 · LOCAL BUZZ, CAMPAIGNS & LOYALTY (Warm Stone #F2EFE9)   */}
      {/* =================================================================== */}
      <section
        id="chapter-06"
        data-cursor-theme="light"
        className="scroll-mt-20 border-b band-border bg-[#F2EFE9] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#7A522C]">
            {CHAPTERS[5].eyebrow}
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold text-[#093B32] sm:text-4xl">
            {CHAPTERS[5].title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#093B32]/80">
            Grow full price demand without discount dependency by pairing disciplined Reels craft storytelling with seasonal capsule waitlists and repeat 57ers loyalty.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHAPTER_06_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col justify-between border band-border bg-[#FAF8F4] p-6"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#7A522C]">
                    Pillar {pillar.index}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#093B32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#093B32]/80">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t band-border pt-4 text-sm text-[#093B32]/90">
                  {pillar.deliverables.map((d) => (
                    <li key={d} className="leading-relaxed">
                      · {d}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 4 Stage Performance Funnel */}
          <div className="mt-12 border band-border bg-[#FAF8F4] p-6 sm:p-8">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7A522C]">
              4 Stage Performance Funnel · Zero Discount Erosion
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PERFORMANCE_FUNNEL.map((stage) => (
                <div key={stage.step} className="border band-border bg-[#F2EFE9] p-5">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#7A522C]">
                    {stage.step}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-[#093B32]">
                    {stage.stageName}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#093B32]/85">
                    {stage.objective}
                  </p>
                  <p className="mt-4 border-t band-border pt-3 text-xs font-medium text-[#7A522C]">
                    {stage.channelMix}
                  </p>
                  <p className="mt-1 font-mono-tabular text-[11px] text-[#093B32]">
                    Metric: {stage.conversionMetric}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 07 · 6 MONTH ROADMAP & ACCOUNTABILITY (Ivory #FAF8F4)       */}
      {/* =================================================================== */}
      <section
        id="chapter-07"
        data-cursor-theme="light"
        className="scroll-mt-20 border-b band-border bg-[#FAF8F4] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#7A522C]">
            {CHAPTERS[6].eyebrow}
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold text-[#093B32] sm:text-4xl">
            {CHAPTERS[6].title}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ROADMAP_PHASES.map((phase) => (
              <article
                key={phase.phaseNumber}
                className="border band-border bg-[#F2EFE9] p-6"
              >
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A522C]">
                  {phase.phaseNumber} · {phase.timeframe}
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#093B32]">
                  {phase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#093B32]/80">
                  {phase.focus}
                </p>
                <ul className="mt-5 space-y-2.5 border-t band-border pt-4 text-sm text-[#093B32]/90">
                  {phase.milestones.map((m) => (
                    <li key={m} className="leading-relaxed">
                      · {m}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 3 Pillar Commercial Accountability */}
          <div className="mt-12 border band-border bg-[#F2EFE9] p-6 sm:p-8">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7A522C]">
              3 Pillar Commercial Accountability
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ACCOUNTABILITY_PILLARS.map((ap) => (
                <div key={ap.index} className="border band-border bg-[#FAF8F4] p-5">
                  <span className="font-mono-tabular text-xs font-semibold text-[#7A522C]">
                    Pillar {ap.index}
                  </span>
                  <h3 className="font-display mt-1.5 text-xl font-semibold text-[#093B32]">
                    {ap.pillar}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#093B32]">
                    {ap.questionAnswered}
                  </p>
                  <p className="mt-3 border-t band-border pt-3 text-xs leading-relaxed text-[#093B32]/75">
                    Tracked: {ap.metricsTracked}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 08 · INVESTMENT & ORDER YOUR GROWTH (ONLY PRICE SECTION)    */}
      {/* =================================================================== */}
      <section
        id="chapter-08"
        data-cursor-theme="light"
        className="scroll-mt-20 border-b band-border bg-[#F2EFE9] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1040px]">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#7A522C]">
            {CHAPTERS[7].eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[#093B32] sm:text-4xl">
            {CHAPTERS[7].title}
          </h2>

          {/* Dark #093B32 Confirmed Retainer Banner */}
          <div
            data-cursor-theme="dark"
            className="mt-8 border border-[#E5C6A0]/30 bg-[#093B32] p-5 text-[#FAF8F4] sm:p-8"
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end sm:gap-6">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#FFCA28]">
                  Confirmed Monthly Growth Retainer
                </p>
                <p className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#FAF8F4] sm:text-5xl">
                  <span className="font-mono-tabular">{formatPkr(TOTAL_MONTHLY_INVESTMENT)}</span>{' '}
                  <span className="ml-1 text-base font-normal text-[#E5C6A0] sm:text-lg">per month</span>
                </p>
                <p className="mt-2 text-sm text-[#E5C6A0]">
                  Paid advertising media budget remains separate and funded directly in your own ad accounts.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-[46px] w-full items-center justify-center bg-[#FFCA28] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#093B32] transition-colors hover:bg-[#FAF8F4] sm:w-auto whitespace-nowrap shrink-0"
              >
                Order Your Growth
              </button>
            </div>
          </div>

          {/* Mandatory Single-Column Vertical Deliverables List (01..08) */}
          <div className="mt-10">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7A522C]">
              Monthly Deliverables Breakdown · Items 01 to 08
            </p>
            <div
              data-testid="single-column-deliverables"
              className="mt-4 flex flex-col divide-y divide-[#093B32]/14 border band-border bg-[#FAF8F4]"
            >
              {GROWTH_SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="min-w-0 sm:pr-4">
                    <p className="font-mono-tabular text-xs uppercase tracking-[0.12em] text-[#7A522C]">
                      {svc.index} · {svc.classification}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-semibold text-[#093B32] sm:text-xl">
                      {svc.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#093B32]/80">
                      {svc.commercialOutcome}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span className="font-mono-tabular text-lg font-semibold text-[#093B32]">
                      {formatPkr(svc.monthlyPricePkr)}
                    </span>
                    <p className="text-xs text-[#7A522C]">monthly</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Optional Custom Add Ons */}
          <div className="mt-10 border band-border bg-[#FAF8F4] p-6">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7A522C]">
              Optional Custom Add Ons · Out of Scope
            </p>
            <div className="mt-4 divide-y divide-[#093B32]/12">
              {OPTIONAL_ADDONS.map((addon) => (
                <div
                  key={addon.index}
                  className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#093B32]">
                      <span className="font-mono-tabular mr-2.5 text-xs text-[#7A522C]">
                        {addon.index}
                      </span>
                      {addon.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#093B32]/80">{addon.scopeSummary}</p>
                  </div>
                  <span className="font-mono-tabular shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#7A522C]">
                    {addon.pricingNote}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Responsibilities */}
          <div className="mt-8 border band-border bg-[#FAF8F4] p-6">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7A522C]">
              Client Responsibilities for Smooth Execution
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#093B32]/85">
              {CLIENT_RESPONSIBILITIES.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>

          {/* Order Your Growth Booking Summary & Actions (NO Print Page button) */}
          <div
            data-cursor-theme="dark"
            className="mt-10 border border-[#E5C6A0]/30 bg-[#093B32] p-6 text-[#FAF8F4] sm:p-8"
          >
            <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#FFCA28]">
              Order Your Growth Booking Summary
            </p>
            <h3 className="font-display mt-2 text-2xl font-semibold text-[#FAF8F4]">
              Ready to launch {CLIENT_PROFILE.brandName}&rsquo;s commercial growth engine?
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#E5C6A0]">
              Choose your preferred channel to lock onboarding dates, or download the complete branded PDF proposal for internal review.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#FFCA28] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#093B32] transition-colors hover:bg-[#FAF8F4] sm:justify-start whitespace-nowrap"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>Open Email & Booking Options</span>
              </button>

              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#E5C6A0]/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] sm:justify-start whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#FFCA28]" />
                <span>WhatsApp {AGENCY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={AGENCY_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#E5C6A0]/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] sm:justify-start whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Call {AGENCY_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#FAF8F4]/50 bg-[#072E27] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] sm:justify-start whitespace-nowrap"
              >
                <FileDown className="h-4 w-4 shrink-0" />
                <span>Download Full Proposal PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* EDITORIAL FOOTER WITH REPLAY 3D ENTRANCE                            */}
      {/* =================================================================== */}
      <footer
        data-cursor-theme="dark"
        className="bg-[#093B32] px-4 py-12 text-[#FAF8F4] sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <RexMediaLogo
              initialSurface="dark"
              className="h-8 w-auto sm:h-9"
            />
            <p className="mt-3 text-sm text-[#E5C6A0]">
              Prepared exclusively for {CLIENT_PROFILE.brandName} · {CLIENT_PROFILE.subdomain}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#FAF8F4]/80 sm:gap-4">
              <a href={`mailto:${AGENCY_INFO.email}`} className="hover:text-[#FFCA28]">
                {AGENCY_INFO.email}
              </a>
              <span aria-hidden="true">·</span>
              <a href={AGENCY_INFO.phoneHref} className="font-mono-tabular hover:text-[#FFCA28]">
                {AGENCY_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={AGENCY_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFCA28]"
              >
                {AGENCY_INFO.websiteLabel}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={AGENCY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFCA28]"
              >
                {AGENCY_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReplayEntrance}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 border border-[#E5C6A0]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFCA28] transition-colors hover:border-[#FFCA28] hover:bg-[#FAF8F4] hover:text-[#093B32] sm:w-auto whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay 3D Entrance</span>
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
};
