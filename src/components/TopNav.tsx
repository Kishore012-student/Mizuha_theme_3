import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface TopNavProps {
  currentPage: 'home' | 'esg';
  cartCount: number;
  onNavigateHomeSection: (sectionId?: string) => void;
  onOpenEsgPage: () => void;
  onOpenShop: () => void;
  onOpenInfo: (tab: 'nutrition' | 'shipping' | 'sustainability') => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentPage,
  cartCount,
  onNavigateHomeSection,
  onOpenEsgPage,
  onOpenShop,
  onOpenInfo,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigateHomeSection(id);
  };

  const handleOpenEsg = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onOpenEsgPage();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Name */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHomeSection();
          }}
          className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#0A4D9C] hover:text-[#3E89D1] transition-colors shrink-0"
        >
          MIZUHA
        </a>

        {/* Zone 2: Centered clean navigation links (Purity, Benefits, Reviews, ESG Impact) */}
        <nav
          aria-label="Primary sections"
          className={`flex items-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-3 py-1.5 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-white/95 shadow-[0_8px_24px_rgba(10,77,156,0.12)] text-[#0A4D9C]'
              : 'bg-[#0A4D9C]/10 text-[#0A4D9C]'
          }`}
        >
          <a
            href="#purity"
            onClick={(e) => handleJump(e, 'purity')}
            className="px-1.5 sm:px-3 py-1 text-[11px] sm:text-sm font-semibold rounded-full hover:bg-white/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
          >
            Purity
          </a>
          <a
            href="#benefits"
            onClick={(e) => handleJump(e, 'benefits')}
            className="px-1.5 sm:px-3 py-1 text-[11px] sm:text-sm font-semibold rounded-full hover:bg-white/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
          >
            Benefits
          </a>
          <a
            href="#reviews"
            onClick={(e) => handleJump(e, 'reviews')}
            className="px-1.5 sm:px-3 py-1 text-[11px] sm:text-sm font-semibold rounded-full hover:bg-white/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
          >
            Reviews
          </a>
          <a
            href="#esg"
            onClick={handleOpenEsg}
            aria-current={currentPage === 'esg' ? 'page' : undefined}
            className={`px-2 sm:px-3 py-1 text-[11px] sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0A4D9C] ${
              currentPage === 'esg'
                ? 'bg-[#0A4D9C] text-white'
                : 'hover:bg-white/80 text-[#0A4D9C]'
            }`}
          >
            ESG<span className="hidden sm:inline"> Impact</span>
          </a>
        </nav>

        {/* Zone 3: Single primary action button matching "↗ Shop all" */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenShop}
            aria-label={cartCount > 0 ? `Buy now, ${cartCount} in cart` : 'Buy now'}
            className="group inline-flex items-center gap-2 pl-1.5 pr-3 sm:pr-4 py-1.5 rounded-full bg-white text-[#0A4D9C] text-xs sm:text-sm font-semibold shadow-[0_6px_18px_rgba(10,77,156,0.14)] hover:bg-[#0A4D9C] hover:text-white transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
          >
            <span className="w-7 h-7 rounded-full bg-[#EDF5FB] text-[#0A4D9C] group-hover:bg-white flex items-center justify-center transition-transform duration-200 group-hover:rotate-12">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.3]" />
            </span>
            <span>Buy now</span>
            {cartCount > 0 && (
              <span
                data-testid="nav-cart-count"
                className="ml-0.5 min-w-[20px] h-5 px-1.5 rounded-full bg-[#0A4D9C] text-white group-hover:bg-white group-hover:text-[#0A4D9C] text-[11px] font-bold tabular-nums inline-flex items-center justify-center"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
