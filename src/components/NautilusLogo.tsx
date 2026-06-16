import React from 'react';

interface NautilusLogoProps {
  className?: string;
  size?: number;
  variant?: 'light' | 'dark' | 'white';
}

export default function NautilusLogo({ className = '', size = 32, variant = 'light' }: NautilusLogoProps) {
  // Variations for logo text colors depending on screen placement
  const textColorClass = {
    light: 'text-[#0f172a]', // Slate-900
    dark: 'text-white',
    white: 'text-white',
  }[variant];

  const subtextColorClass = {
    light: 'text-slate-500',
    dark: 'text-slate-400',
    white: 'text-slate-300',
  }[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} select-none`}
      referrerPolicy="no-referrer"
    >
      <defs>
        {/* Navy Blue Gradient mimicking the dark left part of the logo */}
        <linearGradient id="nautilusBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a2540" />
          <stop offset="40%" stopColor="#103a60" />
          <stop offset="100%" stopColor="#081e35" />
        </linearGradient>

        {/* Silver-to-Grey Gradient mimicking the shiny right/inner shell layers */}
        <linearGradient id="nautilusSilverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        {/* Highlight for network dots */}
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
      </defs>

      {/* Outer Shell Border (Subtle Glow / Silhouette) */}
      <path
        d="M 60,10 A 50,50 0 0,1 110,60 A 50,50 0 0,1 60,111 A 50,50 0 0,1 55,110.8 C 42,109 25,98 17,85 C 8,69 7,49 17,32 C 26,17 42,10 60,10 Z"
        stroke={variant === 'dark' ? '#2e3037' : '#cbd5e1'}
        strokeWidth="1.5"
        fill="none"
        opacity="0.3"
      />

      {/* Main Stylized Nautilus spiral back / body (Navy blue sector) */}
      <path
        d="M 60,10 C 27,10 10,34 10,62 C 10,88 28,110 55,111 C 38,103 22,86 22,65 C 22,44 38,20 60,18"
        fill="url(#nautilusBlueGrad)"
      />

      {/* Overlapping Nautilus shell segments & chamber ribs with Silver/Dark color divisions */}
      {/* Segment 1: Outer Largest Navy */}
      <path
        d="M 60,10 C 78,10 94,20 103,34 C 88,28 72,25 60,25 Z"
        fill="#0d3156"
        opacity="0.85"
      />
      <path
        d="M 103,34 C 111,46 113,60 110,74 C 95,65 78,59 60,57 Z"
        fill="url(#nautilusBlueGrad)"
      />
      <path
        d="M 110,74 C 105,92 92,105 76,110 C 70,92 63,77 60,57 Z"
        fill="url(#nautilusSilverGrad)"
      />
      <path
        d="M 76,110 C 68,111 60,111 55,111 C 55,100 58,85 60,57 Z"
        fill="#cbd5e1"
      />

      {/* Stylized Chamber Divider Lines (constellations / technology traces) */}
      <path d="M 60,10 Q 75,30 60,57" stroke="#ffffff" strokeWidth="1" strokeDasharray="1 1" opacity="0.6" />
      <path d="M 103,34 Q 85,45 60,57" stroke="#ffffff" strokeWidth="1" opacity="0.4" />
      <path d="M 110,74 Q 88,68 60,57" stroke="#ffffff" strokeWidth="1" opacity="0.4" />
      <path d="M 76,110 Q 70,82 60,57" stroke="#0f172a" strokeWidth="1" opacity="0.3" />

      {/* Smart digital nodes / Constellation dots on the blue/navy sections */}
      {/* Node 1 */}
      <circle cx="42" cy="22" r="2.5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" />
      <path d="M 42,22 L 60,25" stroke="#e0f2fe" strokeWidth="0.75" opacity="0.5" />

      {/* Node 2 */}
      <circle cx="30" cy="46" r="2.5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" />
      <path d="M 30,46 L 40,36" stroke="#e0f2fe" strokeWidth="0.75" opacity="0.5" />
      <circle cx="40" cy="36" r="1.5" fill="#e0f2fe" />

      {/* Node 3 */}
      <circle cx="34" cy="74" r="2.5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" />
      <path d="M 34,74 L 46,64" stroke="#e0f2fe" strokeWidth="0.75" opacity="0.5" />

      {/* Node 4 (With silver sector lines) */}
      <circle cx="95" cy="46" r="2.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
      <circle cx="86" cy="24" r="2" fill="#38bdf8" />
      <path d="M 95,46 L 86,24" stroke="#e0f2fe" strokeWidth="0.75" opacity="0.4" />

      {/* Silver nodes */}
      <circle cx="94" cy="74" r="2.5" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
      <circle cx="78" cy="94" r="2.5" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
      <path d="M 94,74 L 78,94" stroke="#475569" strokeWidth="0.75" opacity="0.4" />

      {/* Spiral silver lines wrapping towards golden ratio center */}
      <path
        d="M 60,57 C 68,57 73,53 73,47 C 73,42 67,38 60,38 C 52,38 46,43 46,50 C 46,58 53,65 62,65 C 72,65 81,56 81,45"
        stroke="url(#nautilusSilverGrad)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.9"
      />

      {/* Central Magnifying Glass (Search & Insight Symbol in the center) */}
      <g transform="translate(1, 0)">
        {/* Handle */}
        <line
          x1="64"
          y1="64"
          x2="78"
          y2="78"
          stroke="#0f172a"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line
          x1="64"
          y1="64"
          x2="78"
          y2="78"
          stroke="#e2e8f0"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        
        {/* Outer Ring */}
        <circle
          cx="56"
          cy="56"
          r="11"
          fill="#0a2540"
          stroke="#0f172a"
          strokeWidth="3.2"
        />
        {/* Inner lens gradient */}
        <circle
          cx="56"
          cy="56"
          r="8"
          fill="url(#nautilusSilverGrad)"
          stroke="#e2e8f0"
          strokeWidth="1.2"
        />
        {/* Shine highlight on lens */}
        <path
          d="M 52,52 A 5,5 0 0,1 57,50"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>
    </svg>
  );
}
