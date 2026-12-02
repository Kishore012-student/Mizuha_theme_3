import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BadgeCheck, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, EDITORIAL_ASSETS } from '../data/mizuhaContent';
import { KolamWaveDivider } from './IndianMotifs';

export const EditorialReviewsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const total = CUSTOMER_REVIEWS.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  const visibleSlots = [
    { item: CUSTOMER_REVIEWS[prevIndex], position: 'left' as const },
    { item: CUSTOMER_REVIEWS[activeIndex], position: 'center' as const },
    { item: CUSTOMER_REVIEWS[nextIndex], position: 'right' as const },
  ];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#1D354A] text-white py-20 sm:py-28 lg:py-32"
    >
      {/* Full-Bleed Moody Iced Water Glass Backdrop (Matches "Clean. Green. Goodness." 00:46–00:50) */}
      <div className="absolute inset-0 z-0">
        <img
          src={EDITORIAL_ASSETS.cleanCrispBanner}
          alt="Crystal-clear glass of iced Mizuha water casting sun caustics across cool slate stone"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim ensuring >= 4.5:1 contrast for top headline and bottom review cards */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C2136]/65 via-[#0C2136]/35 to-[#0A1E33]/85" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col items-center">
        <KolamWaveDivider tone="light" className="mb-4" />
        {/* Top Script Kicker */}
        <p className="font-hand text-2xl sm:text-3xl text-[#F3B963] tracking-wide">
          Pure Indian Hydration
        </p>

        {/* Giant Stacked White Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 text-center font-display font-extrabold tracking-tight leading-[0.94] text-[3.2rem] sm:text-[5rem] lg:text-[6.2rem] text-white drop-shadow-[0_12px_32px_rgba(0,0,0,0.28)] text-balance"
        >
          <span className="block">Clean. Crisp.</span>
          <span className="block">Goodness.</span>
        </motion.h2>

        {/* Breathing Space Revealing the Centered Iced Glass Photo */}
        <div className="h-32 sm:h-44 lg:h-56" aria-hidden="true" />

        {/* Carousel Subheading + Left/Right White Circular Controls */}
        <div className="text-center">
          <p className="font-display font-extrabold uppercase tracking-wider text-lg sm:text-2xl text-white leading-tight">
            DON&apos;T TAKE OUR
            <br />
            WORD FOR IT
          </p>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer review"
              className="w-10 h-10 rounded-full bg-white text-[#0A4D9C] flex items-center justify-center shadow-lg hover:scale-105 hover:bg-[#EDF5FB] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer review"
              className="w-10 h-10 rounded-full bg-white text-[#0A4D9C] flex items-center justify-center shadow-lg hover:scale-105 hover:bg-[#EDF5FB] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowRight className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>
        </div>

        {/* 3-Card Horizontal Review Stage: Center Solid White + Flanking Translucent Glass */}
        <div className="mt-10 w-full grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {visibleSlots.map(({ item, position }) => {
            const isCenter = position === 'center';
            return (
              <article
                key={`${item.id}-${position}`}
                data-testid={isCenter ? 'active-review-card' : `side-review-card-${position}`}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[250px] transition-all duration-300 ${
                  isCenter
                    ? 'bg-white text-[#0A4D9C] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.35)] md:-translate-y-2'
                    : 'bg-white/12 text-white border border-white/25 hidden md:flex'
                }`}
              >
                <div>
                  {/* 5-Star Row */}
                  <div
                    className={`flex items-center gap-1 ${
                      isCenter ? 'text-[#D98A2B]' : 'text-white/90'
                    }`}
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {[0, 1, 2, 3, 4].map((idx) => {
                      const fillFraction = Math.min(1, Math.max(0, item.rating - idx));
                      if (fillFraction >= 1) {
                        return <Star key={idx} className="w-3.5 h-3.5 fill-current" />;
                      }
                      if (fillFraction > 0) {
                        return (
                          <span key={idx} className="relative inline-block w-3.5 h-3.5">
                            <Star
                              className={`w-3.5 h-3.5 fill-current ${
                                isCenter ? 'text-[#D98A2B]/25' : 'text-white/25'
                              }`}
                            />
                            <span
                              className="absolute inset-0 overflow-hidden"
                              style={{ width: `${Math.round(fillFraction * 100)}%` }}
                            >
                              <Star className="w-3.5 h-3.5 fill-current" />
                            </span>
                          </span>
                        );
                      }
                      return (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 fill-current ${
                            isCenter ? 'text-[#D98A2B]/25' : 'text-white/25'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <h3
                    className={`mt-4 font-display font-bold text-xl sm:text-2xl leading-snug ${
                      isCenter ? 'text-[#0A4D9C]' : 'text-white'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${
                      isCenter ? 'text-[#285385]' : 'text-white/90'
                    }`}
                  >
                    {item.body}
                  </p>
                </div>

                {/* Author + Verified Footer */}
                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                    isCenter
                      ? 'border-[#0A4D9C]/12 text-[#0A4D9C]'
                      : 'border-white/15 text-white/90'
                  }`}
                >
                  <span>
                    {item.author} · {item.city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BadgeCheck
                      className={`w-4 h-4 ${isCenter ? 'text-[#3E89D1]' : 'text-[#89C7FF]'}`}
                    />
                    Verified
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
