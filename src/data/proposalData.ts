export interface AgencyInfo {
  name: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  websiteUrl: string;
  websiteLabel: string;
  instagramHandle: string;
  instagramUrl: string;
}

export interface ClientProfile {
  brandName: string;
  displayWordmark: string;
  industry: string;
  positioning: string;
  tagline: string;
  cityAndDispatch: string;
  operatingCadence: string;
  verifiedAssets: string[];
  collections: string[];
  websiteUrl: string;
  websiteLabel: string;
  instagramHandle: string;
  instagramUrl: string;
  mapsQueryUrl: string;
  subdomain: string;
}

export interface PainOrGainCard {
  index: string;
  title: string;
  detail: string;
  impactLabel: string;
}

export interface AuditItem {
  index: string;
  title: string;
  detail: string;
}

export interface CompetitorProfile {
  index: string;
  name: string;
  domainLabel: string;
  domainUrl: string;
  positioning: string;
  howTheyCaptureDemand: string;
  counterStrategy: string;
}

export type ServicePillarCategory = 'demand' | 'trust' | 'conversion';

export interface GrowthServiceNode {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  classification: string;
  categories: ServicePillarCategory[];
  problemSolved: string;
  execution: string;
  commercialOutcome: string;
  monthlyPriceAed: number;
  orbitAngleRad: number;
  orbitRadius: number;
  orbitElevation: number;
  connectedTo: string[];
}

export interface ChapterMeta {
  id: string;
  number: string;
  shortNavLabel: string;
  title: string;
  eyebrow: string;
}

export interface PillarCard {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface FunnelStage {
  step: string;
  stageName: string;
  objective: string;
  channelMix: string;
  conversionMetric: string;
}

export interface RoadmapPhase {
  phaseNumber: string;
  timeframe: string;
  title: string;
  focus: string;
  milestones: string[];
}

export interface AccountabilityPillar {
  index: string;
  pillar: string;
  questionAnswered: string;
  metricsTracked: string;
}

export interface AddOnItem {
  index: string;
  title: string;
  scopeSummary: string;
  pricingNote: string;
}

export const AGENCY_INFO: AgencyInfo = {
  name: 'Rex Media',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+923102908090',
  phoneHref: 'tel:+923102908090',
  whatsappHref: 'https://wa.me/923102908090',
  websiteUrl: 'https://www.rexmedia.ae',
  websiteLabel: 'www.rexmedia.ae',
  instagramHandle: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae/',
};

export const CLIENT_PROFILE: ClientProfile = {
  brandName: 'fifty seven',
  displayWordmark: 'FIFTY SEVEN',
  industry: 'Contemporary Emirati Couture & Modest Luxury Atelier',
  positioning: 'Bespoke Abayas, Hand Embroidered Mukhawars, Sportwear & Collector Pieces',
  tagline: 'Design freely & consciously',
  cityAndDispatch: 'Dubai & UAE Atelier Dispatch · Worldwide Shipping',
  operatingCadence: 'Daily Concierge Ordering · Seasonal Capsule Drops & Custom Sizing',
  verifiedAssets: [
    'Active Since 2018 · 15.7K Followers & Meta Verified Presence (@byfiftyseven)',
    '134 Curated Posts & Reels (Untapped 50K Floor to 200K Niche Potential)',
    '7 Signature Story Highlights (Abayas, 57ers, Mukhawar, Sportwear, Outfits, Redesigned)',
    'Worldwide Shipping Promise · Domain Owned With No Live Website, Funnel, or Ads',
  ],
  collections: ['Abayas', '57ers', 'Mukhawar', 'Sportwear', 'Outfits', 'Redesigned'],
  websiteUrl: 'https://fifty-seven.ae/',
  websiteLabel: 'fifty seven Official Storefront',
  instagramHandle: '@byfiftyseven',
  instagramUrl: 'https://www.instagram.com/byfiftyseven/reels/',
  mapsQueryUrl: 'https://maps.google.com/?q=Dubai+Design+District+UAE',
  subdomain: 'fiftyseven.rexmedia.ae',
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chapter-01',
    number: '01',
    shortNavLabel: '01 · Wake Up',
    title: 'The Urgent Wake Up',
    eyebrow: 'Chapter 01 · Market Reality & Opportunity Cost',
  },
  {
    id: 'chapter-02',
    number: '02',
    shortNavLabel: '02 · Audit',
    title: 'Brand Audit & The Revenue Leak',
    eyebrow: 'Chapter 02 · Diagnostic Assessment',
  },
  {
    id: 'chapter-03',
    number: '03',
    shortNavLabel: '03 · Rivals',
    title: 'The Competitive Landscape',
    eyebrow: 'Chapter 03 · Direct UAE Category Rivals',
  },
  {
    id: 'chapter-04',
    number: '04',
    shortNavLabel: '04 · System',
    title: 'Core Growth Architecture',
    eyebrow: 'Chapter 04 · Interactive 2D System Blueprint',
  },
  {
    id: 'chapter-05',
    number: '05',
    shortNavLabel: '05 · Search',
    title: 'Search, Reviews & Direct Conversion',
    eyebrow: 'Chapter 05 · Capture Existing Buyer Intent',
  },
  {
    id: 'chapter-06',
    number: '06',
    shortNavLabel: '06 · Demand',
    title: 'Local Buzz, Campaigns & Repeat Loyalty',
    eyebrow: 'Chapter 06 · Full Margin Demand Engine',
  },
  {
    id: 'chapter-07',
    number: '07',
    shortNavLabel: '07 · Roadmap',
    title: '6 Month Roadmap & Accountability',
    eyebrow: 'Chapter 07 · Phased Execution & Commercial Rigor',
  },
  {
    id: 'chapter-08',
    number: '08',
    shortNavLabel: '08 · Investment',
    title: 'Investment & Order Your Growth',
    eyebrow: 'Chapter 08 · Confirmed Monthly Retainer & Booking',
  },
];

