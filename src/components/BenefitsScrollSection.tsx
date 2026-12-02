import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Droplets, Leaf, Recycle, Snowflake } from 'lucide-react';
import { BENEFIT_CARDS, CAN_ASSETS } from '../data/mizuhaContent';
import { clamp01, computeTrioRevealProgress } from '../utils/scrollChoreography';
import { MizuhaCanStage } from './MizuhaCanStage';

const BenefitIcon: React.FC<{ type: 'droplet' | 'recycle' | 'snowflake' | 'leaf' }> = ({ type }) => {
  switch (type) {
    case 'droplet':
      return <Droplets className="w-6 h-6 text-[#0A4D9C] stroke-[1.75]" />;
    case 'recycle':
      return <Recycle className="w-6 h-6 text-[#0A4D9C] stroke-[1.75]" />;
    case 'snowflake':
      return <Snowflake className="w-6 h-6 text-[#0A4D9C] stroke-[1.75]" />;
    case 'leaf':
      return <Leaf className="w-6 h-6 text-[#0A4D9C] stroke-[1.75]" />;
  }
};

export const BenefitsScrollSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);
  const renderTriggerRef = useRef<() => void>(() => {});
  const flankRef = useRef<HTMLDivElement | null>(null);
  const [trioProgress, setTrioProgress] = useState(0);

  const registerTrigger = useCallback((fn: () => void) => {
    renderTriggerRef.current = fn;
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const p = clamp01(raw);
      progressRef.current = p;

      renderTriggerRef.current();

      const nextTrio = computeTrioRevealProgress(p);
      setTrioProgress((prev) => (Math.abs(prev - nextTrio) > 0.015 ? nextTrio : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="benefits"
      ref={trackRef}
      className="relative bg-[#EDF5FB] overflow-x-clip"
    >
      {/* Sweeping Continuous Thick White SVG Winding Ribbon Path (Matches 00:17–00:31 of reference video) */}
      <svg
        viewBox="0 0 1440 3400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      >
        <path
          d="M-120 140 C 320 40, 260 560, 740 520 C 1220 480, 1460 880, 960 1080 C 440 1280, -80 1160, 140 1540 C 380 1940, 1340 1720, 1280 2180 C 1220 2640, 260 2500, 620 2940"
          stroke="#FFFFFF"
          strokeWidth="44"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Sticky 100vh Mizuha Aluminium Can Product-Image Stage Layer (sits behind all copy) */}
      <div className="sticky top-0 h-screen w-full z-10 pointer-events-none flex items-center justify-center">
        <div className="w-full h-full max-w-[1380px] mx-auto relative">
          <MizuhaCanStage
            progressRef={progressRef}
            onRegisterRenderTrigger={registerTrigger}
            settleTargetRef={flankRef}
          />
        </div>
      </div>

      {/* Scrollable Content Layers Floating Alongside & Behind/Around the Sticky Can */}
      <div className="relative -mt-[100vh] max-w-[1320px] mx-auto px-4 sm:px-8 pt-20 sm:pt-28">
        {/* 4 Alternating Tilted Benefit Cards (always painted above the can so copy stays readable) */}
        <div className="relative z-20 space-y-48 sm:space-y-72 lg:space-y-80">
          {BENEFIT_CARDS.map((card) => {
            const isRight = card.side === 'right';
            return (
              <div
                key={card.id}
                className={`relative flex flex-col lg:flex-row items-center ${
                  isRight ? 'lg:justify-end' : 'lg:justify-start'
                }`}
              >
                {/* Optional Handwritten Margin Note on the opposite flank (matches "More than Coffee Lovers ♡") */}
                {card.marginNote && !isRight && (
                  <div className="hidden lg:flex items-center justify-center order-2 lg:ml-auto lg:mr-8">
                    <p className="font-hand text-3xl text-[#0A4D9C] -rotate-6 whitespace-nowrap">
                      {card.marginNote}
                    </p>
                  </div>
                )}

                <motion.article
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transform: `rotate(${card.tiltDeg}deg)` }}
                  className="relative w-full max-w-[440px] bg-[#A8CBE4] rounded-[20px] px-7 sm:px-9 pt-12 pb-9 text-center shadow-[0_20px_48px_-18px_rgba(10,77,156,0.22)]"
                >
                  {/* Circular Top Crest Icon Bridging Top Card Edge */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white shadow-[0_6px_18px_rgba(10,77,156,0.14)] flex items-center justify-center border border-[#D6E8F7]"
                  >
                    <BenefitIcon type={card.icon} />
                  </div>

                  {/* Bold White Stacked Display Card Headline */}
                  <h3 className="font-display font-extrabold uppercase tracking-tight leading-[0.94] text-[2.4rem] sm:text-[3.2rem] text-white">
                    <span className="block">{card.titleLine1}</span>
                    <span className="block">{card.titleLine2}</span>
                  </h3>

                  {/* Hand-drawn Accent Oval Highlight around key phrase */}
                  <div className="relative inline-block mt-5 mb-2">
                    <span className="relative z-10 text-sm sm:text-base font-bold text-[#07366F]">
                      {card.highlightPhrase}
                    </span>
                    <svg
                      viewBox="0 0 210 34"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+24px)] h-[calc(100%+12px)] text-white/90 pointer-events-none"
                    >
                      <ellipse
                        cx="105"
                        cy="17"
                        rx="98"
                        ry="13"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeDasharray="420"
                      />
                    </svg>
                  </div>

                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#083B78] font-medium max-w-[360px] mx-auto">
                    {card.body}
                  </p>
                </motion.article>
              </div>
            );
          })}
        </div>

        {/* Final Stage: Trio Reveal ("Water, just the way nature meant it. / Pick your chilled pack?") */}
        <div className="relative pt-44 sm:pt-60 pb-20 sm:pb-28 min-h-[100vh] flex flex-col items-center justify-between">
          {/* Massive Centered Headline (always painted above the can so no letters are hidden) */}
          <div className="relative z-30 text-center max-w-4xl mx-auto px-2">
            <h2 className="font-display font-bold tracking-tight leading-[1.03] text-[2.4rem] sm:text-[3.8rem] lg:text-[4.6rem] text-[#0A4D9C] text-balance">
              <span className="block">Water, just the</span>
              <span className="block">way nature meant it.</span>
              <span className="block text-[#3E89D1] mt-1">Pick your chilled pack?</span>
            </h2>
          </div>

          {/* Floating Ambient Left & Right Callouts + Rising Flanking Cans */}
          <div className="relative w-full max-w-[1160px] mx-auto mt-10 sm:mt-16 h-[320px] sm:h-[380px] flex items-end justify-center">
            {/* Left Floating Handwritten Note + Chilled Ice Crystal Illustration */}
            <div
              className="hidden md:flex flex-col items-start absolute left-2 lg:left-6 top-0 z-30 animate-mizuha-float"
              style={{
                opacity: Math.max(0.25, trioProgress),
                transform: `translate3d(0, ${(1 - trioProgress) * 32}px, 0)`,
              }}
            >
              <div className="w-16 h-16 rounded-2xl bg-white shadow-[0_14px_30px_-10px_rgba(10,77,156,0.2)] flex items-center justify-center -rotate-12 mb-3">
                <Snowflake className="w-8 h-8 text-[#3E89D1] stroke-[1.75]" />
              </div>
              <span className="font-hand text-2xl text-[#0A4D9C] -rotate-6 leading-tight">
                Chilled 4°C
                <br />
                Crisp Finish
              </span>
              <svg
                viewBox="0 0 60 36"
                fill="none"
                className="w-12 h-7 text-[#0A4D9C] mt-1"
                aria-hidden="true"
              >
                <path
                  d="M4 6C20 8 38 14 52 30"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M44 29L53 31L52 22"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Right Floating Handwritten Note + Pure Water Droplet Emblem */}
            <div
              className="hidden md:flex flex-col items-end absolute right-2 lg:right-6 top-2 z-30 animate-mizuha-float-delayed"
              style={{
                opacity: Math.max(0.25, trioProgress),
                transform: `translate3d(0, ${(1 - trioProgress) * 32}px, 0)`,
              }}
            >
              <div className="w-16 h-16 rounded-2xl bg-white shadow-[0_14px_30px_-10px_rgba(10,77,156,0.2)] flex items-center justify-center rotate-12 mb-3">
                <Droplets className="w-8 h-8 text-[#0A4D9C] stroke-[1.75]" />
              </div>
              <span className="font-hand text-2xl text-[#0A4D9C] rotate-6 text-right leading-tight">
                300ml Sleek
                <br />
                Made in India
              </span>
              <svg
                viewBox="0 0 60 36"
                fill="none"
                className="w-12 h-7 text-[#0A4D9C] mt-1"
                aria-hidden="true"
              >
                <path
                  d="M56 6C40 8 22 14 8 30"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M16 29L7 31L8 22"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Two Flanking Mizuha Cans Rising Smoothly on Left & Right (behind the centre can).
                The centre can settles onto this row's baseline at the end of the choreography. */}
            <div
              ref={flankRef}
              className="relative flex items-end justify-center gap-24 sm:gap-48 lg:gap-64 w-full"
            >
              <div
                className="transition-transform duration-300 ease-out will-change-transform"
                style={{
                  opacity: Math.min(1, trioProgress * 1.25 + 0.15),
                  transform: `translate3d(0, ${(1 - trioProgress) * 90}px, 0) rotate(-6deg)`,
                }}
              >
                <img
                  src={CAN_ASSETS.left}
                  alt="Mizuha aluminium can left sun and wave view"
                  referrerPolicy="no-referrer"
                  className="w-[100px] sm:w-[140px] lg:w-[155px] h-auto object-contain drop-shadow-[0_22px_28px_rgba(7,54,111,0.2)] select-none"
                />
              </div>

              <div
                className="transition-transform duration-300 ease-out will-change-transform"
                style={{
                  opacity: Math.min(1, trioProgress * 1.25 + 0.15),
                  transform: `translate3d(0, ${(1 - trioProgress) * 90}px, 0) rotate(6deg)`,
                }}
              >
                <img
                  src={CAN_ASSETS.right}
                  alt="Mizuha aluminium can right cloud and wave view"
                  referrerPolicy="no-referrer"
                  className="w-[100px] sm:w-[140px] lg:w-[155px] h-auto object-contain drop-shadow-[0_22px_28px_rgba(7,54,111,0.2)] select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
