export const ESG_ASSETS = {
  indianRecycling: '/src/assets/images/esg_indian_recycling_1796123328248.jpg',
  kaveriWatershed: '/src/assets/images/esg_kaveri_watershed_1796123327270.jpg',
} as const;

export type EsgPillarKey = 'environmental' | 'social' | 'governance';

export interface EsgPillarDetail {
  id: EsgPillarKey;
  letter: 'E' | 'S' | 'G';
  sanskritTitle: string;
  englishTitle: string;
  headline: string;
  summary: string;
  keyMetricValue: string;
  keyMetricLabel: string;
  initiatives: {
    title: string;
    detail: string;
    productLink: string;
  }[];
  frameworkTags: string[];
}

export const ESG_PILLARS: EsgPillarDetail[] = [
  {
    id: 'environmental',
    letter: 'E',
    sanskritTitle: 'Environmental',
    englishTitle: 'Environmental Stewardship',
    headline: 'Infinite metal circularity that replaces single-use PET.',
    summary:
      'Every 300ml Mizuha aluminium can replaces a single-use plastic bottle—saving ~95% energy during recycling and eliminating microplastic leaching.',
    keyMetricValue: '95%',
    keyMetricLabel: 'Less energy when recycling aluminium vs. primary smelting',
    initiatives: [
      {
        title: 'Closed-Loop 60-Day Circularity',
        detail:
          'Aluminium retains 100% of its metallurgy forever—returning from Indian collection hubs to chilled shelves in roughly 60 days.',
        productLink: '300ml 100% recyclable matte aluminium can',
      },
      {
        title: 'Zero Microplastics in 40°C+ Transit',
        detail:
          'UV-opaque aluminium walls and an FDA-grade BPA-NI inner lining keep water pure even in warm Indian transit.',
        productLink: 'BPA-NI interior lining + 3-stage RO, UV & ozonation',
      },
    ],
    frameworkTags: ['CPCB Metal & Packaging EPR', 'UN SDG 12 & 14'],
  },
  {
    id: 'social',
    letter: 'S',
    sanskritTitle: 'Social',
    englishTitle: 'Social & Grassroots Impact',
    headline: 'Higher-value livelihoods for India’s recyclers.',
    summary:
      'Clean aluminium commands one of the highest scrap values in India, turning corporate and event hydration into direct grassroots value.',
    keyMetricValue: '₹145/kg',
    keyMetricLabel: 'High scrap recovery incentive driving collection',
    initiatives: [
      {
        title: 'Empowering Local Recyclers',
        detail:
          'Used beverage cans earn higher per-kilogram payouts than mixed PET waste—driving near-total collection at offices and summits.',
        productLink: '13g mono-material can with zero plastic sleeves',
      },
      {
        title: '100% Vegetarian, Zero-Additive Purity',
        detail:
          '3-stage RO, UV, and ozonation purification delivers crisp, FSSAI-compliant drinking water with zero animal-derived media.',
        productLink: 'FSSAI 100% Veg Green Mark & full nutritional disclosure',
      },
    ],
    frameworkTags: ['Waste-Picker Inclusion', 'UN SDG 3 & 8'],
  },
  {
    id: 'governance',
    letter: 'G',
    sanskritTitle: 'Governance',
    englishTitle: 'Governance & Radical Transparency',
    headline: 'Audit-ready transparency built for SEBI BRSR Core.',
    summary:
      'Mizuha equips Indian offices, conferences, and hospitality partners with verifiable, plastic-free hydration data and batch traceability.',
    keyMetricValue: '100%',
    keyMetricLabel: 'Batch-level Indian facility & label traceability',
    initiatives: [
      {
        title: 'SEBI BRSR Core Alignment',
        detail:
          'Replacing single-use PET bottles with Mizuha cans streamlines plastic elimination targets and lowers EPR compliance liability.',
        productLink: 'Quarterly corporate can-volume & plastic-offset certificates',
      },
      {
        title: 'Honest Labeling Without Greenwashing',
        detail:
          'Every can clearly discloses Purified Drinking Water, typical values per 100ml, Made in India facility details, and QR verification.',
        productLink: 'Full back-of-can FSSAI & QR traceability',
      },
    ],
    frameworkTags: ['SEBI BRSR Core Ready', 'FSSAI Transparent Labelling'],
  },
];

export const CIRCULAR_LOOP_STEPS = [
  {
    step: '01',
    title: 'Purified in India',
    subtitle: 'Six-Stage Cascade',
    description:
      'Municipal water undergoes 6-stage filtration in India and is sealed into UV-opaque 300ml BPA-NI matte aluminium cans.',
  },
  {
    step: '02',
    title: 'Chilled 3× Faster',
    subtitle: 'Lower Cooling Load',
    description:
      'High-conductivity aluminium cools rapidly across Indian cafés, offices, and weddings—reducing chiller run-time and energy draw.',
  },
  {
    step: '03',
    title: 'Recovered by Local Recyclers',
    subtitle: 'High-Value Indian Loop',
    description:
      'Because aluminium carries high scrap value, local recyclers and urban MRFs capture and segregate cans instead of landfilling.',
  },
  {
    step: '04',
    title: 'Reborn in 60 Days',
    subtitle: '95% Less Energy',
    description:
      'Sorted cans are remelted into fresh rolled coils using 95% less energy than virgin bauxite mining—ready to chill pure water again.',
  },
];

export const LIFECYCLE_MATRIX = [
  {
    criterion: 'Recyclability & Material Loss',
    mizuha: 'Infinitely recyclable without degradation',
    pet: 'Downcycles after 1–2 cycles; ends in landfills',
    glass: 'Recyclable, but heavy & high melting heat',
  },
  {
    criterion: 'Recycling Energy Savings',
    mizuha: '~95% less energy vs. virgin metal',
    pet: 'High petroleum feedstock dependency',
    glass: '~25–30% savings; very heavy transport fuel',
  },
  {
    criterion: 'Microplastics in 40°C+ Indian Heat',
    mizuha: '0% microplastics · UV-light sealed',
    pet: 'Sheds microplastics & heat-leached oligomers',
    glass: '0% microplastics, but fragile at events',
  },
  {
    criterion: 'Indian Kabadiwala / MRF Recovery Incentive',
    mizuha: 'Very high (~₹145/kg clean aluminium)',
    pet: 'Low scrap value; high litter leakage',
    glass: 'Low scrap value & high breakage hazard',
  },
  {
    criterion: 'SEBI BRSR Core & Zero-Plastic Procurement',
    mizuha: 'Direct PET elimination & circular proof',
    pet: 'Increases plastic EPR liability & EC risk',
    glass: 'Higher Scope 3 freight emissions per litre',
  },
];

export const ESG_CALCULATOR_PRESETS = [
  { id: 'home', label: 'Conscious Home (1 Month)', cans: 36 },
  { id: 'office', label: 'Bengaluru Studio (1 Month)', cans: 1200 },
  { id: 'wedding', label: 'Indian Utsav / Wedding', cans: 3000 },
  { id: 'campus', label: 'Corporate Campus (Quarter)', cans: 15000 },
] as const;