export const CHAPTER_01_HOOK =
  'Active since 2018 yet still at 15.7K followers with no website, no landing pages, no funnel, and no paid ads: why are lesser labels crossing 100,000 followers while fifty seven sits idle?';

export const CHAPTER_01_SUBHOOK =
  'fifty seven owns rare couture craft in an organic powerhouse niche where consistent posting alone easily clears 50,000 followers at a minimum, 80,000 to 100,000 cleanly, and 150,000 to 200,000 at healthy scale. Rex Media steps in to take full charge across social media production, daily management, your website and landing pages, conversion funnels, and paid ads.';

export const NICHE_FOLLOWER_BENCHMARKS: AuditItem[] = [
  {
    index: '2018 · Now',
    title: '15.7K Followers',
    detail: '134 posts over nearly a decade with social media underleveraged and no live site, funnel, or ads.',
  },
  {
    index: 'Worst Organic Floor',
    title: '50,000+ Followers',
    detail: 'Minimum organic reach this Emirati couture niche produces even at a conservative posting rate.',
  },
  {
    index: 'Healthy 8 to 10 Yr Pace',
    title: '80K to 100K Followers',
    detail: 'Expected comfortable benchmark for a verified modest luxury house operating consistently since 2018.',
  },
  {
    index: 'Category Leader Scale',
    title: '150K to 200K Followers',
    detail: 'Achievable ceiling when disciplined social production, funnel management, website, and paid ads align.',
  },
];

export const WAITING_COSTS: PainOrGainCard[] = [
  {
    index: '01',
    title: '15.7K Since 2018 vs. 100K+ Niche Reality',
    detail:
      'In this couture niche, basic organic consistency clears 50,000 at worst, 80,000 to 100,000 decently, and 150,000 to 200,000 at peak health.',
    impactLabel: 'Stalled 8 Year Equity',
  },
  {
    index: '02',
    title: 'No Website & Zero Landing Pages',
    detail:
      'With no live e commerce website or collection landing pages, GCC and diaspora buyers tap your bio and hit a Coming Soon placeholder.',
    impactLabel: 'Zero Self Serve Checkout',
  },
  {
    index: '03',
    title: 'No Sales Funnel & Zero Paid Ads',
    detail:
      'Without Meta or TikTok paid ads or a structured discovery to checkout funnel, high margin collections rely solely on erratic feed reach.',
    impactLabel: 'Uncaptured Buyer Demand',
  },
  {
    index: '04',
    title: 'Social Media Not Leveraged Properly',
    detail:
      'Only 134 posts since 2018 leaves creative production sparse and forces eager collectors into slow, unorganized Instagram DM threads.',
    impactLabel: 'Leaked High Ticket Sales',
  },
];

