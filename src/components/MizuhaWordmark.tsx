import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface WordmarkProps {
  className?: string;
}

/**
 * Custom rounded-geometric MIZUHA wordmark echoing the distinctive lettering
 * printed vertically on the Mizuha aluminium can.
 */
export const MizuhaWordmark: React.FC<WordmarkProps> = ({ className = 'w-full h-auto' }) => {
  return (
    <svg
      viewBox="0 0 820 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="MIZUHA"
    >
      {/* M */}
      <path
        d="M28 148V32C28 24 38 20 44 26L94 82L144 26C150 20 160 24 160 32V148"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* I */}
      <path
        d="M218 28V148"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
      />
      {/* Z */}
      <path
        d="M276 28H378L276 148H378"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* U */}
      <path
        d="M434 28V98C434 128 456 150 488 150C520 150 542 128 542 98V28"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
      />
      {/* H */}
      <path
        d="M600 28V148M686 28V148M600 88H686"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
      />
      {/* A */}
      <path
        d="M726 148L762 32C764 25 774 25 776 32L808 148"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle Kaveri water wave crossbar on A */}
      <path
        d="M744 106C756 98 776 112 790 104"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface PillActionButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'cobalt' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  ariaLabel?: string;
}

/**
 * Signature interactive pill CTA button from the reference video:
 * dark cobalt capsule with a crisp circular arrow badge that slides and rotates subtly on hover.
 */
export const PillActionButton: React.FC<PillActionButtonProps> = ({
  label,
  onClick,
  variant = 'cobalt',
  size = 'md',
  className = '',
  ariaLabel,
}) => {
  const isCobalt = variant === 'cobalt';
  const sizeClasses =
    size === 'sm'
      ? 'pl-1.5 pr-4 py-1.5 text-sm gap-2.5'
      : size === 'lg'
        ? 'pl-2 pr-6 py-2 text-base gap-3'
        : 'pl-1.5 pr-5 py-1.5 text-sm sm:text-base gap-2.5';

  const circleSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      className={`group inline-flex items-center rounded-full font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A4D9C] active:scale-[0.98] ${sizeClasses} ${
        isCobalt
          ? 'bg-[#0A4D9C] text-white hover:bg-[#07366F] shadow-[0_10px_24px_-10px_rgba(10,77,156,0.55)]'
          : 'bg-white text-[#0A4D9C] hover:bg-[#F5FAFE] shadow-[0_8px_22px_-8px_rgba(10,77,156,0.22)]'
      } ${className}`}
    >
      <span
        className={`${circleSize} rounded-full flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:scale-105 ${
          isCobalt ? 'bg-white text-[#0A4D9C]' : 'bg-[#0A4D9C] text-white'
        }`}
        aria-hidden="true"
      >
        <ArrowUpRight className="w-4 h-4 stroke-[2.3] transition-transform duration-200 group-hover:rotate-12" />
      </span>
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">{label}</span>
    </button>
  );
};
