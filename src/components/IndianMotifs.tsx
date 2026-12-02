import React, { useId } from 'react';

/**
 * Minimal architectural Tamil Kolam & Kaveri wave divider rendered in crisp cobalt + warm brass.
 * Provides a refined contemporary Indian craft signature without visual clutter.
 */
export const KolamWaveDivider: React.FC<{ className?: string; tone?: 'cobalt' | 'light' }> = ({
  className = '',
  tone = 'cobalt',
}) => {
  const lineGradLeft =
    tone === 'light'
      ? 'from-transparent to-white/35'
      : 'from-transparent to-[#0A4D9C]/25';
  const lineGradRight =
    tone === 'light'
      ? 'from-transparent to-white/35'
      : 'from-transparent to-[#0A4D9C]/25';
  const waveStroke = tone === 'light' ? '#FFFFFF' : '#0A4D9C';
  const centerDot = tone === 'light' ? '#FFFFFF' : '#0A4D9C';
  const brass = tone === 'light' ? '#F3B963' : '#D98A2B';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 select-none ${className}`}
    >
      <span className={`h-[1px] w-16 sm:w-28 bg-gradient-to-r ${lineGradLeft}`} />
      <svg
        viewBox="0 0 132 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-28 sm:w-32 h-7 shrink-0"
      >
        {/* Subtle Kaveri river ripples */}
        <path
          d="M4 15C15 8 25 22 36 15C46 9 53 15 66 15C79 15 86 9 96 15C107 22 117 8 128 15"
          stroke={waveStroke}
          strokeOpacity={tone === 'light' ? '0.45' : '0.32'}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Outer architectural Kolam diamond */}
        <path
          d="M66 3L78 15L66 27L54 15L66 3Z"
          stroke={brass}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Inner Lotus Petals */}
        <path
          d="M66 7.5L73.5 15L66 22.5L58.5 15L66 7.5Z"
          stroke={waveStroke}
          strokeOpacity="0.5"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <circle cx="66" cy="15" r="2.4" fill={centerDot} />
        <circle cx="42" cy="15" r="1.7" fill={brass} />
        <circle cx="90" cy="15" r="1.7" fill={brass} />
      </svg>
      <span className={`h-[1px] w-16 sm:w-28 bg-gradient-to-l ${lineGradRight}`} />
    </div>
  );
};

/**
 * Delicate architectural Indian Jali geometric lattice corner accent used sparingly
 * on hero and editorial frames at very subtle opacity. Uses React useId() so multiple
 * instances on the same page never share SVG pattern IDs.
 */
export const JaliCornerPattern: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const patternId = `mizuha-jali-${uid}`;

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id={patternId} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M20 2L38 20L20 38L2 20L20 2Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="20" cy="20" r="5" stroke="currentColor" strokeWidth="1" />
          <path d="M20 0V40M0 20H40" stroke="currentColor" strokeOpacity="0.38" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="160" height="160" fill={`url(#${patternId})`} />
    </svg>
  );
};

/**
 * Contemporary Indian 8-petal architectural Lotus & Water Droplet crest emblem
 * for bridging editorial comparison and ESG matrix cards.
 */
export const LotusCrestMedallion: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`w-[72px] h-[72px] rounded-full bg-white shadow-[0_12px_30px_rgba(10,77,156,0.18)] border-2 border-[#D6E8F7] ring-4 ring-white/75 flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-11 h-11"
      >
        {/* Subtle outer brass compass ring */}
        <circle cx="28" cy="28" r="24" stroke="#D98A2B" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 3" />
        {/* Architectural Indian Lotus Petals */}
        <path
          d="M28 9C32.5 16 32.5 24 28 31C23.5 24 23.5 16 28 9Z"
          stroke="#0A4D9C"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M14 21C21 21 26 25 28 32C21 32 16 28 14 21Z"
          stroke="#0A4D9C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M42 21C35 21 30 25 28 32C35 32 40 28 42 21Z"
          stroke="#0A4D9C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Base Kaveri ripple arc */}
        <path
          d="M15 39C20 36 24 36 28 39C32 42 36 42 41 39"
          stroke="#D98A2B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Pure droplet core */}
        <circle cx="28" cy="21" r="2.2" fill="#D98A2B" />
      </svg>
    </div>
  );
};

/**
 * Refined modern circular provenance stamp honoring Tiruchirapalli & Kaveri Basin origin.
 */
export const KaveriOriginSeal: React.FC<{ className?: string; tone?: 'cobalt' | 'white' }> = ({
  className = '',
  tone = 'cobalt',
}) => {
  const uid = useId().replace(/:/g, '');
  const circleId = `kaveri-seal-${uid}`;
  const strokeColor = tone === 'white' ? '#FFFFFF' : '#0A4D9C';
  const accentColor = tone === 'white' ? '#F3B963' : '#D98A2B';

  return (
    <svg
      viewBox="0 0 112 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      <defs>
        <path
          id={circleId}
          d="M 56, 56 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
        />
      </defs>
      <circle cx="56" cy="56" r="50" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="1" />
      <circle cx="56" cy="56" r="27" stroke={accentColor} strokeOpacity="0.55" strokeWidth="1.1" />
      <text
        fill={strokeColor}
        fontSize="8.3"
        fontWeight="700"
        letterSpacing="2.3"
        className="font-display uppercase"
      >
        <textPath href={`#${circleId}`} startOffset="0%">
          PROUDLY MADE IN INDIA • PURE •
        </textPath>
      </text>
      {/* Center architectural droplet + wave */}
      <path
        d="M56 42C59.5 47.5 62 51.2 62 54.8C62 58.2 59.3 61 56 61C52.7 61 50 58.2 50 54.8C50 51.2 52.5 47.5 56 42Z"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M46 66C49.5 63.8 52.5 63.8 56 66C59.5 68.2 62.5 68.2 66 66"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Whisper-thin repeating geometric Kolam hairline frieze for framing footer and editorial sections.
 */
export const KolamHairlineBorder: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const friezeId = `kolam-frieze-${uid}`;

  return (
    <svg
      viewBox="0 0 1440 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`w-full h-4 block select-none ${className}`}
    >
      <defs>
        <pattern id={friezeId} x="0" y="0" width="48" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 8H18M30 8H48" stroke="#0A4D9C" strokeOpacity="0.16" strokeWidth="1" />
          <path d="M24 2L30 8L24 14L18 8L24 2Z" stroke="#D98A2B" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="24" cy="8" r="1.3" fill="#0A4D9C" fillOpacity="0.45" />
        </pattern>
      </defs>
      <rect width="1440" height="16" fill={`url(#${friezeId})`} />
    </svg>
  );
};