export const IMMEDIATE_GAINS: PainOrGainCard[] = [
  {
    index: '01',
    title: 'Full Website & Collection Landing Pages',
    detail:
      'Launch a bespoke website and dedicated landing pages across all 6 lines with clear sizing, global shipping rates, and Apple Pay.',
    impactLabel: '24/7 Direct Storefront',
  },
  {
    index: '02',
    title: 'Social Production & Full Management',
    detail:
      'End to end Reels production, lookbook scripting, and daily social media management built to close the gap toward 80K to 200K followers.',
    impactLabel: 'Consistent Niche Scale',
  },
  {
    index: '03',
    title: 'Conversion Funnel & Targeted Paid Ads',
    detail:
      'Install a complete discover to purchase funnel powered by Meta and TikTok ads driving ready buyers straight to shoppable pages.',
    impactLabel: 'Predictable Daily Revenue',
  },
  {
    index: '04',
    title: 'Concierge Closing & 57ers Retention',
    detail:
      'Pair rapid WhatsApp tailoring concierge with private 48 hour VIP previews so first time buyers return at full margin every season.',
    impactLabel: 'Zero Discount Erosion',
  },
];

export const PAID_ASSETS_STRENGTHS: AuditItem[] = [
  {
    index: '01',
    title: 'Meta Verified Couture Credibility',
    detail:
      'Your verified @byfiftyseven handle with 15.7K organic followers signals instant authenticity to discerning UAE, Kuwaiti, Saudi, and Qatari clientele.',
  },
  {
    index: '02',
    title: 'Distinctive Craft & Color Language',
    detail:
      'From crimson talli necklines and floral embroidered purple mukhawars to delicate blush and ivory lace abayas, your visual identity stands apart from mass market clones.',
  },
  {
    index: '03',
    title: 'Conscious Brand Philosophy',
    detail:
      'Design freely & consciously anchors fifty seven in thoughtful slow fashion, appealing strongly to modern Emirati women seeking longevity over disposable trends.',
  },
  {
    index: '04',
    title: 'Diverse Multi Occasion Categories',
    detail:
      'Six clear pillars across Abayas, Mukhawar, Sportwear, Outfits, Redesigned, and 57ers create natural cross sell pathways across daily and festive wardrobes.',
  },
  {
    index: '05',
    title: 'Existing Worldwide Shipping Promise',
    detail:
      'Global fulfillment capability is already established in your bio, unlocking high basket value orders across London, Riyadh, Doha, and Manama.',
  },
];

export const STRATEGIC_LEAKS_FIXED: AuditItem[] = [
  {
    index: '01',
    title: 'No Website or Dedicated Collection Landing Pages',
    detail:
      'Launching the full storefront and dedicated collection landing pages eliminates the Coming Soon dead end and unlocks instant worldwide mobile checkout.',
  },
  {
    index: '02',
    title: 'Zero Conversion Funnel & Zero Paid Ads',
    detail:
      'Installing structured awareness to checkout funnels alongside targeted Meta and TikTok ads ensures winning designs reach ready buyers daily instead of waiting on luck.',
  },
  {
    index: '03',
    title: 'Social Media Underleveraged Since 2018 (15.7K vs. 100K+)',
    detail:
      'With only 134 posts since 2018, structured social media production and daily management bridge the massive gap from 15.7K toward the 50K floor and 80K to 200K tier.',
  },
  {
    index: '04',
    title: 'No Search Presence & Disconnected DM Handling',
    detail:
      'Adding Google Search, AI discovery schema, and structured WhatsApp tailoring triage ensures zero inquiries slip through crowded Instagram message requests.',
  },
  {
    index: '05',
    title: 'Absence of Owned Customer Retention Loops',
    detail:
      'Capturing email and WhatsApp VIP opt ins turns one time gift or Eid shoppers into multi season 57ers collectors without paying ad platforms twice.',
  },
];

