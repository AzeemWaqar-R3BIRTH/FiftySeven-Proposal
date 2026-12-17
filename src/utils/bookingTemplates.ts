import { AGENCY_INFO, CLIENT_PROFILE, TOTAL_MONTHLY_INVESTMENT, formatPkr } from '../data/proposalData';

export const BOOKING_SCOPES = [
  'Full 8 Service Monthly Growth Retainer',
  'Production, Paid Ads & Couture Reels Priority',
  'Full Retainer Plus Custom Add On Scope',
  'Executive Strategy Call Only',
] as const;

export type BookingScope = (typeof BOOKING_SCOPES)[number];

export interface BookingMessageInput {
  scope: BookingScope;
  contactName: string;
  preferredChannelNote: string;
  includeAddOnNotes: string;
}

export function buildBookingSubject(scope: BookingScope): string {
  return `${CLIENT_PROFILE.brandName} · ${scope} · Rex Media Growth Proposal`;
}

export function buildBookingBody(input: BookingMessageInput): string {
  const lines = [
    `Hello ${AGENCY_INFO.name} Team,`,
    '',
    `We are ready to proceed with the ${CLIENT_PROFILE.brandName} Commercial Growth Proposal.`,
    `Selected Scope: ${input.scope}`,
    `Confirmed Monthly Investment: ${formatPkr(TOTAL_MONTHLY_INVESTMENT)} per month (ad spend separate)`,
    `Brand Handle: ${CLIENT_PROFILE.instagramHandle}`,
    input.contactName.trim() ? `Contact Name: ${input.contactName.trim()}` : '',
    input.preferredChannelNote.trim() ? `Preferred Timing: ${input.preferredChannelNote.trim()}` : '',
    input.includeAddOnNotes.trim() ? `Additional Notes: ${input.includeAddOnNotes.trim()}` : '',
    '',
    'Please share onboarding next steps and kickoff calendar availability.',
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  return lines.join('\n');
}

export interface EmailProviderUrls {
  gmail: string;
  zoho: string;
  outlook: string;
  mailto: string;
  whatsapp: string;
  tel: string;
}

export function buildCrossDeviceBookingUrls(input: BookingMessageInput): EmailProviderUrls {
  const subject = encodeURIComponent(buildBookingSubject(input.scope));
  const body = encodeURIComponent(buildBookingBody(input));
  const to = encodeURIComponent(AGENCY_INFO.email);

  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`,
    zoho: `https://mail.zoho.com/zm/#compose?to=${to}&subject=${subject}&body=${body}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${body}`,
    mailto: `mailto:${AGENCY_INFO.email}?subject=${subject}&body=${body}`,
    whatsapp: `${AGENCY_INFO.whatsappHref}?text=${body}`,
    tel: AGENCY_INFO.phoneHref,
  };
}
