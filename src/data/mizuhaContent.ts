export const CAN_ASSETS = {
  front: '/assets/aistudio/can-front_5fbf18d5.webp',
  back: '/assets/aistudio/can-back_cd6f1046.webp',
  left: '/assets/aistudio/can-left_2b7d0fbd.webp',
  right: '/assets/aistudio/can-right_56168d58.webp',
  top: '/assets/aistudio/can-top_c24739b2.webp',
} as const;

export const EDITORIAL_ASSETS = {
  corporateBoardroom: '/src/assets/images/story_corporate_boardroom.webp',
  corporateEvents: '/src/assets/images/story_corporate_events.webp',
  corporateCampus: '/src/assets/images/story_corporate_campus.webp',
  compareWater: '/src/assets/images/compare_mizuha_can.jpg',
  cleanCrispBanner: '/src/assets/images/banner_mizuha_macro.webp',
} as const;

export interface HeroStat {
  id: string;
  value: string;
  label: string;
}

export const HERO_STATS: HeroStat[] = [
  { id: 'plastic', value: '0%', label: 'Plastic Used' },
  { id: 'recyclable', value: '100%', label: 'Recyclable Alu' },
  { id: 'stages', value: '3-Stage', label: 'RO + UV + Ozone' },
];

export interface StoryCard {
  id: string;
  image: string;
  alt: string;
  caption: string;
  location: string;
  quote: string;
  tiltClass: string;
}

export const STORY_CARDS: StoryCard[] = [
  {
    id: 'boardroom',
    image: EDITORIAL_ASSETS.corporateBoardroom,
    alt: 'Chilled matte white Mizuha aluminium water cans arranged on a corporate boardroom table for executive meetings',
    caption: 'Boardrooms & Executive Meetings.',
    location: 'BKC, Mumbai · Corporate',
    quote: 'Replacing plastic bottles in our boardrooms elevated client hospitality overnight.',
    tiltClass: '-rotate-3 translate-y-4',
  },
  {
    id: 'events',
    image: EDITORIAL_ASSETS.corporateEvents,
    alt: 'Chilled matte white Mizuha aluminium water cans in an ice trough for corporate summits and conferences',
    caption: 'Summits, Conferences & Offsites.',
    location: 'HICC, Hyderabad · Events',
    quote: 'Chills 3× faster for 500+ attendee summits with zero single-use plastic waste.',
    tiltClass: 'rotate-1 translate-y-10',
  },
  {
    id: 'campus',
    image: EDITORIAL_ASSETS.corporateCampus,
    alt: 'Mizuha aluminium canned water served in a modern enterprise campus and co-working lounge',
    caption: 'Enterprise Campuses & Lounges.',
    location: 'Outer Ring Road, Bengaluru · B2B',
    quote: 'Our teams love the crisp taste, and our ESG audit loves the 100% recyclable cans.',
    tiltClass: 'rotate-3 -translate-y-2',
  },
];

export interface BenefitCardData {
  id: string;
  titleLine1: string;
  titleLine2: string;
  highlightPhrase: string;
  body: string;
  side: 'right' | 'left';
  tiltDeg: number;
  icon: 'droplet' | 'recycle' | 'snowflake' | 'leaf';
  marginNote?: string;
}

