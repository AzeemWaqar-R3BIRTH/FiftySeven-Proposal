export interface AgencyInfo {
  name: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  websiteUrl: string;
  websiteLabel: string;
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
    '15.7K Followers & Meta Verified Presence (@byfiftyseven)',
    '134 Curated Lookbook Posts & High Engagement Reels',
    '7 Signature Story Highlights (Abayas, 57ers, Mukhawar, Sportwear, Outfits, Redesigned)',
    'Worldwide Shipping & Direct Domain Ownership (Official UAE Storefront)',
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
    eyebrow: 'Chapter 04 · Interactive 3D System Blueprint',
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
  '15.7K followers already admire your couture Reels, yet why do ready buyers hit a Coming Soon storefront while louder UAE maisons capture instant checkouts?';

export const CHAPTER_01_SUBHOOK =
  'fifty seven possesses rare aesthetic authority across hand embroidered mukhawars, pastel lace abayas, and conscious everyday silhouettes. Without a frictionless commercial engine bridging Reels curiosity into direct global checkout, high intent collectors browse your feed and complete their purchase elsewhere.';

export const WAITING_COSTS: PainOrGainCard[] = [
  {
    index: '01',
    title: 'A Coming Soon Storefront Leakage',
    detail:
      'Every bio tap from international GCC and diaspora shoppers lands on an unlaunched storefront placeholder instead of a curated, instant mobile checkout.',
    impactLabel: 'Lost Direct Basket Intent',
  },
  {
    index: '02',
    title: 'Manual DM Bottlenecks at Peak Hours',
    detail:
      'Collectors asking for length adjustments, fabric weights, or mukhawar pricing wait hours in Instagram requests while impulse luxury intent cools off.',
    impactLabel: 'Unanswered High Ticket Inquiries',
  },
  {
    index: '03',
    title: 'Zero Capture on Google & AI Search',
    detail:
      'When buyers search bespoke Emirati mukhawar Dubai or conscious luxury abaya UAE, aggregators and heritage houses claim page one visibility.',
    impactLabel: 'Invisible Organic Demand',
  },
  {
    index: '04',
    title: 'Unmonetized 15.7K Warm Audience',
    detail:
      'Loyal 57ers who engage with Reels drops have no structured VIP waitlist, automated restock alerts, or seasonal pre order capture before Eid and Ramadan.',
    impactLabel: 'Missed Repeat Collector Value',
  },
];

export const IMMEDIATE_GAINS: PainOrGainCard[] = [
  {
    index: '01',
    title: 'Shoppable Luxury Storefront Live',
    detail:
      'Transform the domain link in your bio into a tactile, mobile first digital flagship with transparent sizing guides, worldwide shipping rates, and one tap Apple Pay.',
    impactLabel: '24/7 Global Order Capture',
  },
  {
    index: '02',
    title: 'Reels to Checkout Attribution',
    detail:
      'Pair every new mukhawar, abaya, and sportwear Reel with direct collection links and retargeting sequences that turn views into tracked AED revenue.',
    impactLabel: 'Predictable Drop Velocity',
  },
  {
    index: '03',
    title: 'Concierge WhatsApp Conversion Flow',
    detail:
      'Route custom tailoring questions through structured WhatsApp quick replies with fabric swatches, measurement charts, and instant payment links.',
    impactLabel: 'Faster Custom Order Close',
  },
  {
    index: '04',
    title: '57ers Collector Loyalty System',
    detail:
      'Build an owned database of repeat clients receiving private 48 hour early access to Redesigned and limited couture drops at full retail margin.',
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
    title: 'Broken Bio Link Revenue Dead End',
    detail:
      'Replacing the static Coming Soon screen with an editorial storefront immediately recovers international shoppers who prefer self serve checkout over messaging.',
  },
  {
    index: '02',
    title: 'No Search Engine or AI Recommendation Footprint',
    detail:
      'Structuring schema markup, Arabic and English collection pages, and Google Business credibility ensures search engines recommend fifty seven alongside legacy houses.',
  },
  {
    index: '03',
    title: 'Unstructured Reels Without Funnel Follow Through',
    detail:
      'Adding story sequencing, creator seeding codes, and dynamic catalog retargeting converts passive Reels saves into completed seasonal capsule orders.',
  },
  {
    index: '04',
    title: 'Disconnected DM & WhatsApp Inquiry Handling',
    detail:
      'Consolidating custom sizing requests and order confirmations into a tracked concierge workflow prevents missed messages during busy drop weekends.',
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
    title: 'Couture Reels & Editorial Drop Direction',
    shortLabel: 'Couture Reels',
    classification: 'Demand & Content Engine',
    categories: ['demand'],
    problemSolved:
      'Static garment posts fail to convey the movement of lace, talli embroidery, and silk drape needed to justify couture pricing online.',
    execution:
      'Weekly editorial Reels scripts, macro stitching hooks, styling transitions across Abayas and Mukhawar, and lookbook pacing tailored for saves and shares.',
    commercialOutcome:
      'Higher qualified profile visits and organic reach across UAE, Saudi, and UK modest fashion buyers.',
    monthlyPriceAed: 3200,
    orbitAngleRad: 0,
    orbitRadius: 3.1,
    orbitElevation: 0.55,
    connectedTo: ['paid-acquisition', 'storefront-conversion', 'creator-seeding'],
  },
  {
    id: 'storefront-conversion',
    index: '02',
    title: 'Direct Storefront & Global Checkout Care',
    shortLabel: 'Storefront Care',
    classification: 'Direct Revenue Infrastructure',
    categories: ['conversion'],
    problemSolved:
      'Visitors clicking fifty seven links currently encounter a Coming Soon wall that forces every sale into slow manual DMs.',
    execution:
      'Full mobile luxury catalog launch, collection filtering across 6 product lines, custom length selector, Apple Pay, and multi region shipping rules.',
    commercialOutcome:
      'Converts browsing curiosity into self serve global orders 24 hours a day without losing impulsive luxury buyers.',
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
    title: 'Paid Meta & TikTok Drop Acquisition',
    shortLabel: 'Paid Acquisition',
    classification: 'Scalable Buyer Acquisition',
    categories: ['demand', 'conversion'],
    problemSolved:
      'Organic Instagram reach fluctuates sharply between drops, leaving collection revenue vulnerable to algorithm shifts.',
    execution:
      'Dynamic catalog ads, Reels engager retargeting, and geo segmented luxury lookalike campaigns across Dubai, Abu Dhabi, Riyadh, Doha, and London.',
    commercialOutcome:
      'Steady daily storefront traffic and profitable return on ad spend without resorting to margin killing discount codes.',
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