export const COMPETITORS: CompetitorProfile[] = [
  {
    index: '01',
    name: 'Mauzan',
    domainLabel: 'mauzan.com',
    domainUrl: 'https://www.mauzan.com',
    positioning:
      'Heritage Emirati couture house anchored in Dubai Mall and Abu Dhabi with coordinated luxury fragrances and ceremonial kaftans.',
    howTheyCaptureDemand:
      'Dominates branded search, editorial press features, and multi channel retargeting for high ticket bridal and Eid wardrobes.',
    counterStrategy:
      'Position fifty seven as the fresh, conscious contemporary atelier offering bespoke craftsmanship without legacy stiffness or slow retail overhead.',
  },
  {
    index: '02',
    name: 'Boksha',
    domainLabel: 'boksha.com',
    domainUrl: 'https://www.boksha.com',
    positioning:
      'Largest Khaleeji designer marketplace aggregating hundreds of regional abaya and mukhawar labels under unified search.',
    howTheyCaptureDemand:
      'Captures generic high intent Google queries through sheer category volume, instant filtering, and streamlined GCC courier checkout.',
    counterStrategy:
      'Win direct traffic to fifty seven without paying marketplace commissions by launching fast collection pages and proprietary 57ers drop exclusivity.',
  },
  {
    index: '03',
    name: 'Hanayen',
    domainLabel: 'hanayen.com',
    domainUrl: 'https://www.hanayen.com',
    positioning:
      'Long standing Dubai luxury abaya specialist famous for crystal embellished evening pieces and wide mall recognition.',
    howTheyCaptureDemand:
      'Ranks prominently on Google Maps and organic search with hundreds of verified storefront reviews and structured product feeds.',
    counterStrategy:
      'Capture younger modern collectors through dynamic Reels storytelling, conscious fabric narratives, and personalized WhatsApp fitting concierge.',
  },
  {
    index: '04',
    name: 'Hessa Falasi',
    domainLabel: 'hessafalasi.com',
    domainUrl: 'https://www.hessafalasi.com',
    positioning:
      'Architectural minimalist Emirati abaya label favored by style forward GCC professionals for clean tailoring.',
    howTheyCaptureDemand:
      'Converts Instagram lookbook curiosity seamlessly onto a polished e commerce catalog with clear sizing, fabric notes, and global shipping.',
    counterStrategy:
      'Outshine minimalism with fifty seven’s richer embroidered mukhawars, lace work, and versatile Sportwear to Redesigned capsule storytelling.',
  },
  {
    index: '05',
    name: 'Nuna Atelier',
    domainLabel: 'nunaatelier.com',
    domainUrl: 'https://www.nunaatelier.com',
    positioning:
      'Contemporary Dubai boutique label blending luxe wool blends and transitional outerwear for everyday to evening dressing.',
    howTheyCaptureDemand:
      'Retains repeat seasonal clients via curated email drops, editorial lookbooks, and consistent Harper’s Bazaar Arabia visibility.',
    counterStrategy:
      'Pair editorial PR seeding with a disciplined VIP WhatsApp drop club so fifty seven sells out micro batches before paid saturation.',
  },
];