export const BENEFIT_CARDS: BenefitCardData[] = [
  {
    id: 'pure-taste',
    titleLine1: 'PURE',
    titleLine2: 'TASTE',
    highlightPhrase: '3-stage purification.',
    body: '3-stage RO, UV, and ozonation purification strips chlorine and heavy minerals. Light, crisp hydration—balanced for effortless everyday sipping.',
    side: 'right',
    tiltDeg: 1.6,
    icon: 'droplet',
  },
  {
    id: 'zero-plastic',
    titleLine1: 'ZERO',
    titleLine2: 'PLASTIC',
    highlightPhrase: 'Back on shelves in 60 days.',
    body: 'Infinitely recyclable 300ml aluminium with an FDA-grade BPA-NI inner lining. Zero microplastic leaching, even in warm Indian transit.',
    side: 'left',
    tiltDeg: -1.6,
    icon: 'recycle',
    marginNote: 'Better than PET bottles ♡',
  },
  {
    id: 'chills-faster',
    titleLine1: 'CHILLS',
    titleLine2: 'FASTER',
    highlightPhrase: 'Built for Indian heat.',
    body: 'High-conductivity matte aluminium cools up to 3× faster than plastic or glass—made for Bengaluru afternoons, Chennai summers, and Mumbai commutes.',
    side: 'right',
    tiltDeg: 1.4,
    icon: 'snowflake',
  },
  {
    id: 'pure-for-all',
    titleLine1: 'ZERO',
    titleLine2: 'ADDITIVES',
    highlightPhrase: '100% Vegetarian & Pure.',
    body: '0g sugar, 0g fat, <1mg sodium, and zero animal-derived bone-char filtration. Clean, FSSAI-compliant drinking water crafted for every home.',
    side: 'left',
    tiltDeg: -1.4,
    icon: 'leaf',
  },
];

export interface ComparisonRow {
  benefit: string;
  mizuha: boolean;
  plastic: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { benefit: 'Zero microplastic leaching', mizuha: true, plastic: false },
  { benefit: 'Infinitely recyclable (60-day loop)', mizuha: true, plastic: false },
  { benefit: 'Chills 3× faster in Indian summers', mizuha: true, plastic: false },
  { benefit: 'BPA-NI food-grade protective lining', mizuha: true, plastic: false },
  { benefit: 'UV-light sealed for crisp freshness', mizuha: true, plastic: false },
  { benefit: '3-stage RO + UV + Ozonation purified water', mizuha: true, plastic: false },
];

export interface ReviewItem {
  id: string;
  title: string;
  body: string;
  author: string;
  city: string;
  rating: number;
}

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    title: 'Crispest water I have tasted!',
    body: 'We switched our entire Indiranagar design studio from plastic bottles to Mizuha 300ml cans. It chills in five minutes flat.',
    author: 'Ananya R.',
    city: 'Bengaluru',
    rating: 4.6,
  },
  {
    id: 'r2',
    title: 'Zero plastic aftertaste.',
    body: 'In Chennai heat, plastic bottles always taste warm and strange. Mizuha stays icy cold and completely clean down to the last sip.',
    author: 'Karthik S.',
    city: 'Chennai',
    rating: 4.2,
  },
  {
    id: 'r3',
    title: 'A hit at our sister’s wedding!',
    body: 'Guests kept asking about the snow-white aluminium cans. Looked minimal on every dining table and 100% of the cans were recycled.',
    author: 'Meera N.',
    city: 'Mumbai',
    rating: 4.5,
  },
  {
    id: 'r4',
    title: 'Proudly made in India.',
    body: 'Minimal design that rivals global brands, bottled right here in India. Light, pure, and easy to carry in my gym bag.',
    author: 'Arjun V.',
    city: 'Chennai',
    rating: 3.8,
  },
  {
    id: 'r5',
    title: 'My daily desk staple.',
    body: 'Ordered the 12-pack home case on UPI and got delivery in 48 hours. Zero sugar, <1mg sodium, and looks gorgeous on my desk.',
    author: 'Priya D.',
    city: 'Hyderabad',
    rating: 4.5,
  },
];

export interface PackProduct {
  id: string;
  sku: string;
  kicker: string;
  name: string;
  shortName: string;
  cansCount: number;
  volumeLabel: string;
  priceInr: number;
  mrpInr: number;
  tagline: string;
  description: string;
  accentBg: string;
  accentInk: string;
  badgeNote: string;
  highlightItems: string[];
}

