import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { CAN_ASSETS, PACK_PRODUCTS, PackProduct } from '../data/mizuhaContent';
import { formatINR } from '../utils/cartStore';
import { KolamWaveDivider } from './IndianMotifs';
import { PillActionButton } from './MizuhaWordmark';

interface PackSwitcherSectionProps {
  onAddPack: (pack: PackProduct) => void;
}

export const PackSwitcherSection: React.FC<PackSwitcherSectionProps> = ({ onAddPack }) => {
  const [packIndex, setPackIndex] = useState(1); // Default to Bestselling 12-Pack Home
  const activePack = PACK_PRODUCTS[packIndex];

  const handlePrev = () => {
    setPackIndex((idx) => (idx - 1 + PACK_PRODUCTS.length) % PACK_PRODUCTS.length);
  };

  const handleNext = () => {
    setPackIndex((idx) => (idx + 1) % PACK_PRODUCTS.length);
  };

  return (
    <section
      id="packs"
      className="relative bg-[#EDF5FB] pt-20 sm:pt-28 pb-16 sm:pb-24 overflow-x-clip"
    >
      {/* Subtle Sweeping White Ribbon Curve Behind Right Showcase */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[320px] z-0"
      >
        <path
          d="M920 390 C 1180 390, 1480 280, 1460 110"
          stroke="#FFFFFF"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Giant Section Title Matching "Chunky Flavour / New Taste, Low Sugar" (00:51–00:58) */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display font-extrabold tracking-tight leading-[0.95] text-[3rem] sm:text-[4.6rem] lg:text-[5.5rem] text-[#0A4D9C] text-balance">
            Every Occasion
          </h2>
          <p className="mt-3 font-display font-bold text-xl sm:text-3xl text-[#3E89D1]">
            Same Purity, Smarter Packs
          </p>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#2C588C] max-w-xl mx-auto">
            From your daily desk ritual to eco-conscious Indian weddings and rooftop cafés, choose
            the Mizuha 300ml aluminium pack sized for your moment.
          </p>
          <KolamWaveDivider className="mt-6" />
        </div>

        {/* 3-Zone Pairing Showcase: Left Can Cluster | Center + & Active Pack Details | Right Pack Card + Switcher */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left: 3-Can Mizuha Product Cluster Using User's Attached Can Images */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            {/* Handwritten Note */}
            <div className="self-start sm:ml-6 mb-2 flex items-start gap-2">
              <span className="font-hand text-2xl sm:text-[26px] leading-none text-[#0A4D9C] -rotate-6">
                Pick Your Pack
                <br />
                Combinations
              </span>
              <svg
                viewBox="0 0 48 34"
                fill="none"
                className="w-10 h-7 text-[#0A4D9C] mt-2"
                aria-hidden="true"
              >
                <path
                  d="M4 6C20 4 36 12 42 28"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M34 25L43 29L44 20"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="relative h-[300px] sm:h-[340px] w-full max-w-[380px] flex items-end justify-center">
              <img
                src={CAN_ASSETS.left}
                alt="Mizuha 300ml can left profile"
                referrerPolicy="no-referrer"
                className="w-[105px] sm:w-[122px] h-auto object-contain -mr-10 mb-2 -rotate-12 drop-shadow-[0_18px_24px_rgba(7,54,111,0.16)]"
              />
              <img
                src={CAN_ASSETS.front}
                alt="Mizuha 300ml Drinking Water front can"
                referrerPolicy="no-referrer"
                className="relative z-20 w-[132px] sm:w-[152px] h-auto object-contain drop-shadow-[0_26px_32px_rgba(7,54,111,0.28)]"
              />
              <img
                src={CAN_ASSETS.back}
                alt="Mizuha 300ml can back nutritional table"
                referrerPolicy="no-referrer"
                className="w-[105px] sm:w-[122px] h-auto object-contain -ml-10 mb-2 rotate-12 drop-shadow-[0_18px_24px_rgba(7,54,111,0.16)]"
              />
            </div>
          </div>

          {/* Center: Big White Plus + Active Pack Title, Price & Buy Now CTA */}
          <div className="lg:col-span-3 flex flex-col items-center text-center">
            <div
              aria-hidden="true"
              className="w-16 h-16 flex items-center justify-center text-white drop-shadow-[0_4px_12px_rgba(10,77,156,0.12)] mb-6"
            >
              <Plus className="w-12 h-12 stroke-[2.5]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePack.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <span className="text-xs font-semibold text-[#3E89D1] tracking-wide">
                  {activePack.kicker}
                </span>
                <h3
                  data-testid="active-pack-name"
                  className="mt-1 font-display font-extrabold uppercase tracking-tight leading-[1.02] text-2xl sm:text-3xl text-[#0A4D9C] max-w-[260px]"
                >
                  {activePack.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span
                    data-testid="active-pack-price"
                    className="font-display font-extrabold text-2xl text-[#0A4D9C] tabular-nums"
                  >
                    {formatINR(activePack.priceInr)}
                  </span>
                  <span className="text-sm text-[#5E82AB] line-through tabular-nums">
                    {formatINR(activePack.mrpInr)}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#356396]">{activePack.badgeNote}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6">
              <PillActionButton
                label="Buy now"
                onClick={() => onAddPack(activePack)}
                ariaLabel={`Buy ${activePack.shortName} for ${formatINR(activePack.priceInr)}`}
              />
            </div>
          </div>

          {/* Right: Dynamic Pack Visual Showcase Card + Circular Arrow Switchers */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePack.id}
                initial={{ opacity: 0, x: 24, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -24, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={{ backgroundColor: activePack.accentBg }}
                className="w-full max-w-[400px] rounded-[24px] p-7 sm:p-8 shadow-[0_20px_44px_-16px_rgba(10,77,156,0.2)] border border-white/80"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#356396]">{activePack.volumeLabel}</p>
                    <p className="mt-1 font-display font-extrabold text-xl text-[#0A4D9C] leading-tight">
                      {activePack.tagline}
                    </p>
                  </div>
                  <span className="font-display font-extrabold text-3xl text-[#0A4D9C]/25 tabular-nums">
                    ×{activePack.cansCount}
                  </span>
                </div>

                {/* Mini Can Visual + Specs */}
                <div className="mt-5 flex items-center gap-5">
                  <div className="shrink-0 w-24 h-36 rounded-2xl bg-white/85 p-2 flex items-center justify-center shadow-inner">
                    <img
                      src={CAN_ASSETS.front}
                      alt={activePack.shortName}
                      referrerPolicy="no-referrer"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm text-[#184478] leading-relaxed">
                      {activePack.description}
                    </p>
                    <ul className="space-y-1 pt-1">
                      {activePack.highlightItems.map((hi) => (
                        <li
                          key={hi}
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#0A4D9C]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#3E89D1] shrink-0 stroke-[2.6]" />
                          <span>{hi}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Circular Switcher Buttons + Pack Step Dots */}
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-1.5" role="group" aria-label="Select Mizuha pack">
                {PACK_PRODUCTS.map((pack, idx) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setPackIndex(idx)}
                    aria-label={`Select ${pack.shortName}`}
                    aria-pressed={idx === packIndex}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === packIndex
                        ? 'w-7 bg-[#0A4D9C]'
                        : 'w-2 bg-[#0A4D9C]/25 hover:bg-[#D98A2B]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#356396] tabular-nums">
                {packIndex + 1} / {PACK_PRODUCTS.length}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous pack option"
                  className="w-11 h-11 rounded-full bg-white text-[#0A4D9C] shadow-[0_8px_20px_rgba(10,77,156,0.14)] flex items-center justify-center hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next pack option"
                  className="w-11 h-11 rounded-full bg-white text-[#0A4D9C] shadow-[0_8px_20px_rgba(10,77,156,0.14)] flex items-center justify-center hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
                >
                  <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
