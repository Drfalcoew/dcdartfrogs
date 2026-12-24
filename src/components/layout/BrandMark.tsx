import React from 'react';

type FrogMarkProps = {
  className?: string;
  size?: number;
};

export const FrogMark: React.FC<FrogMarkProps> = ({ className = 'brand-frog', size = 28 }) => (
  <svg className={className} viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
    <path
      d="M10 42c8-16 26-22 42-12-5 14-22 20-42 12z"
      fill="#1f7a4d"
      opacity="0.28"
    />
    <ellipse cx="32" cy="38" rx="16.5" ry="12.4" fill="currentColor" />
    <circle cx="21.2" cy="24.2" r="7.1" fill="currentColor" />
    <circle cx="42.8" cy="24.2" r="7.1" fill="currentColor" />
    <circle cx="21.2" cy="24.2" r="3.15" fill="#0b1f16" />
    <circle cx="42.8" cy="24.2" r="3.15" fill="#0b1f16" />
    <circle cx="22.3" cy="23.1" r="1.05" fill="#f7fff8" />
    <circle cx="43.9" cy="23.1" r="1.05" fill="#f7fff8" />
    <circle cx="26.4" cy="38.2" r="2.5" fill="#f0b429" />
    <circle cx="36.8" cy="40.4" r="2.1" fill="#e85d04" />
    <circle cx="32.2" cy="34.6" r="1.55" fill="#1d8cff" />
    <path
      d="M24.6 43.4c3.1 2.8 11.7 2.8 14.8 0"
      fill="none"
      stroke="#0b1f16"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const BrandMark: React.FC<{ className?: string }> = ({ className = 'brand-mark' }) => (
  <span className={className}>
    <FrogMark />
    <span className="brand-word">
      Frog Trading Post
    </span>
  </span>
);
