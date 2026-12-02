import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CAN_ASSETS, HERO_STATS } from '../data/mizuhaContent';
import { JaliCornerPattern } from './IndianMotifs';
import { MizuhaWordmark } from './MizuhaWordmark';

export const HeroSection: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 900));
        raf = 0;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // While the hero stacks (below lg) the can sits directly above the headline,
  // so its parallax drift is kept tiny — otherwise it slides down over the text.
  const stackedHero = typeof window !== 'undefined' && window.innerWidth < 1024;
  const canParallaxY = scrollY * (stackedHero ? 0.015 : 0.14);
  const canTiltDeg = -9 + scrollY * 0.012;

  const marqueeText =
    '• PURE WATER, ZERO PLASTIC • INFINITELY RECYCLABLE • PROUDLY MADE IN INDIA • PURE WATER, ZERO PLASTIC • INFINITELY RECYCLABLE • CRAFTED IN INDIA ';

  return (
    <section
      id="top"
      className="relative bg-[#B7D5EA] pt-16 sm:pt-20 overflow-x-clip"
    >
      {/* Subtle Architectural Indian Jali Lattice Corners Uniting Home & ESG Craft */}
      <JaliCornerPattern className="pointer-events-none absolute top-14 left-0 w-44 h-44 text-[#0A4D9C] opacity-[0.06]" />
      <JaliCornerPattern className="pointer-events-none absolute top-14 right-0 w-44 h-44 text-[#0A4D9C] opacity-[0.06]" />

      {/* Top Hero Stage */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Giant Centered Brand Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="mt-10 sm:mt-6 w-[min(600px,80vw)] text-[#0A4D9C]">
            <MizuhaWordmark />
          </div>
        </motion.div>

        {/* Three-Column Hero Composition: Stat Bubbles | Tilted Hero Can | PURE MEETS PLANET */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 pb-16 sm:pb-24 lg:pb-28">
          {/* Left Column: Handwritten Annotation + 3 Cleanly Spaced White Stat Circles */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 relative flex flex-col items-center lg:items-start"
          >
            {/* Handwritten Script Callout — dropped a little on mobile */}
            <div className="flex items-start gap-2 mb-3 mt-6 sm:mt-0 lg:ml-2">
              <p className="font-hand text-2xl sm:text-[26px] leading-[1.05] text-[#0A4D9C] -rotate-3">
                Pure Hydration,
                <br />
                Indian Craft
              </p>
              <svg
                viewBox="0 0 64 42"
                fill="none"
                className="w-12 h-8 text-[#0A4D9C] mt-2 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M4 10C22 6 44 12 56 34"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M47 32L57 35L57 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Arc of 3 Crisp White Circular Stat Bubbles (Zero Text Overlap) */}
            <div className="relative w-full max-w-[330px] h-[300px] sm:h-[325px]">
              {/* Bubble 1: Top Right (0 kcal) — dropped a little on mobile */}
              <div className="absolute top-5 sm:top-0 right-1 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white ring-1 ring-[#D98A2B]/20 shadow-[0_14px_34px_-12px_rgba(10,77,156,0.18)] flex flex-col items-center justify-center text-center p-3 transition-transform duration-300 hover:-translate-y-1">
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A4D9C] tabular-nums leading-none">
                  {HERO_STATS[0].value}
                </span>
                <span className="mt-1 text-xs font-medium text-[#356396]">
                  {HERO_STATS[0].label}
                </span>
              </div>

              {/* Bubble 2: Mid Left (100% Recyclable Alu) */}
              <div className="absolute top-[64px] left-0 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white ring-1 ring-[#D98A2B]/20 shadow-[0_14px_34px_-12px_rgba(10,77,156,0.18)] flex flex-col items-center justify-center text-center p-3 transition-transform duration-300 hover:-translate-y-1">
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A4D9C] tabular-nums leading-none">
                  {HERO_STATS[1].value}
                </span>
                <span className="mt-1 text-xs font-medium text-[#356396]">
                  {HERO_STATS[1].label}
                </span>
              </div>

              {/* Bubble 3: Bottom Center-Right (6-Stage Cascade) */}
              <div className="absolute bottom-0 left-[118px] sm:left-[126px] w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white ring-1 ring-[#D98A2B]/20 shadow-[0_14px_34px_-12px_rgba(10,77,156,0.18)] flex flex-col items-center justify-center text-center p-3 transition-transform duration-300 hover:-translate-y-1">
                <span className="font-display text-xl sm:text-2xl font-extrabold text-[#0A4D9C] tabular-nums leading-none">
                  {HERO_STATS[2].value}
                </span>
                <span className="mt-1 text-[11px] font-medium text-[#356396]">
                  {HERO_STATS[2].label}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Center Column: Hero Tilted Mizuha Aluminium Can (Actual Product Photo) */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 relative flex justify-center items-center z-20"
          >
            <div
              className="relative will-change-transform"
              style={{
                transform: `translate3d(0, ${canParallaxY}px, 0) rotate(${canTiltDeg}deg)`,
              }}
            >
              {/* Soft elliptical contact shadow */}
              <div
                aria-hidden="true"
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[136px] h-[28px] sm:w-[170px] sm:h-[34px] rounded-full bg-[#07366F]/25 blur-xl"
              />
              <img
                src={CAN_ASSETS.front}
                alt="Mizuha 300ml Pure Drinking Water Matte Aluminium Can"
                referrerPolicy="no-referrer"
                className="w-[150px] sm:w-[220px] lg:w-[235px] h-auto object-contain drop-shadow-[0_28px_36px_rgba(7,54,111,0.28)] select-none"
              />
            </div>
          </motion.div>

          {/* Right Column: Bold Stacked Display Headline + Copy + Hand-Drawn Squiggle */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.9] text-[3.4rem] sm:text-[4.4rem] xl:text-[5rem] text-balance">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(10,77,156,0.12)]">
                PURE
              </span>
              <span className="block text-[#0A4D9C]">MEETS</span>
              <span className="block text-[#0A4D9C]">PLANET</span>
            </h1>

            <p className="mt-5 max-w-[330px] text-sm sm:text-[15px] leading-relaxed text-[#0C3F7D] font-medium">
              Our Mizuha 300ml Drinking Water pairs 3-stage RO, UV &amp; ozonation purification with infinitely
              recyclable aluminium cans—proudly made in India for crisp, plastic-free
              hydration.
            </p>

            {/* Hand-drawn wave squiggle accent */}
            <svg
              viewBox="0 0 110 18"
              fill="none"
              className="w-24 h-4 mt-3 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 12C18 3 34 16 52 8C69 1 85 15 107 6"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Signature Curved Arch Marquee Ribbon transitioning Hero (#B7D5EA) into Canvas (#EDF5FB) */}
      <div className="relative w-full -mt-12 sm:-mt-20 lg:-mt-24 z-10 overflow-hidden select-none">
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[140px] sm:h-[200px] lg:h-[240px] block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Pale Canvas Fill Below the Arch */}
          <path d="M-40 240 V190 Q720 -25 1480 190 V240 Z" fill="#EDF5FB" />

          {/* Thick Outer White Halo Band */}
          <path
            d="M-80 198 Q720 -20 1520 198"
            stroke="#FFFFFF"
            strokeWidth="76"
            strokeLinecap="round"
            fill="none"
          />

          {/* Inner Deep Cobalt Ribbon Band */}
          <path
            id="mizuha-arch-path"
            d="M-80 202 Q720 -16 1520 202"
            stroke="#0A4D9C"
            strokeWidth="44"
            strokeLinecap="round"
            fill="none"
          />

          {/* Curved Moving Marquee Typography */}
          <text
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="800"
            letterSpacing="2.4"
            className="font-display uppercase"
            dy="8"
          >
            <textPath href="#mizuha-arch-path" startOffset="0%">
              {marqueeText}
              <animate
                attributeName="startOffset"
                from="-28%"
                to="2%"
                dur="16s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
};
