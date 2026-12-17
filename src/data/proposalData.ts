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

export type CompetitorMarket = 'Local Pakistan' | 'UAE & GCC';

export interface CompetitorProfile {
  index: string;
  market: CompetitorMarket;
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
  monthlyPricePkr: number;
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
  cityAndDispatch: 'Pakistan & Dubai (K57) Operations · Worldwide Shipping',
  operatingCadence: 'Daily Concierge Ordering · Seasonal Capsule Drops & Custom Sizing',
  verifiedAssets: [
    'Active Since 2018 · 15.7K Followers & Meta Verified Presence (@byfiftyseven)',
    '134 Curated Posts & Reels (Untapped 50K Floor to 200K Niche Potential)',
    '7 Signature Story Highlights (Abayas, 57ers, Mukhawar, Sportwear, Outfits, Redesigned)',
    'Pakistan & Dubai (K57) Presence · Worldwide Shipping Operating Without Funnels, Paid Ads, or SEO Scale',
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
    eyebrow: 'Chapter 03 · Local Pakistan & UAE Category Rivals',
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
  'Active since 2018 yet stalled at 15.7K followers with only 134 posts, zero conversion funnel, and no paid ads: why are newer labels crossing 200,000+ followers while fifty seven loses market share?';

export const CHAPTER_01_SUBHOOK =
  'fifty seven owns rare couture craft and dual Pakistan plus Dubai K57 presence in an organic powerhouse niche where consistent posting alone clears 50,000 followers at a minimum, 80,000 to 100,000 cleanly, and 150,000 to 200,000 at healthy scale. Rex Media steps in to take full charge across social media production, post production, daily management, full funnel paid ads, SEO, Local SEO, GEO, and AIO.';

export const NICHE_FOLLOWER_BENCHMARKS: AuditItem[] = [
  {
    index: '2018 · Now',
    title: '15.7K Followers',
    detail: '134 posts over nearly a decade with social media underleveraged, no structured conversion funnel, and zero paid ads.',
  },
  {
    index: 'Worst Organic Floor',
    title: '50,000+ Followers',
    detail: 'Minimum organic reach this modest couture niche produces even at a conservative posting rate.',
  },
  {
    index: 'Healthy 8 to 10 Yr Pace',
    title: '80K to 100K Followers',
    detail: 'Expected comfortable benchmark for a verified modest luxury house operating consistently since 2018.',
  },
  {
    index: 'Category Leader Scale',
    title: '150K to 200K Followers',
    detail: 'Achievable ceiling when disciplined social production, daily channel management, structured funnels, and paid ads align.',
  },
];

export const WAITING_COSTS: PainOrGainCard[] = [
  {
    index: '01',
    title: '15.7K Since 2018 vs. 200K+ Rival Reality',
    detail:
      'In this couture niche, basic organic consistency clears 50,000 at worst and 80,000 to 200,000 cleanly, while newer local rivals like Zainab Shamsi Studio passed 221K.',
    impactLabel: 'Stalled 8 Year Equity',
  },
  {
    index: '02',
    title: 'Low Posting Cadence & Unrepeatable Reach',
    detail:
      'Only 134 posts over eight years averages roughly one post per month, leaving rare 112K viral spikes surrounded by 3K to 4K median Reel views.',
    impactLabel: 'Inconsistent Organic Velocity',
  },
  {
    index: '03',
    title: 'No Sales Funnel & Zero Paid Ads',
    detail:
      'Without Meta or TikTok paid ads or a structured awareness to purchase funnel, high margin collections rely solely on erratic organic feed reach.',
    impactLabel: 'Uncaptured Buyer Demand',
  },
  {
    index: '04',
    title: 'Social Media Not Leveraged Properly',
    detail:
      'Sparse creative output across Instagram and Facebook forces eager collectors into slow, unorganized DM threads instead of guided conversion flows.',
    impactLabel: 'Leaked High Ticket Sales',
  },
];

export const IMMEDIATE_GAINS: PainOrGainCard[] = [
  {
    index: '01',
    title: 'Full Production & Creative Post Production',
    detail:
      'Deliver 12 professionally shot and edited Reels plus 8 static or carousel posts every month so every collection builds repeatable desire and authority.',
    impactLabel: 'Repeatable Content Engine',
  },
  {
    index: '02',
    title: 'Social Management & Search Authority',
    detail:
      'Combine daily social media management with SEO, Local SEO for Pakistan and Dubai, GEO, and AIO to close the gap toward 80K to 200K reach.',
    impactLabel: 'Consistent Niche Scale',
  },
  {
    index: '03',
    title: 'Conversion Funnel & Targeted Paid Ads',
    detail:
      'Install a complete discover to purchase funnel powered by Meta and TikTok ads targeting Pakistan, UAE, and diaspora buyers straight to your collections.',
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
      'Your verified @byfiftyseven handle with 15.7K organic followers signals instant authenticity to discerning Pakistani, Emirati, Saudi, and Qatari clientele.',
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
      'Design freely & consciously anchors fifty seven in thoughtful slow fashion, appealing strongly to modern women seeking longevity over disposable trends.',
  },
  {
    index: '04',
    title: 'Diverse Multi Occasion Categories',
    detail:
      'Six clear pillars across Abayas, Mukhawar, Sportwear, Outfits, Redesigned, and 57ers create natural cross sell pathways across daily and festive wardrobes.',
  },
  {
    index: '05',
    title: 'Dual Pakistan & K57 Dubai Footprint',
    detail:
      'Pakistan roots paired with K57 Dubai presence and worldwide shipping unlock high basket value orders across Karachi, Lahore, Dubai, Riyadh, and London.',
  },
];

export const STRATEGIC_LEAKS_FIXED: AuditItem[] = [
  {
    index: '01',
    title: 'Low Content Cadence & Weak Reel Repeatability',
    detail:
      'Replacing sporadic posting with 12 scripted Reels and 8 curated posts every month turns isolated viral spikes into predictable weekly buyer reach.',
  },
  {
    index: '02',
    title: 'Zero Conversion Funnel & Zero Paid Ads',
    detail:
      'Installing structured awareness to purchase funnels alongside targeted Meta and TikTok ads ensures winning designs reach ready buyers daily instead of waiting on luck.',
  },
  {
    index: '03',
    title: 'Social Media Underleveraged Since 2018 (15.7K vs. 200K+)',
    detail:
      'With only 134 posts since 2018, structured production and daily management bridge the gap from 15.7K toward the 50K floor and 80K to 200K tier.',
  },
  {
    index: '04',
    title: 'Weak Search Presence & Disconnected DM Handling',
    detail:
      'Adding SEO, Local SEO for Pakistan and Dubai, GEO, AIO, and structured WhatsApp tailoring triage ensures zero inquiries slip through crowded Instagram DMs.',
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
    market: 'Local Pakistan',
    name: 'Zainab Shamsi Studio',
    domainLabel: 'zainabshamsi.com',
    domainUrl: 'https://www.zainabshamsi.com',
    positioning:
      'Karachi DHA Phase 8 luxury pret and fusion studio founded in March 2024 that rapidly scaled past 221K followers with international shipping.',
    howTheyCaptureDemand:
      'Proves newer labels overtake legacy houses through relentless Reels cadence, polished styling shoots, and aggressive performance funnels.',
    counterStrategy:
      'Leverage fifty seven’s eight year craft depth and K57 Dubai footprint with consistent weekly Reels and conversion focused paid acquisition.',
  },
  {
    index: '02',
    market: 'Local Pakistan',
    name: 'Maria Sajjad',
    domainLabel: 'mariasajjad.com',
    domainUrl: 'https://www.mariasajjad.com',
    positioning:
      'Hand painted and hand embellished couture label commanding 500K+ followers on its main account while even its secondary account matches 15K.',
    howTheyCaptureDemand:
      'Owns a sharp artisanal differentiation story where macro craft videos justify premium pricing across formal, nikkah, and festive buyers.',
    counterStrategy:
      'Turn fifty seven’s talli embroidery, mukhawar artistry, and conscious tailoring into repeatable craft storytelling that scales primary brand authority.',
  },
  {
    index: '03',
    market: 'Local Pakistan',
    name: 'Mubashira Usman',
    domainLabel: 'mubashirausman.com',
    domainUrl: 'https://www.mubashirausman.com',
    positioning:
      'Established Pakistani designer wear house (247K+ followers) operating across basic wear, luxury pret, couture, and bridal via studio and e commerce.',
    howTheyCaptureDemand:
      'Captures repeat multi occasion shoppers through structured category merchandising, clear digital lookbooks, and continuous seasonal launches.',
    counterStrategy:
      'Present Abayas, Mukhawar, Sportwear, Outfits, and Redesigned through structured seasonal campaigns, cohesive lookbooks, and VIP waitlists.',
  },
  {
    index: '04',
    market: 'Local Pakistan',
    name: 'MARIA.B.',
    domainLabel: 'mariab.pk',
    domainUrl: 'https://www.mariab.pk',
    positioning:
      'Category scale benchmark (5.6M+ followers) illustrating the commercial reach of full ecosystem fashion marketing across Pakistan and abroad.',
    howTheyCaptureDemand:
      'Dominates search rankings, seasonal drops, creator amplification, and full funnel Meta retargeting to convert high volume demand daily.',
    counterStrategy:
      'Adopt disciplined full funnel marketing systems while winning discerning buyers who prefer fifty seven’s boutique exclusivity over mass retail.',
  },
  {
    index: '05',
    market: 'UAE & GCC',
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
    index: '06',
    market: 'UAE & GCC',
    name: 'Boksha',
    domainLabel: 'boksha.com',
    domainUrl: 'https://www.boksha.com',
    positioning:
      'Largest Khaleeji designer marketplace aggregating hundreds of regional abaya and mukhawar labels under unified search.',
    howTheyCaptureDemand:
      'Captures generic high intent Google queries through sheer category volume, instant filtering, and streamlined GCC courier checkout.',
    counterStrategy:
      'Win direct brand demand for fifty seven without marketplace commissions through strong SEO, paid retargeting, and proprietary 57ers drop exclusivity.',
  },
  {
    index: '07',
    market: 'UAE & GCC',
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
    index: '08',
    market: 'UAE & GCC',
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
    index: '09',
    market: 'UAE & GCC',
    name: 'Nuna Atelier',
    domainLabel: 'nunaatelier.com',
    domainUrl: 'https://www.nunaatelier.com',
    positioning:
      'Contemporary Dubai boutique label blending luxe wool blends and transitional outerwear for everyday to evening dressing.',
    howTheyCaptureDemand:
      'Retains repeat seasonal clients via curated email drops, editorial lookbooks, and consistent regional luxury press visibility.',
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
      'Pre production, photo and video shoots, post production for 12 Reels and 8 static or carousel posts monthly, plus full Instagram and Facebook management.',
    commercialOutcome:
      'Compounds organic reach toward 80K to 100K+ followers while generating daily high intent profile traffic.',
    monthlyPricePkr: 90000,
    orbitAngleRad: 0,
    orbitRadius: 3.1,
    orbitElevation: 0.55,
    connectedTo: ['paid-acquisition', 'storefront-conversion', 'creator-seeding'],
  },
  {
    id: 'storefront-conversion',
    index: '02',
    title: 'Post Production, Reels Editing & Creative Design',
    shortLabel: 'Post Production',
    classification: 'Editorial Craft & Visual Identity',
    categories: ['conversion'],
    problemSolved:
      'Strong couture pieces lose impact without cinematic pacing, color grading, sound design, and repeatable editorial hooks that turn viewers into buyers.',
    execution:
      'Professional Reels editing, color grading, audio synchronization, motion typography, and 8 static or carousel creative layouts tailored for Instagram and Facebook.',
    commercialOutcome:
      'Elevates brand perception across Pakistan and UAE so every Reel holds attention and drives qualified enquiries.',
    monthlyPricePkr: 50000,
    orbitAngleRad: (Math.PI * 2) / 8,
    orbitRadius: 3.35,
    orbitElevation: 0.25,
    connectedTo: ['reels-production', 'whatsapp-concierge', 'attribution-reporting'],
  },
  {
    id: 'local-search-geo',
    index: '03',
    title: 'SEO, Local SEO, GEO & AI Discovery (AIO)',
    shortLabel: 'SEO, GEO & AIO',
    classification: 'High Intent Organic Discovery',
    categories: ['trust'],
    problemSolved:
      'Shoppers across Pakistan, Dubai, and global hubs searching Google or AI assistants for modest luxury find local and UAE rivals instead of fifty seven.',
    execution:
      'Technical and on page SEO, Local SEO for Pakistan and K57 Dubai, structured schema markup, and Generative plus AI Search Optimization (GEO and AIO).',
    commercialOutcome:
      'Captures zero ad cost organic traffic from shoppers actively searching to buy modest couture, abayas, and mukhawars.',
    monthlyPricePkr: 50000,
    orbitAngleRad: (Math.PI * 4) / 8,
    orbitRadius: 3.15,
    orbitElevation: 0.65,
    connectedTo: ['storefront-conversion', 'creator-seeding', 'attribution-reporting'],
  },
  {
    id: 'paid-acquisition',
    index: '04',
    title: 'Full Funnel Paid Ads & Performance Marketing',
    shortLabel: 'Funnel & Paid Ads',
    classification: 'Scalable Buyer Acquisition',
    categories: ['demand', 'conversion'],
    problemSolved:
      'Zero paid ads and zero conversion funnel leave collections exposed to organic feed fluctuations instead of scaling predictably toward 150K to 200K reach.',
    execution:
      'End to end Meta and TikTok performance campaigns, dynamic catalog retargeting, and segmented audience scaling across Pakistan, UAE, KSA, Qatar, and London.',
    commercialOutcome:
      'Drives steady daily storefront traffic and profitable return on ad spend without resorting to margin killing discount codes.',
    monthlyPricePkr: 55000,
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
    monthlyPricePkr: 30000,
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
    monthlyPricePkr: 25000,
    orbitAngleRad: (Math.PI * 10) / 8,
    orbitRadius: 3.35,
    orbitElevation: 0.3,
    connectedTo: ['paid-acquisition', 'whatsapp-concierge', 'attribution-reporting'],
  },
  {
    id: 'creator-seeding',
    index: '07',
    title: 'Creator Seeding & Regional Stylist PR',
    shortLabel: 'Creator PR',
    classification: 'Cultural Authority & Proof',
    categories: ['demand', 'trust'],
    problemSolved:
      'New collections need external editorial validation from respected Pakistani and GCC stylists to accelerate first time buyer trust.',
    execution:
      'Curated gifting program to vetted Pakistan and UAE fashion tastemakers paired with trackable campaign links and collaborative styling reels.',
    commercialOutcome:
      'Expands social proof beyond owned channels and feeds fresh high converting user content into paid retargeting.',
    monthlyPricePkr: 25000,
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
      'Vanity metrics like views and likes hide which garments, Reels, and regions actually produce fulfilled PKR sales.',
    execution:
      'Server side Meta pixel, GA4 e commerce events, WhatsApp assisted order tagging, and monthly executive revenue briefings.',
    commercialOutcome:
      'Every marketing rupee is tied directly to real orders, average basket size, and stock sell through velocity.',
    monthlyPricePkr: 25000,
    orbitAngleRad: (Math.PI * 14) / 8,
    orbitRadius: 3.3,
    orbitElevation: 0.2,
    connectedTo: ['storefront-conversion', 'local-search-geo', 'vip-loyalty'],
  },
];

export const CHAPTER_05_PILLARS: PillarCard[] = [
  {
    index: '01',
    title: 'Verified Google & Local Directory Trust',
    summary:
      'Establish authoritative brand search presence so collectors looking up fifty seven across Pakistan and Dubai K57 see curated imagery, verified shipping assurance, and glowing buyer reviews.',
    deliverables: [
      'Complete Google Business Profile and regional luxury directory verification',
      'Automated post delivery review requests via WhatsApp after garment arrival',
      'Rich brand knowledge panel signals linking Instagram, official channels, and press',
    ],
  },
  {
    index: '02',
    title: 'Technical SEO, GEO & AI Discovery (AIO)',
    summary:
      'Structure product metadata and editorial guides so both Google Search and AI shopping assistants recommend fifty seven for conscious abayas and hand embroidered mukhawars.',
    deliverables: [
      'Product schema markup covering pricing, availability, fabric, and global delivery',
      'Editorial brand guides for modest couture craftsmanship and search entity authority',
      'Clean keyword architecture targeting Pakistan, UAE, KSA, Qatar, and UK demand',
    ],
  },
  {
    index: '03',
    title: 'Direct Enquiry & Buyer Conversion Care',
    summary:
      'Turn high intent search and social clicks into smooth orders by aligning sizing clarity, transparent shipping communication, and rapid WhatsApp atelier assistance.',
    deliverables: [
      'Structured DM to WhatsApp conversion routing with instant sizing and fabric guidance',
      'Clear global shipping and custom tailoring communication across every campaign',
      'Tracked conversion tagging connecting search and social discovery directly to sales',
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
    objective: 'Introduce fifty seven craft to high net worth modest fashion shoppers across Pakistan, UAE, GCC, and Europe.',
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
    objective: 'Close orders seamlessly through direct online ordering or white glove WhatsApp tailoring concierge.',
    channelMix: 'Direct Ordering · WhatsApp Concierge & Payment Links',
    conversionMetric: 'Completed PKR Orders & Custom Fitting Deposits',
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
    title: 'Foundation, Brand Audit & Production Launch',
    focus: 'Diagnose Pakistan and K57 Dubai positioning, launch consistent content production, and capture current 15.7K demand immediately.',
    milestones: [
      'Complete Instagram, competitor, and positioning audit across Pakistan and K57 Dubai markets',
      'Deploy server side Meta pixel, GA4 e commerce tracking, and WhatsApp order tagging',
      'Roll out structured DM to WhatsApp concierge scripts and custom sizing templates',
      'Publish foundational SEO, Local SEO, GEO, and AIO schema alongside @byfiftyseven bio conversion upgrades',
    ],
  },
  {
    phaseNumber: 'Phase 02',
    timeframe: 'Months 3 to 4',
    title: 'Demand Acceleration, Creator PR & Search Authority',
    focus: 'Scale high margin acquisition beyond existing followers across Pakistan, UAE, GCC, and global hubs.',
    milestones: [
      'Launch full funnel Meta and TikTok collection campaigns segmented for Pakistan, UAE, KSA, Qatar, and UK',
      'Execute curated creator seeding drops with Pakistani and Khaleeji stylists tied to trackable URLs',
      'Activate 57ers VIP WhatsApp waitlist and early access preview drops',
      'Expand search and AI discovery guides around bespoke modest couture and mukhawars',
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
    metricsTracked: '3 second Reels hold rate, profile visits, saves, and non follower Pakistan and GCC reach',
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
    questionAnswered: 'How much actual PKR revenue did the growth system generate this month?',
    metricsTracked: 'Fulfilled direct orders, WhatsApp assisted sales, average order value, and repeat 57ers share',
  },
];

export const INVESTMENT_CURRENCY = 'PKR';
export const TOTAL_MONTHLY_INVESTMENT = 350000;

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
      'Automated landed duty calculation at checkout across PKR, AED, GBP, USD, SAR, and QAR with live express tracking.',
    pricingNote: 'Custom quotation required',
  },
  {
    index: '03',
    title: 'On Location Editorial Lookbook Campaign Shoot',
    scopeSummary:
      'Full day studio or architectural villa campaign shoot in Pakistan or Dubai with art direction, lighting crew, and multi season asset library.',
    pricingNote: 'Custom quotation required',
  },
];

export const CLIENT_RESPONSIBILITIES: string[] = [
  'Provide timely garment samples, fabric notes, and pricing confirmations prior to new collection launches.',
  'Maintain responsive atelier fulfillment and quality inspection timelines for Pakistan, UAE, and worldwide orders.',
  'Fund paid media ad spend directly through the brand ad account (media spend remains separate from the monthly retainer).',
  'Designate one primary decision maker for weekly creative sign offs and monthly executive commercial reviews.',
];

export function formatPkr(amount: number): string {
  return `${INVESTMENT_CURRENCY} ${amount.toLocaleString('en-US')}`;
}
