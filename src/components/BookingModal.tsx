import React, { useEffect, useMemo, useState } from 'react';
import { X, Mail, Phone, MessageSquare, Copy, Check, ExternalLink } from 'lucide-react';
import { AGENCY_INFO } from '../data/proposalData';
import {
  BOOKING_SCOPES,
  BookingScope,
  buildBookingBody,
  buildCrossDeviceBookingUrls,
} from '../utils/bookingTemplates';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

function copyTextWithFallback(value: string): boolean {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(value);
    return true;
  }
  if (typeof document !== 'undefined') {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      return true;
    } finally {
      document.body.removeChild(ta);
    }
  }
  return false;
}

export const BookingModal: React.FC<BookingModalProps> = ({ open, onClose }) => {
  const [scope, setScope] = useState<BookingScope>(BOOKING_SCOPES[0]);
  const [contactName, setContactName] = useState('');
  const [preferredChannelNote, setPreferredChannelNote] = useState('');
  const [includeAddOnNotes, setIncludeAddOnNotes] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'message' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const input = useMemo(
    () => ({
      scope,
      contactName,
      preferredChannelNote,
      includeAddOnNotes,
    }),
    [scope, contactName, preferredChannelNote, includeAddOnNotes],
  );

  const messagePreview = useMemo(() => buildBookingBody(input), [input]);
  const urls = useMemo(() => buildCrossDeviceBookingUrls(input), [input]);

  if (!open) return null;

  const handleCopy = (field: 'email' | 'message', text: string) => {
    copyTextWithFallback(text);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      data-cursor-theme="light"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#093B32]/80 p-3 sm:p-4"
    >
      <div className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-[#093B32]/20 bg-[#FAF8F4] text-[#093B32]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b band-border bg-[#093B32] px-4 py-4 text-[#FAF8F4] sm:gap-4 sm:px-6 sm:py-5" data-cursor-theme="dark">
          <div className="min-w-0">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#FFCA28] sm:tracking-[0.18em]">
              Order Your Growth · Cross Device Brief
            </p>
            <h2 id="booking-modal-title" className="font-display mt-1 text-xl text-[#FAF8F4] sm:text-2xl">
              Confirm Scope with {AGENCY_INFO.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center border border-[#E5C6A0]/30 text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-4 sm:space-y-5 sm:p-6">
          {/* Scope & Optional Contact Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="booking-scope" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A522C]">
                Engagement Scope
              </label>
              <select
                id="booking-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value as BookingScope)}
                className="mt-1.5 w-full border border-[#093B32]/25 bg-[#F2EFE9] px-3.5 py-2.5 text-sm text-[#093B32] focus:border-[#093B32] focus:outline-none"
              >
                {BOOKING_SCOPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A522C]">
                Your Name (Optional)
              </label>
              <input
                id="booking-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Founder or Brand Director"
                className="mt-1.5 w-full border border-[#093B32]/25 bg-white px-3.5 py-2 text-sm text-[#093B32] focus:border-[#093B32] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="booking-timing" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A522C]">
                Preferred Call Window (Optional)
              </label>
              <input
                id="booking-timing"
                type="text"
                value={preferredChannelNote}
                onChange={(e) => setPreferredChannelNote(e.target.value)}
                placeholder="Weekday afternoon PKT or UAE time"
                className="mt-1.5 w-full border border-[#093B32]/25 bg-white px-3.5 py-2 text-sm text-[#093B32] focus:border-[#093B32] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="booking-notes" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A522C]">
                Priority Collections or Add On Notes (Optional)
              </label>
              <input
                id="booking-notes"
                type="text"
                value={includeAddOnNotes}
                onChange={(e) => setIncludeAddOnNotes(e.target.value)}
                placeholder="Mukhawar capsule launch timing or campaign priorities"
                className="mt-1.5 w-full border border-[#093B32]/25 bg-white px-3.5 py-2 text-sm text-[#093B32] focus:border-[#093B32] focus:outline-none"
              />
            </div>
          </div>

          {/* Live Message Preview */}
          <div className="border band-border bg-[#F2EFE9] p-3.5 sm:p-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#7A522C]">
                Live Brief Preview
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('email', AGENCY_INFO.email)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#093B32]/20 bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-semibold text-[#093B32] hover:border-[#093B32]"
                >
                  {copiedField === 'email' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedField === 'email' ? 'Copied Email' : 'Copy Email Address'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy('message', messagePreview)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#093B32]/20 bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-semibold text-[#093B32] hover:border-[#093B32]"
                >
                  {copiedField === 'message' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedField === 'message' ? 'Copied Brief' : 'Copy Full Message'}</span>
                </button>
              </div>
            </div>
            <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#093B32]/90">
              {messagePreview}
            </pre>
          </div>

          {/* 1-Click Email Web & Direct Dispatch Actions */}
          <div>
            <p className="mb-2.5 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#7A522C]">
              Send Directly Via Your Preferred Channel
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <a
                href={urls.gmail}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#093B32]/25 bg-white px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32] hover:bg-[#F2EFE9]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Gmail Web</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={urls.zoho}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#093B32]/25 bg-white px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32] hover:bg-[#F2EFE9]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Zoho Mail Web</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={urls.outlook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#093B32]/25 bg-white px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32] hover:bg-[#F2EFE9]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Outlook Web</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={urls.mailto}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#093B32]/25 bg-[#F2EFE9] px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Default Mail App</span>
              </a>

              <a
                href={urls.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#093B32] px-3 py-2 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#7A522C]"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#FFCA28]" />
                <span>WhatsApp Rex Media</span>
              </a>

              <a
                href={urls.tel}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#093B32] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#093B32] hover:text-[#FAF8F4]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {AGENCY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