export const GROWTH_SERVICES: GrowthServiceNode[] = [
  {
    id: 'reels-production',
    index: '01',
    title: 'Social Media Production & Channel Management',
    shortLabel: 'Social & Reels',
    classification: 'Demand & Content Engine',
    categories: ['demand'],
    problemSolved:
      'Launched in 2018 with only 134 posts and 15.7K followers, inconsistent social production leaves this 50K to 200K niche potential largely untapped.',
    execution:
      'Full social media production and daily account management: weekly couture Reels scripts, macro embroidery hooks, carousel lookbooks, and drop cadence.',
    commercialOutcome:
      'Compounds organic reach toward 80K to 100K+ followers while generating daily high intent profile traffic.',
    monthlyPriceAed: 3200,
    orbitAngleRad: 0,
    orbitRadius: 3.1,
    orbitElevation: 0.55,
    connectedTo: ['paid-acquisition', 'storefront-conversion', 'creator-seeding'],
  },
  {
    id: 'storefront-conversion',
    index: '02',
    title: 'E Commerce Website & Collection Landing Pages',
    shortLabel: 'Website & Pages',
    classification: 'Direct Revenue Infrastructure',
    categories: ['conversion'],
    problemSolved:
      'There is currently no live website or dedicated landing page, forcing visitors onto a Coming Soon wall and slow manual Instagram DMs.',
    execution:
      'Custom e commerce website launch, high converting landing pages across all 6 product lines, custom length selector, Apple Pay, and worldwide shipping.',
    commercialOutcome:
      'Turns browsing curiosity into self serve global orders 24 hours a day with seamless mobile checkout.',
    monthlyPriceAed: 2400,
    orbitAngleRad: (Math.PI * 2) / 8,
    orbitRadius: 3.35,
    orbitElevation: 0.25,
    connectedTo: ['reels-production', 'whatsapp-concierge', 'attribution-reporting'],
  },
  {
    id: 'local-search-geo',
    index: '03',
    title: 'Local Search, Maps & AI Discovery (GEO)',
    shortLabel: 'Search & GEO',
    classification: 'High Intent Organic Discovery',
    categories: ['trust'],
    problemSolved:
      'International and local shoppers searching Google or AI assistants for Emirati mukhawar Dubai find Boksha or Mauzan instead of fifty seven.',
    execution:
      'Technical schema markup, bilingual collection SEO copy, Google Business Profile optimization, and structured press citations for generative search engines.',
    commercialOutcome:
      'Captures zero ad cost organic traffic from shoppers actively searching to buy luxury abayas and mukhawars.',
    monthlyPriceAed: 1800,
    orbitAngleRad: (Math.PI * 4) / 8,
    orbitRadius: 3.15,
    orbitElevation: 0.65,
    connectedTo: ['storefront-conversion', 'creator-seeding', 'attribution-reporting'],
  },
  {
    id: 'paid-acquisition',
    index: '04',
    title: 'Full Funnel Paid Ads & Retargeting Engine',
    shortLabel: 'Funnel & Paid Ads',
    classification: 'Scalable Buyer Acquisition',
    categories: ['demand', 'conversion'],
    problemSolved:
      'Zero paid ads and zero conversion funnel leave collections exposed to organic feed fluctuations instead of scaling predictably toward 150K to 200K reach.',
    execution:
      'End to end Meta and TikTok ad campaigns, dynamic catalog retargeting, and full funnel landing page sequences across UAE, KSA, Qatar, Kuwait, and London.',
    commercialOutcome:
      'Drives steady daily storefront traffic and profitable return on ad spend without resorting to margin killing discount codes.',
    monthlyPriceAed: 2200,
    orbitAngleRad: (Math.PI * 6) / 8,
    orbitRadius: 3.3,
    orbitElevation: 0.15,
    connectedTo: ['reels-production', 'storefront-conversion', 'vip-loyalty'],
  },
  {
    id: 'whatsapp-concierge',
    index: '05',
    title: 'DM to Order & WhatsApp Concierge Flows',
    shortLabel: 'Concierge Flows',
    classification: 'High Touch Sales Closing',
    categories: ['trust', 'conversion'],
    problemSolved:
      'Bespoke sizing, length tailoring, and color queries pile up inside Instagram DMs without structured follow up or instant payment links.',
    execution:
      'One tap Instagram to WhatsApp routing, curated sizing reply templates, digital fabric cards, and automated order status check ins.',
    commercialOutcome:
      'Shortens inquiry to payment time from days to minutes while preserving bespoke white glove atelier hospitality.',
    monthlyPriceAed: 1400,
    orbitAngleRad: (Math.PI * 8) / 8,
    orbitRadius: 3.1,
    orbitElevation: 0.5,
    connectedTo: ['storefront-conversion', 'vip-loyalty', 'local-search-geo'],
  },
  {
    id: 'vip-loyalty',
    index: '06',
    title: '57ers VIP Loyalty & Early Access Waitlists',
    shortLabel: '57ers Loyalty',
    classification: 'Retention & Repeat Revenue',
    categories: ['demand'],
    problemSolved:
      'Past buyers who loved their first piece are never systematically invited back for new Mukhawar, Sportwear, or Redesigned releases.',
    execution:
      'Private 57ers WhatsApp broadcast club, email lookbook previews, 48 hour pre order windows before Eid and Ramadan, and personal styling anniversaries.',
    commercialOutcome:
      'Drives high margin repeat orders from existing admirers at near zero acquisition cost.',
    monthlyPriceAed: 1300,
    orbitAngleRad: (Math.PI * 10) / 8,
    orbitRadius: 3.35,
    orbitElevation: 0.3,
    connectedTo: ['paid-acquisition', 'whatsapp-concierge', 'attribution-reporting'],
  },
  {
    id: 'creator-seeding',
    index: '07',
    title: 'Creator Seeding & Khaleeji Stylist PR',
    shortLabel: 'Creator PR',
    classification: 'Cultural Authority & Proof',
    categories: ['demand', 'trust'],
    problemSolved:
      'New collections need external editorial validation from respected GCC stylists and modest fashion voices to accelerate first time buyer trust.',
    execution:
      'Curated gifting program to vetted UAE and GCC fashion tastemakers paired with trackable collection landing pages and styling reels.',
    commercialOutcome:
      'Expands social proof beyond owned channels and feeds fresh high converting user content into paid retargeting.',
    monthlyPriceAed: 1200,
    orbitAngleRad: (Math.PI * 12) / 8,
    orbitRadius: 3.15,
    orbitElevation: 0.6,
    connectedTo: ['reels-production', 'local-search-geo', 'paid-acquisition'],
  },
  {
    id: 'attribution-reporting',
    index: '08',
    title: 'Commercial Attribution & Order Reporting',
    shortLabel: 'Revenue Tracking',
    classification: 'Executive Commercial Clarity',
    categories: ['trust', 'conversion'],
    problemSolved:
      'Vanity metrics like views and likes hide which garments, Reels, and regions actually produce fulfilled AED sales.',
    execution:
      'Server side Meta pixel, GA4 e commerce events, WhatsApp assisted order tagging, and monthly executive revenue briefings.',
    commercialOutcome:
      'Every marketing dirham is tied directly to real orders, average basket size, and stock sell through velocity.',
    monthlyPriceAed: 1000,
    orbitAngleRad: (Math.PI * 14) / 8,
    orbitRadius: 3.3,
    orbitElevation: 0.2,
    connectedTo: ['storefront-conversion', 'local-search-geo', 'vip-loyalty'],
  },
];

