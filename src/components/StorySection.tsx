import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { STORY_CARDS } from '../data/mizuhaContent';
import { JaliCornerPattern, KaveriOriginSeal, KolamWaveDivider } from './IndianMotifs';
import { PillActionButton } from './MizuhaWordmark';

interface StorySectionProps {
  onBuyNow: () => void;
  onOpenEsgPage: () => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ onBuyNow, onOpenEsgPage }) => {
  const [activeCardId, setActiveCardId] = useState<string>('boardroom');

  return (
    <section id="purity" className="relative bg-[#EDF5FB] pt-8 sm:pt-12 pb-16 sm:pb-24 overflow-x-clip">
      <JaliCornerPattern className="pointer-events-none absolute top-4 left-0 w-36 h-36 text-[#0A4D9C] opacity-[0.05]" />
      <JaliCornerPattern className="pointer-events-none absolute top-4 right-0 w-36 h-36 text-[#0A4D9C] opacity-[0.05]" />
      <KaveriOriginSeal className="pointer-events-none hidden lg:block absolute top-10 right-10 w-24 h-24 opacity-80" />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Centered 3-line Editorial Statement matching "You deserve the best. / You deserve More: / Iced Matcha Latte." */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-display font-bold tracking-tight leading-[1.06] text-[2.2rem] sm:text-[3.2rem] lg:text-[3.75rem] text-[#0A4D9C] text-balance">
            <span className="block">You deserve the purest.</span>
            <span className="block">You deserve Mizuha:</span>
            <span className="block text-[#3E89D1]">Canned Drinking Water.</span>
          </h2>
          <KolamWaveDivider className="mt-6" />
        </motion.div>

        {/* Split 2-Column Lifestyle Reels + Editorial Copy */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: 3 Staggered Tilted Polaroid-Style Indian Lifestyle Cards */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[390px] sm:min-h-[470px]">
            <div className="grid grid-cols-3 gap-3 sm:gap-5 items-center w-full max-w-[660px]">
              {STORY_CARDS.map((card, index) => {
                const isActive = activeCardId === card.id;
                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveCardId(card.id)}
                    aria-label={`${card.caption} — ${card.location}`}
                    aria-pressed={isActive}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group relative text-left bg-white p-2 sm:p-2.5 rounded-2xl shadow-[0_18px_40px_-14px_rgba(10,77,156,0.22)] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D9C] ${
                      card.tiltClass
                    } ${
                      isActive
                        ? 'z-20 scale-[1.05] shadow-[0_24px_48px_-14px_rgba(10,77,156,0.34)]'
                        : 'z-10 hover:scale-[1.03] hover:z-20 opacity-95'
                    }`}
                  >
                    <div className="relative aspect-[3/4.3] rounded-xl overflow-hidden bg-[#D8ECFA]">
                      <img
                        src={card.image}
                        alt={card.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Measured bottom scrim for legibility */}
                      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#07264D]/85 via-[#07264D]/40 to-transparent" />

                      {/* Caption Overlay */}
                      <div className="absolute inset-x-2.5 bottom-2.5">
                        <p className="text-[11px] sm:text-xs font-semibold text-white leading-snug">
                          {card.caption}
                        </p>
                        <p className="text-[10px] text-white/80 mt-0.5">{card.location}</p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Mission Statement + Buy CTA + Verified Rating */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start lg:pl-4"
          >
            <p className="font-display font-semibold text-xl sm:text-2xl lg:text-[26px] leading-[1.32] text-[#0A4D9C]">
              Built for boardrooms, corporate summits, and enterprise campuses across India—not
              open retail.
            </p>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#356396]">
              We partner directly with forward-thinking companies, event organizers, and
              hospitality teams to replace single-use PET bottles. Bottled in India with a
              3-stage RO, UV, and ozonation purification process, each 300ml snow-white aluminium can
              features an FDA-grade BPA-NI inner lining and 100% recyclable construction.
            </p>

            {/* Active Story Quote Highlight with Kaveri Brass Left Accent */}
            {STORY_CARDS.filter((c) => c.id === activeCardId).map((active) => (
              <div
                key={active.id}
                className="mt-5 pl-4 border-l-2 border-[#D98A2B] text-xs sm:text-sm text-[#0A4D9C]/90 italic"
              >
                “{active.quote}” — <span className="not-italic font-semibold">{active.location}</span>
              </div>
            ))}

            {/* Corporate CTA + Enterprise Proof Row */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <PillActionButton label="Request Corporate Supply" onClick={onBuyNow} />

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-[#D98A2B]" aria-label="Enterprise Partner Rating 4.4 out of 5">
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="relative inline-block w-4 h-4">
                    <Star className="w-4 h-4 text-[#D98A2B]/30 fill-current" />
                    <span className="absolute inset-0 overflow-hidden w-[45%]">
                      <Star className="w-4 h-4 fill-current" />
                    </span>
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#356396] tabular-nums">
                  4.4 · 120+ Corporate & Event Partners
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Center Handwritten Transition Cue: "Why India loves it ↓" */}
        <div className="mt-16 sm:mt-20 flex flex-col items-center justify-center text-center">
          <span className="font-hand text-2xl sm:text-3xl text-[#0A4D9C] -rotate-2">
            Why India loves it
          </span>
          <svg
            viewBox="0 0 46 66"
            fill="none"
            className="w-10 h-14 text-[#0A4D9C] mt-1"
            aria-hidden="true"
          >
            <path
              d="M28 4C18 16 14 34 22 58"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M14 48L22 60L31 50"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};