export const PACK_PRODUCTS: PackProduct[] = [
  {
    id: 'pack-6',
    sku: 'MZH-06-300',
    kicker: 'Mizuha Edition',
    name: '6-PACK DAILY RITUAL',
    shortName: '6-Pack Daily (6 × 300ml)',
    cansCount: 6,
    volumeLabel: '6 × 300ml Cans',
    priceInr: 299,
    mrpInr: 360,
    tagline: 'Try plastic-free hydration',
    description:
      'Six snow-white 300ml aluminium cans packed for your morning commute, gym bag, or weekend drive.',
    accentBg: '#D8ECFA',
    accentInk: '#0A4D9C',
    badgeNote: '₹50 / can',
    highlightItems: ['6 × 300ml Matte Cans', 'Chills 3× Faster', 'Zero Plastic Footprint'],
  },
  {
    id: 'pack-12',
    sku: 'MZH-12-300',
    kicker: 'Mizuha Bestseller',
    name: '12-PACK HOME & STUDIO',
    shortName: '12-Pack Home (12 × 300ml)',
    cansCount: 12,
    volumeLabel: '12 × 300ml Cans',
    priceInr: 549,
    mrpInr: 720,
    tagline: 'Free pan-India shipping included',
    description:
      'Our bestselling fridge-ready carton. Built for conscious households, home offices, and boutique design studios.',
    accentBg: '#CBE5F8',
    accentInk: '#0A4D9C',
    badgeNote: 'Free Shipping · ₹46 / can',
    highlightItems: ['12 × 300ml Matte Cans', 'Qualifies for Free Shipping', '3-Stage RO + UV + Ozone Purified'],
  },
  {
    id: 'pack-24',
    sku: 'MZH-24-300',
    kicker: 'Mizuha Hospitality',
    name: '24-PACK CAFE & EVENT CASE',
    shortName: '24-Pack Event Case (24 × 300ml)',
    cansCount: 24,
    volumeLabel: '24 × 300ml Cans',
    priceInr: 999,
    mrpInr: 1440,
    tagline: 'Most value per chilled can',
    description:
      'Stock your rooftop café, yoga retreat, or house gathering with recyclable snow-white aluminium cans.',
    accentBg: '#BFE0F6',
    accentInk: '#07366F',
    badgeNote: 'Save 30% · ₹42 / can',
    highlightItems: ['24 × 300ml Matte Cans', 'Priority Express Dispatch', '100% Curbside Recyclable'],
  },
  {
    id: 'pack-48',
    sku: 'MZH-48-WED',
    kicker: 'Mizuha Celebrations',
    name: '48-PACK UTSAV & WEDDING BOX',
    shortName: '48-Pack Utsav Box (48 × 300ml)',
    cansCount: 48,
    volumeLabel: '48 × 300ml Cans',
    priceInr: 1899,
    mrpInr: 2880,
    tagline: 'Zero-waste Indian weddings & offsites',
    description:
      'Designed for sustainable Indian weddings, sangeets, and corporate summits—replace hundreds of PET bottles effortlessly.',
    accentBg: '#E6F1FA',
    accentInk: '#0A4D9C',
    badgeNote: 'Event Bulk · ₹39.5 / can',
    highlightItems: ['48 × 300ml Matte Cans', 'Zero Single-Use Plastic', 'Dedicated Event Support'],
  },
];

export const NUTRITION_FACTS = [
  { label: 'Energy', value: '0 kcal' },
  { label: 'Protein', value: '0 g' },
  { label: 'Carbohydrate', value: '0 g' },
  { label: 'Total Fat', value: '0 g' },
  { label: 'Sodium', value: '< 1 mg' },
];

export const FACILITY_DETAILS = {
  manufacturer: 'Mizuha Beverages Pvt. Ltd.',
  address: 'Mizuha Beverages Pvt. Ltd., Made in India.',
  phone: '+91 98765 43210',
  email: 'care@mizuha.com',
  website: 'www.mizuha.com',
  shelfLife: '12 Months from the date of Manufacturing. Store in a cool & dry place, away from direct sunlight.',
  netVolume: 'Minimum Volume: 300 ml',
  barcode: '8 904567 890123',
};