export const CHAPTER_05_PILLARS: PillarCard[] = [
  {
    index: '01',
    title: 'Verified Google & GCC Directory Trust',
    summary:
      'Establish authoritative brand search presence so collectors looking up fifty seven UAE or Emirati couture ateliers see curated imagery, verified shipping assurance, and glowing buyer reviews.',
    deliverables: [
      'Complete Google Business & regional luxury directory verification',
      'Automated post delivery review requests via WhatsApp after garment arrival',
      'Rich brand knowledge panel signals linking Instagram, storefront, and press',
    ],
  },
  {
    index: '02',
    title: 'Technical SEO & Generative AI Search (GEO)',
    summary:
      'Structure product metadata and editorial guides so both Google Search and AI shopping assistants recommend fifty seven for conscious abayas and hand embroidered mukhawars.',
    deliverables: [
      'Product schema markup covering pricing, availability, fabric, and global delivery',
      'Editorial landing guides for Emirati mukhawar craftsmanship and modest couture',
      'Clean bilingual keyword architecture targeting UAE, KSA, Qatar, and UK demand',
    ],
  },
  {
    index: '03',
    title: 'Direct Storefront Conversion Care',
    summary:
      'Replace the Coming Soon bottleneck with a refined mobile shopping experience built specifically for couture buyers who value clarity, speed, and bespoke reassurance.',
    deliverables: [
      'Instant mobile load times with zero friction checkout and Apple Pay support',
      'Interactive length, size, and modest fit guidance right on every product page',
      'Live WhatsApp atelier button on every garment card for custom requests',
    ],
  },
];

