// Premium, thin-rimmed crescent with gold stroke and inner glow
export const CrescentMoonSVG = ({ className }) => (
  <svg viewBox="0 0 500 500" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="moonBodyGrad" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#F7E6EB" stopOpacity="0.25"/>
        <stop offset="60%" stopColor="#D98A9B" stopOpacity="0.12"/>
        <stop offset="100%" stopColor="#A85E71" stopOpacity="0.0"/>
      </radialGradient>
      <radialGradient id="moonRimGrad" cx="40%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#F7E6EB" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#D98A9B" stopOpacity="0.3"/>
      </radialGradient>
      <mask id="crescentCut">
        <rect width="500" height="500" fill="white"/>
        <circle cx="310" cy="195" r="195" fill="black"/>
      </mask>
      <filter id="moonGlow">
        <feGaussianBlur stdDeviation="6" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    {/* Subtle fill */}
    <circle cx="240" cy="250" r="215" fill="url(#moonBodyGrad)" mask="url(#crescentCut)"/>
    {/* Premium gold rim stroke */}
    <circle cx="240" cy="250" r="215" fill="none"
      stroke="url(#moonRimGrad)" strokeWidth="1.5"
      mask="url(#crescentCut)" filter="url(#moonGlow)"/>
    {/* Inner thinner rim for depth */}
    <circle cx="240" cy="250" r="208" fill="none"
      stroke="#D98A9B" strokeWidth="0.5" strokeOpacity="0.3"
      mask="url(#crescentCut)"/>
  </svg>
);

// Ornamental Divider
export const OrnamentalDividerSVG = ({ className }) => (
  <svg viewBox="0 0 400 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M200 20L210 10H380V11H211L200 21L189 11H20V10H190L200 20Z" fill="currentColor" opacity="0.6"/>
    <path d="M200 30L215 15L200 0L185 15L200 30Z" fill="currentColor" />
    <path d="M200 20L205 15L200 10L195 15L200 20Z" fill="#FCFBF8" />
    <circle cx="10" cy="10.5" r="3" fill="currentColor" />
    <circle cx="390" cy="10.5" r="3" fill="currentColor" />
  </svg>
);

export const MosqueSilhouetteSVG = ({ className }) => (
  <svg viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax meet" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="160" width="1440" height="40" fill="currentColor"/>
    <ellipse cx="720" cy="100" rx="120" ry="80" fill="currentColor"/>
    <rect x="600" y="100" width="240" height="60" fill="currentColor"/>
    <rect x="717" y="20" width="6" height="20" fill="currentColor"/>
    <path d="M714 26L720 16L726 26Z" fill="currentColor"/>
    <ellipse cx="460" cy="130" rx="70" ry="48" fill="currentColor"/>
    <rect x="390" y="130" width="140" height="30" fill="currentColor"/>
    <rect x="457" y="82" width="6" height="14" fill="currentColor"/>
    <ellipse cx="980" cy="130" rx="70" ry="48" fill="currentColor"/>
    <rect x="910" y="130" width="140" height="30" fill="currentColor"/>
    <rect x="977" y="82" width="6" height="14" fill="currentColor"/>
    <ellipse cx="220" cy="148" rx="45" ry="30" fill="currentColor"/>
    <rect x="175" y="148" width="90" height="12" fill="currentColor"/>
    <ellipse cx="1220" cy="148" rx="45" ry="30" fill="currentColor"/>
    <rect x="1175" y="148" width="90" height="12" fill="currentColor"/>
    <rect x="280" y="60" width="20" height="100" fill="currentColor"/>
    <path d="M278 60Q290 30 302 60Z" fill="currentColor"/>
    <rect x="274" y="100" width="32" height="6" fill="currentColor"/>
    <rect x="1140" y="60" width="20" height="100" fill="currentColor"/>
    <path d="M1138 60Q1150 30 1162 60Z" fill="currentColor"/>
    <rect x="1134" y="100" width="32" height="6" fill="currentColor"/>
    <rect x="80" y="100" width="14" height="60" fill="currentColor"/>
    <path d="M78 100Q87 78 96 100Z" fill="currentColor"/>
    <rect x="1346" y="100" width="14" height="60" fill="currentColor"/>
    <path d="M1344 100Q1353 78 1362 100Z" fill="currentColor"/>
    <path d="M690 130 Q720 110 750 130 L750 160 L690 160Z" fill="#FCFBF8" fillOpacity="0.4"/>
    <path d="M430 145 Q460 132 490 145 L490 160 L430 160Z" fill="#FCFBF8" fillOpacity="0.3"/>
    <path d="M950 145 Q980 132 1010 145 L1010 160 L950 160Z" fill="#FCFBF8" fillOpacity="0.3"/>
  </svg>
);
