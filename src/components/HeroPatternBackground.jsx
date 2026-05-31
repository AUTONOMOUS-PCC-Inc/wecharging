import React from 'react';

// Faint horizontal blue lines evoking the ceiling rail. Absolutely positioned;
// the parent hero section must be `relative overflow-hidden`.
// One page is mounted at a time, so a single shared pattern id is safe.
const HeroPatternBackground = () => (
  <svg
    className="absolute inset-0 w-full h-full"
    style={{ opacity: 0.08 }}
    preserveAspectRatio="none"
  >
    <defs>
      <pattern id="wc-hero-pattern" x="0" y="0" width="100" height="20" patternUnits="userSpaceOnUse">
        <line x1="0" y1="10" x2="100" y2="10" stroke="#2F80ED" strokeWidth="2" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#wc-hero-pattern)" />
  </svg>
);

export default HeroPatternBackground;