export const CHAPTER_06_PILLARS: PillarCard[] = [
  {
    index: '01',
    title: 'Margin Protecting Editorial Storytelling',
    summary:
      'Never train luxury clients to wait for seasonal slash sales. Build desire around artisanal talli embroidery, fabric provenance, and limited micro batch numbering.',
    deliverables: [
      'Macro craft Reels highlighting hand stitched detailing and silhouette drape',
      'Founder design notes reinforcing Design freely & consciously',
      'Scarcity framing around numbered capsule releases across Abayas and Mukhawar',
    ],
  },
  {
    index: '02',
    title: 'Full Season Capsule & Holiday Cadence',
    summary:
      'Synchronize creative production and paid momentum around high spending Gulf calendar peaks including Ramadan, Eid Al Fitr, Eid Al Adha, National Day, and Autumn Resort.',
    deliverables: [
      '45 day pre peak teaser, waitlist build, and VIP preview execution',
      'Coordinated creator unboxing moments timed to launch week',
      'Always on evergreen retargeting for Sportwear, Outfits, and Redesigned lines',
    ],
  },
  {
    index: '03',
    title: '57ers Collector Circle & Repeat Retention',
    summary:
      'Transform one off seasonal buyers into lifelong patrons through private previews, early sizing reservations, and curated wardrobe pairing notes.',
    deliverables: [
      'Segmented VIP WhatsApp list for past purchasers and high value collectors',
      'Private 48 hour early access links before public Instagram drop announcements',
      'Automated post purchase care guides and complementary piece recommendations',
    ],
  },
];

export const PERFORMANCE_FUNNEL: FunnelStage[] = [
  {
    step: 'Stage 01',
    stageName: 'Discover',
    objective: 'Introduce fifty seven craft to high net worth modest fashion shoppers across UAE, GCC, and Europe.',
    channelMix: 'Couture Reels · Creator Seeding · Search & AI Discovery',
    conversionMetric: 'Qualified Profile Visits & Collection Views',
  },
  {
    step: 'Stage 02',
    stageName: 'Consider',
    objective: 'Deepen desire through fabric detail, conscious design philosophy, and effortless sizing clarity.',
    channelMix: 'Dynamic Retargeting · Lookbook Stories · Product Pages',
    conversionMetric: 'Product Saves, Add to Bag & Size Guide Engagement',
  },
  {
    step: 'Stage 03',
    stageName: 'Visit / Enquire / Buy',
    objective: 'Close orders seamlessly via instant mobile checkout or white glove WhatsApp tailoring concierge.',
    channelMix: 'Direct Storefront Checkout · WhatsApp Payment Links',
    conversionMetric: 'Completed AED Orders & Custom Fitting Deposits',
  },
  {
    step: 'Stage 04',
    stageName: 'Measure & Optimise',
    objective: 'Feed real order values back into ad platforms and creative planning while nurturing repeat 57ers.',
    channelMix: 'Server Side Pixel · VIP Broadcasts · Monthly Attribution',
    conversionMetric: 'Repeat Purchase Rate & Return on Ad Spend',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phaseNumber: 'Phase 01',
    timeframe: 'Months 1 to 2',
    title: 'Foundation, Storefront Launch & Concierge Flow',
    focus: 'Eliminate the Coming Soon leak and capture existing 15.7K demand immediately.',
    milestones: [
      'Launch shoppable mobile storefront across all 6 core collections with worldwide shipping',
      'Deploy server side Meta pixel, GA4 e commerce tracking, and WhatsApp order tagging',
      'Roll out structured DM to WhatsApp concierge scripts and custom sizing templates',
      'Publish foundational SEO schema and optimize @byfiftyseven bio conversion architecture',
    ],
  },
  {
    phaseNumber: 'Phase 02',
    timeframe: 'Months 3 to 4',
    title: 'Demand Acceleration, Creator PR & Search Authority',
    focus: 'Scale high margin acquisition beyond existing followers across GCC and global hubs.',
    milestones: [
      'Launch full funnel Meta and TikTok collection campaigns targeting UAE, KSA, Qatar, and UK',
      'Execute curated creator seeding drops with Khaleeji stylists tied to trackable URLs',
      'Activate 57ers VIP WhatsApp waitlist and early access preview drops',
      'Expand bilingual search and AI discovery guides around bespoke Emirati mukhawars',
    ],
  },
  {
    phaseNumber: 'Phase 03',
    timeframe: 'Months 5 to 6',
    title: 'Collector Retention, Peak Calendar Scale & Optimization',
    focus: 'Compound repeat buyer lifetime value and dominate seasonal luxury gifting cycles.',
    milestones: [
      'Orchestrate full pre order campaign for upcoming seasonal capsule releases',
      'Scale winning Reels creative formats and prune underperforming ad placements via order data',
      'Introduce automated post delivery styling pairings and repeat collector exclusives',
      'Deliver 6 month commercial growth review and next season expansion blueprint',
    ],
  },
];

