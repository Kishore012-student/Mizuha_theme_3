import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Droplets,
  Globe2,
  Landmark,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CAN_ASSETS, FACILITY_DETAILS, PackProduct } from '../data/mizuhaContent';
import {
  CIRCULAR_LOOP_STEPS,
  ESG_ASSETS,
  ESG_PILLARS,
  EsgPillarKey,
  LIFECYCLE_MATRIX,
} from '../data/esgContent';
import {
  JaliCornerPattern,
  KaveriOriginSeal,
  KolamWaveDivider,
  LotusCrestMedallion,
} from './IndianMotifs';
import { PillActionButton } from './MizuhaWordmark';
import { EsgImpactCalculator } from './EsgImpactCalculator';

interface EsgPageProps {
  onBackHome: () => void;
  onAddPack: (pack: PackProduct) => void;
  onOpenShop: () => void;
}

const PillarIcon: React.FC<{ id: EsgPillarKey }> = ({ id }) => {
  switch (id) {
    case 'environmental':
      return <Globe2 className="w-5 h-5" />;
    case 'social':
      return <Users className="w-5 h-5" />;
    case 'governance':
      return <Landmark className="w-5 h-5" />;
  }
};

export const EsgPage: React.FC<EsgPageProps> = ({ onBackHome, onAddPack, onOpenShop }) => {
  const [activePillar, setActivePillar] = useState<EsgPillarKey>('environmental');
  const currentPillar = ESG_PILLARS.find((p) => p.id === activePillar) ?? ESG_PILLARS[0];

  const esgMarquee =
    '• ENVIRONMENTAL • SOCIAL • GOVERNANCE • 95% LESS RECYCLING ENERGY • SEBI BRSR CORE READY • PROUDLY MADE IN INDIA ';

  return (
    <div className="bg-[#EDF5FB] text-[#0A4D9C]">
      {/* Section 1: ESG Hero Stage Matching Home Hero Visual Architecture + Subtle Indian Jali Lattice */}
      <section className="relative bg-[#B7D5EA] pt-24 sm:pt-28 overflow-x-clip">
        {/* Subtle Architectural Indian Jali Geometric Corner Motifs */}
        <JaliCornerPattern className="pointer-events-none absolute top-14 left-0 w-44 h-44 text-[#0A4D9C] opacity-[0.07]" />
        <JaliCornerPattern className="pointer-events-none absolute top-14 right-0 w-44 h-44 text-[#0A4D9C] opacity-[0.07]" />

        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10 pb-16 sm:pb-24">
          {/* Breadcrumb Back Navigation + Indian Triad Kicker */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A4D9C] hover:text-[#07366F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Mizuha Home</span>
            </button>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A4D9C]/85">
              <span>Environmental</span>
              <span aria-hidden="true" className="text-[#D98A2B]">
                ·
              </span>
              <span>Social</span>
              <span aria-hidden="true" className="text-[#D98A2B]">
                ·
              </span>
              <span>Governance</span>
              <span aria-hidden="true" className="text-[#D98A2B]">
                ·
              </span>
              <span>ESG Impact Report</span>
            </div>
          </div>

          {/* 2-Column Hero Grid */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left 7 Cols: Headline, Narrative, Stat Bubbles, Primary Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="font-hand text-2xl sm:text-3xl text-[#0A4D9C] -rotate-1">
                From the Kaveri Delta to a Circular India
              </p>

              <h1 className="mt-2 font-display font-extrabold uppercase tracking-tight leading-[0.92] text-[3rem] sm:text-[4.4rem] lg:text-[5rem] text-balance">
                <span className="block text-white drop-shadow-[0_2px_10px_rgba(10,77,156,0.12)]">
                  PURE WATER.
                </span>
                <span className="block text-[#0A4D9C]">CIRCULAR</span>
                <span className="block text-[#0A4D9C]">INDIA.</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#0C3F7D] font-medium">
                Every 300ml snow-white Mizuha aluminium can is engineered as a real ESG
                contribution—eliminating single-use PET microplastics, empowering India&apos;s
                grassroots waste-picker recycling economy, and giving Indian enterprises verifiable
                SEBI BRSR Core circularity.
              </p>

              {/* 3 Clean White Impact Bubbles Echoing Home Hero */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {[
                  { value: '95%', label: 'Recycling Energy Saved' },
                  { value: '60 Days', label: 'Can-to-Can Loop' },
                  { value: '0%', label: 'Microplastics' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white shadow-[0_14px_34px_-12px_rgba(10,77,156,0.18)] flex flex-col items-center justify-center text-center p-3"
                  >
                    <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A4D9C] tabular-nums leading-none">
                      {stat.value}
                    </span>
                    <span className="mt-1.5 text-[11px] font-medium text-[#356396] leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PillActionButton
                  label="Switch to Mizuha"
                  onClick={onOpenShop}
                  size="lg"
                  ariaLabel="Open Mizuha pack shop"
                />
                <a
                  href="#esg-calculator"
                  className="px-5 py-2.5 rounded-full bg-white/85 text-[#0A4D9C] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  Calculate Your Impact
                </a>
              </div>
            </motion.div>

            {/* Right 5 Cols: Real Mizuha Product Cans + Aluminium Recycling Callouts */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative flex flex-col items-center"
            >
              <div className="relative w-full max-w-[420px] rounded-[28px] bg-white/50 p-6 sm:p-8 border border-white/80 shadow-[0_24px_60px_-24px_rgba(10,77,156,0.22)]">
                <div className="flex items-center justify-between text-xs font-semibold text-[#0A4D9C]">
                  <span>300ml Sleek Vessel</span>
                  <span className="text-[#B66A14]">Made in India</span>
                </div>

                <div className="mt-5 flex items-end justify-center gap-3 sm:gap-5 h-[265px] sm:h-[300px]">
                  <img
                    src={CAN_ASSETS.front}
                    alt="Mizuha 300ml front snow-white aluminium can"
                    referrerPolicy="no-referrer"
                    className="h-[255px] sm:h-[290px] w-auto object-contain -rotate-3 drop-shadow-[0_22px_28px_rgba(7,54,111,0.24)]"
                  />
                  <img
                    src={CAN_ASSETS.back}
                    alt="Mizuha 300ml back label showing alu infinite recycle symbol, FSSAI 100% veg dot, and Indian bottling facility"
                    referrerPolicy="no-referrer"
                    className="h-[235px] sm:h-[268px] w-auto object-contain rotate-3 drop-shadow-[0_22px_28px_rgba(7,54,111,0.22)]"
                  />
                </div>

                <div className="mt-5 pt-4 border-t border-[#0A4D9C]/12 flex items-center justify-between text-xs font-semibold text-[#0C3F7D]">
                  <span>BPA-NI Food-Grade Liner</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-800">
                    <span className="w-3.5 h-3.5 border-2 border-emerald-700 flex items-center justify-center rounded-[2px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
                    </span>
                    100% Veg · Alu
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Signature Curved Arch Marquee Ribbon Transitioning Into #EDF5FB */}
        <div className="relative w-full -mt-8 sm:-mt-14 z-10 overflow-hidden select-none">
          <svg
            viewBox="0 0 1440 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-[120px] sm:h-[180px] block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M-40 220 V175 Q720 -25 1480 175 V220 Z" fill="#EDF5FB" />
            <path
              d="M-80 182 Q720 -20 1520 182"
              stroke="#FFFFFF"
              strokeWidth="72"
              strokeLinecap="round"
              fill="none"
            />
            <path
              id="mizuha-esg-arch"
              d="M-80 186 Q720 -16 1520 186"
              stroke="#0A4D9C"
              strokeWidth="42"
              strokeLinecap="round"
              fill="none"
            />
            <text
              fill="#FFFFFF"
              fontSize="22"
              fontWeight="800"
              letterSpacing="2.2"
              className="font-display uppercase"
              dy="7"
            >
              <textPath href="#mizuha-esg-arch" startOffset="0%">
                {esgMarquee}
                <animate
                  attributeName="startOffset"
                  from="-26%"
                  to="2%"
                  dur="18s"
                  repeatCount="indefinite"
                />
              </textPath>
            </text>
          </svg>
        </div>
      </section>

      {/* Section 2: Interactive E · S · G Pillar Deep-Dive (Prakriti · Samaj · Niti) */}
      <section id="esg-pillars" className="relative pt-10 sm:pt-14 pb-16 sm:pb-24 px-4 sm:px-8">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display font-bold tracking-tight leading-[1.06] text-[2.2rem] sm:text-[3.3rem] text-[#0A4D9C] text-balance">
              How one 300ml can advances{' '}
              <span className="text-[#3E89D1]">Environmental, Social &amp; Governance</span> goals.
            </h2>
          </div>

          <KolamWaveDivider className="my-8" />

          {/* Clean Interactive Pillar Selector Tabs */}
          <div
            role="tablist"
            aria-label="ESG Pillars"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {ESG_PILLARS.map((pillar) => {
              const isSelected = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillar(pillar.id)}
                  className={`inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0A4D9C] ${
                    isSelected
                      ? 'bg-[#0A4D9C] text-white shadow-[0_12px_28px_-10px_rgba(10,77,156,0.5)]'
                      : 'bg-white text-[#0A4D9C] hover:bg-[#D8ECFA] shadow-xs'
                  }`}
                >
                  <PillarIcon id={pillar.id} />
                  <span>
                    {pillar.letter} · {pillar.englishTitle.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Editorial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPillar.id}
              data-testid={`esg-pillar-panel-${currentPillar.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 bg-white rounded-[28px] overflow-hidden shadow-[0_24px_64px_-24px_rgba(10,77,156,0.16)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left 5 Cols: Editorial Imagery + Key Proof Stat */}
              <div className="lg:col-span-5 relative min-h-[340px] flex flex-col justify-between bg-[#0A4D9C] text-white overflow-hidden">
                <img
                  src={
                    currentPillar.id === 'environmental'
                      ? '/src/assets/images/esg_environmental.jpg'
                      : currentPillar.id === 'social'
                        ? '/src/assets/images/esg_social.jpg'
                        : '/src/assets/images/esg_governance.jpg'
                  }
                  alt={
                    currentPillar.id === 'environmental'
                      ? 'Chilled Mizuha 300ml aluminium water can on a river stone beside a misty Indian river at dawn'
                      : currentPillar.id === 'social'
                        ? 'Mizuha 300ml aluminium water cans at a corporate summit hydration station next to a recycling bin'
                        : 'Mizuha 300ml aluminium water can on a marble boardroom table in a modern glass office'
                  }
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07264D]/92 via-[#07264D]/45 to-[#07264D]/35" />

                <div className="relative z-10 p-7 sm:p-9">
                  <span className="font-display font-extrabold text-sm tracking-wider uppercase text-[#F3B963]">
                    Pillar {currentPillar.letter} · {currentPillar.englishTitle}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl leading-tight text-white">
                    {currentPillar.englishTitle}
                  </h3>
                </div>

                <div className="relative z-10 p-7 sm:p-9 pt-0">
                  <p className="font-display font-extrabold text-5xl sm:text-6xl text-white tabular-nums leading-none">
                    {currentPillar.keyMetricValue}
                  </p>
                  <p className="mt-2 text-sm text-white/90 max-w-xs leading-snug">
                    {currentPillar.keyMetricLabel}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-white/85">
                    {currentPillar.frameworkTags.map((tag, i) => (
                      <React.Fragment key={tag}>
                        {i > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: Detailed Product-Connected ESG Contributions */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0A4D9C] leading-snug">
                  {currentPillar.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#356396]">
                  {currentPillar.summary}
                </p>

                <div className="mt-7 space-y-5">
                  {currentPillar.initiatives.map((item, idx) => (
                    <div
                      key={item.title}
                      className="pt-5 border-t border-[#0A4D9C]/10 first:pt-0 first:border-t-0"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display font-extrabold text-sm text-[#D98A2B] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <h4 className="font-display font-bold text-base sm:text-lg text-[#0A4D9C]">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#285385] pl-7">
                        {item.detail}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-[#3E89D1] pl-7">
                        Connected Mizuha Feature: {item.productLink}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Section 3: The 60-Day Indian Circular Loop (Matching Winding White Ribbon & Tilted Glacial Cards) */}
      <section className="relative py-16 sm:py-24 overflow-x-clip">
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 inset-x-0 w-full h-[260px] z-0"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 220 C 260 60, 480 380, 740 210 C 1000 40, 1180 350, 1520 180"
            stroke="#FFFFFF"
            strokeWidth="36"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-hand text-2xl sm:text-3xl text-[#0A4D9C] -rotate-2 inline-block">
              Circularity Built for India
            </span>
            <h2 className="mt-1 font-display font-bold tracking-tight leading-[1.04] text-[2.2rem] sm:text-[3.3rem] text-[#0A4D9C]">
              The 60-Day Can-to-Can Loop.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CIRCULAR_LOOP_STEPS.map((item, idx) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-[22px] bg-[#A8CBE4] p-7 text-left shadow-[0_18px_40px_-18px_rgba(10,77,156,0.22)] flex flex-col justify-between ${
                  idx % 2 === 0 ? 'lg:-rotate-1' : 'lg:rotate-1 lg:translate-y-4'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full bg-white ring-2 ring-[#D98A2B]/40 text-[#0A4D9C] font-display font-extrabold text-sm tabular-nums flex items-center justify-center shadow-xs">
                      {item.step}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#07366F]/75">
                      {item.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display font-extrabold text-2xl text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#083B78] font-medium">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Interactive ESG & BRSR Impact Calculator */}
      <EsgImpactCalculator onAddPack={onAddPack} />

      {/* Section 5: Packaging Material Lifecycle & Regulatory Matrix */}
      <section className="relative pb-20 sm:pb-28 px-4 sm:px-8">
        <div className="max-w-[1260px] mx-auto relative">
          <LotusCrestMedallion className="absolute -top-9 left-1/2 -translate-x-1/2 z-20" />

          <div className="bg-white rounded-[28px] p-7 sm:p-12 shadow-[0_24px_64px_-24px_rgba(10,77,156,0.16)]">
            <div className="text-center max-w-2xl mx-auto pt-4">
              <h2 className="font-display font-bold tracking-tight text-[2rem] sm:text-[2.8rem] text-[#0A4D9C] leading-tight">
                Material Lifecycle &amp; Indian ESG Reality
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-[#356396]">
                A direct look at how Mizuha&apos;s 300ml matte aluminium can compares to single-use
                PET plastic and heavy glass across Indian climate, recycling, and SEBI BRSR metrics.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-left min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#0A4D9C]/12 text-xs sm:text-sm">
                    <th className="py-4 pr-4 font-semibold text-[#5E82AB]">ESG Dimension</th>
                    <th className="py-4 px-4 font-display font-extrabold text-base text-[#0A4D9C] bg-[#EDF5FB] rounded-t-xl">
                      MIZUHA Aluminium
                    </th>
                    <th className="py-4 px-4 font-semibold text-[#5E82AB]">Single-Use PET Plastic</th>
                    <th className="py-4 pl-4 font-semibold text-[#5E82AB]">Single-Use Glass</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0A4D9C]/8 text-xs sm:text-sm">
                  {LIFECYCLE_MATRIX.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-4 pr-4 font-semibold text-[#0A4D9C]">{row.criterion}</td>
                      <td className="py-4 px-4 font-semibold text-[#07366F] bg-[#EDF5FB]/75">
                        <span className="inline-flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0A4D9C] shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{row.mizuha}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 text-[#4A6E98]">{row.pet}</td>
                      <td className="py-4 pl-4 text-[#4A6E98]">{row.glass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Facility & Governance Transparency Bar */}
            <div className="mt-8 pt-6 border-t border-[#0A4D9C]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#356396]">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#D98A2B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0A4D9C]">Verified Origin:</strong>{' '}
                  {FACILITY_DETAILS.manufacturer} · {FACILITY_DETAILS.address}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Droplets className="w-4 h-4 text-[#3E89D1]" />
                <span>Six-Stage Cascade Purified · FSSAI Compliant · BPA-NI Interior</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
