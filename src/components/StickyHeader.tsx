import React, { useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { CHAPTERS, CLIENT_PROFILE } from '../data/proposalData';
import { RexMediaLogo } from './RexMediaLogo';

interface StickyHeaderProps {
  onDownloadPdf: () => void;
  onOpenBooking: () => void;
}

export const StickyHeader: React.FC<StickyHeaderProps> = ({
  onDownloadPdf,
  onOpenBooking,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigateToChapter = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      data-cursor-theme="light"
      className="sticky top-0 z-30 overflow-x-clip border-b band-border bg-[#FAF8F4]/95"
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:gap-8 lg:px-8">
        {/* Left Zone: Rex Media dark logo + vertical hairline + Client Brand Name */}
        <a
          href="#chapter-01"
          className="flex min-w-0 items-center gap-1.5 sm:gap-3"
          aria-label="Rex Media and fifty seven proposal top"
        >
          <RexMediaLogo
            initialSurface="light"
            className="h-[18px] w-auto shrink-0 sm:h-7"
          />
          <span className="h-3.5 w-px shrink-0 bg-[#093B32]/20 sm:h-5" aria-hidden="true" />
          <span className="font-display truncate text-[11px] font-semibold tracking-wide text-[#093B32] sm:text-base">
            {CLIENT_PROFILE.brandName}
          </span>
        </a>

        {/* Center Zone: Single-line Chapter nav links */}
        <nav
          aria-label="Proposal Chapters"
          className="hidden items-center gap-4 xl:flex"
        >
          {CHAPTERS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="whitespace-nowrap shrink-0 text-xs font-medium tracking-wide text-[#093B32]/75 transition-colors hover:text-[#093B32]"
            >
              {ch.shortNavLabel}
            </a>
          ))}
        </nav>

        {/* Right Zone: Direct PDF Download + Order Your Growth CTA + Mobile Drawer Toggle */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={onDownloadPdf}
            aria-label="Download Full Proposal PDF"
            className="inline-flex min-h-[38px] items-center gap-1 border border-[#093B32]/25 bg-transparent px-2 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#093B32] transition-colors hover:border-[#093B32] hover:bg-[#F2EFE9] whitespace-nowrap shrink-0 sm:min-h-[40px] sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs sm:tracking-[0.1em]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex min-h-[38px] items-center justify-center bg-[#093B32] px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FAF8F4] transition-colors hover:bg-[#7A522C] whitespace-nowrap shrink-0 sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.1em]"
          >
            <span className="sm:hidden">Order</span>
            <span className="hidden sm:inline">Order Your Growth</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close chapter navigation' : 'Open chapter navigation'}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[#093B32]/20 text-[#093B32] sm:min-h-[40px] sm:min-w-[40px] xl:hidden"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Down Chapter Drawer */}
      {drawerOpen && (
        <nav
          aria-label="Mobile Proposal Chapters"
          className="border-t band-border bg-[#FAF8F4] px-4 py-4 xl:hidden"
        >
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => navigateToChapter(ch.id)}
                className="flex min-h-[44px] items-center justify-between border border-[#093B32]/12 bg-[#F2EFE9]/60 px-4 py-2.5 text-left text-xs font-medium text-[#093B32] transition-colors hover:border-[#093B32]"
              >
                <span className="font-mono-tabular text-[#7A522C]">{ch.number}</span>
                <span className="ml-3 flex-1 truncate font-semibold">{ch.title}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
