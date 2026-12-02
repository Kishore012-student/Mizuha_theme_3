import React from 'react';
import { Instagram, Mail, Youtube } from 'lucide-react';
import { CAN_ASSETS, FACILITY_DETAILS } from '../data/mizuhaContent';
import { JaliCornerPattern, KaveriOriginSeal, KolamHairlineBorder } from './IndianMotifs';
import { PillActionButton } from './MizuhaWordmark';

interface BrandFooterProps {
  onOpenShop: () => void;
  onQuickAddEventPack: () => void;
  onOpenEsgPage: () => void;
  onOpenInfo: (tab: 'nutrition' | 'shipping' | 'sustainability') => void;
}

export const BrandFooter: React.FC<BrandFooterProps> = ({
  onOpenShop,
  onQuickAddEventPack,
  onOpenEsgPage,
  onOpenInfo,
}) => {
  return (
    <footer className="relative bg-[#EDF5FB] pt-10 overflow-hidden">
      {/* Sweeping White Ribbon Flowing Into Footer (Matches 01:01–01:03) */}
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none w-full h-[110px] sm:h-[160px] -mt-12 block"
        preserveAspectRatio="none"
      >
        <path
          d="M-80 120 C 260 210, 560 15, 760 110 C 960 205, 1180 40, 1520 110"
          stroke="#FFFFFF"
          strokeWidth="40"
          strokeLinecap="round"
        />
      </svg>

      {/* Main 2-Column Asymmetric Footer Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start relative z-10">
        {/* Left 6 Cols: Soft Glacial Blue Promo Card with Real Attached Cans & Overlapping White Buy Now Pill */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-[24px] bg-[#9EC2DF] pt-10 px-6 sm:px-10 pb-0 overflow-hidden shadow-[0_24px_54px_-22px_rgba(10,77,156,0.28)]">
            <JaliCornerPattern className="pointer-events-none absolute top-0 left-0 w-32 h-32 text-white opacity-[0.14]" />
            <KaveriOriginSeal
              tone="white"
              className="pointer-events-none hidden sm:block absolute top-4 right-4 w-20 h-20 opacity-85"
            />
            <h2 className="relative z-10 text-center font-display font-extrabold uppercase tracking-tight leading-[0.9] text-[2.6rem] sm:text-[3.7rem] text-white">
              <span className="block">PURE</span>
              <span className="block">MEETS</span>
              <span className="block">PLANET</span>
            </h2>

            {/* Front + Back Real Mizuha Aluminium Can Composition */}
            <div className="relative mt-6 flex items-end justify-center gap-4 sm:gap-6 h-[240px] sm:h-[290px]">
              <img
                src={CAN_ASSETS.front}
                alt="Mizuha 300ml front aluminium can"
                referrerPolicy="no-referrer"
                className="h-[235px] sm:h-[285px] w-auto object-contain translate-y-4 drop-shadow-[0_22px_28px_rgba(7,54,111,0.28)]"
              />
              <img
                src={CAN_ASSETS.back}
                alt="Mizuha 300ml back label with Indian bottling facility and nutrition facts"
                referrerPolicy="no-referrer"
                className="h-[195px] sm:h-[235px] w-auto object-contain translate-y-4 drop-shadow-[0_18px_22px_rgba(7,54,111,0.24)]"
              />
            </div>
          </div>

          {/* Overlapping White Pill Button at Bottom Center */}
          <div className="relative z-20 -mt-6 flex justify-center">
            <PillActionButton
              label="Request Corporate Supply"
              variant="white"
              size="lg"
              onClick={onOpenShop}
              ariaLabel="Request Corporate Supply of Mizuha Water"
            />
          </div>
        </div>

        {/* Right 6 Cols: Quick Links, Corporate Info & Socials */}
        <div className="lg:col-span-6 flex flex-col justify-between lg:pl-6 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Column 1: Quick Links */}
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#0A4D9C]/70">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0A4D9C]">
                <li>
                  <a
                    href="#purity"
                    className="hover:text-[#3E89D1] underline-offset-4 hover:underline transition-colors"
                  >
                    Corporate &amp; Events
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenShop}
                    className="hover:text-[#3E89D1] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    Request Corporate Supply
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onQuickAddEventPack}
                    className="hover:text-[#3E89D1] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    Event &amp; Summit Packs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenEsgPage}
                    className="hover:text-[#3E89D1] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    ESG &amp; SEBI BRSR Report
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Standards & Info */}
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#0A4D9C]/70">
                Standards &amp; Info
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0A4D9C]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('nutrition')}
                    className="hover:text-[#3E89D1] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    3-Stage RO + UV + Ozone Purity
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('shipping')}
                    className="hover:text-[#3E89D1] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    Pan-India B2B Logistics
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('sustainability')}
                    className="hover:text-[#3E89D1] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    60-Day Aluminium Recycling
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom of Right Column: Brand Summary + Social Circles */}
          <div className="mt-10 pt-6 border-t border-[#0A4D9C]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display font-bold text-base text-[#0A4D9C]">
                MIZUHA · Pure Indian Hydration
              </p>
              <p className="text-xs text-[#356396] mt-0.5">
                300ml 100% recyclable aluminium cans for workplaces &amp; events.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenInfo('sustainability')}
                aria-label="Sustainability overview"
                className="w-10 h-10 rounded-full bg-white text-[#0A4D9C] shadow-sm flex items-center justify-center hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('nutrition')}
                aria-label="Contact Mizuha care"
                className="w-10 h-10 rounded-full bg-white text-[#0A4D9C] shadow-sm flex items-center justify-center hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('shipping')}
                aria-label="Pan-India delivery details"
                className="w-10 h-10 rounded-full bg-white text-[#0A4D9C] shadow-sm flex items-center justify-center hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer"
              >
                <Youtube className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Quiet Legal & Indian Facility Baseline with Kolam Hairline Frieze */}
      <div className="relative z-10 bg-[#EDF5FB]">
        <KolamHairlineBorder />
        <div className="px-4 sm:px-8 py-4">
          <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-[#356396]">
            <p>
              © 2026 {FACILITY_DETAILS.manufacturer} · Made in India.
            </p>
            <p className="tabular-nums">
              {FACILITY_DETAILS.email} · {FACILITY_DETAILS.phone}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