export const ACCOUNTABILITY_PILLARS: AccountabilityPillar[] = [
  {
    index: '01',
    pillar: 'Attention',
    questionAnswered: 'Are the right luxury buyers stopping to admire fifty seven?',
    metricsTracked: '3 second Reels hold rate, profile visits, saves, and non follower GCC reach',
  },
  {
    index: '02',
    pillar: 'Discovery',
    questionAnswered: 'Are high intent shoppers finding fifty seven when actively searching to buy?',
    metricsTracked: 'Branded & category search impressions, AI assistant citations, and organic clicks',
  },
  {
    index: '03',
    pillar: 'Commercial Outcomes Tied to Real Sales',
    questionAnswered: 'How much actual AED revenue did the growth system generate this month?',
    metricsTracked: 'Fulfilled storefront orders, WhatsApp assisted sales, average order value, and repeat 57ers share',
  },
];

export const INVESTMENT_CURRENCY = 'AED';
export const TOTAL_MONTHLY_INVESTMENT = 14500;

export const OPTIONAL_ADDONS: AddOnItem[] = [
  {
    index: '01',
    title: 'Bespoke 3D Virtual Fabric & Garment Configurator',
    scopeSummary:
      'Interactive web showroom letting VIP clients inspect embroidery patterns, sleeve cuts, and fabric drape in real time 3D before ordering.',
    pricingNote: 'Custom quotation required',
  },
  {
    index: '02',
    title: 'Multi Currency Duty & Express Global Courier Sync',
    scopeSummary:
      'Automated landed duty calculation at checkout across GBP, USD, SAR, KWD, and QAR with live DHL Express tracking.',
    pricingNote: 'Custom quotation required',
  },
  {
    index: '03',
    title: 'On Location Dubai Editorial Lookbook Production',
    scopeSummary:
      'Full day studio or architectural villa campaign shoot with art direction, lighting crew, and multi season asset library.',
    pricingNote: 'Custom quotation required',
  },
];

export const CLIENT_RESPONSIBILITIES: string[] = [
  'Provide timely garment samples, fabric notes, and pricing confirmations prior to new collection launches.',
  'Maintain responsive atelier fulfillment and quality inspection timelines for UAE and worldwide orders.',
  'Fund paid media ad spend directly through the brand ad account (media spend remains separate from the monthly retainer).',
  'Designate one primary decision maker for weekly creative sign offs and monthly executive commercial reviews.',
];

export function formatAed(amount: number): string {
  return `${INVESTMENT_CURRENCY} ${amount.toLocaleString('en-US')}`;
}
