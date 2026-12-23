import React from 'react';

export const BrandMark: React.FC<{ className?: string }> = ({ className = 'brand-mark' }) => (
  <span className={className}>
    <svg className="brand-frog" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
      <ellipse cx="16" cy="18.5" rx="9" ry="7.2" fill="currentColor" />
      <circle cx="11.2" cy="12.2" r="3.3" fill="currentColor" />
      <circle cx="20.8" cy="12.2" r="3.3" fill="currentColor" />
      <circle cx="11.2" cy="12.2" r="1.35" fill="#030712" />
      <circle cx="20.8" cy="12.2" r="1.35" fill="#030712" />
    </svg>
    <span>Frog Trading Post</span>
  </span>
);
