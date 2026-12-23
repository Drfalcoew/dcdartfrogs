import React from 'react';

type FrogMarkProps = {
  className?: string;
  size?: number;
};

export const FrogMark: React.FC<FrogMarkProps> = ({ className = 'brand-frog', size = 36 }) => (
  <svg className={className} viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
    <ellipse cx="14.5" cy="46.5" rx="8.2" ry="5.4" fill="currentColor" transform="rotate(-28 14.5 46.5)" />
    <ellipse cx="49.5" cy="46.5" rx="8.2" ry="5.4" fill="currentColor" transform="rotate(28 49.5 46.5)" />
    <ellipse cx="32" cy="37.5" rx="17.2" ry="13.6" fill="currentColor" />
    <circle cx="20.4" cy="22.6" r="8.1" fill="currentColor" />
    <circle cx="43.6" cy="22.6" r="8.1" fill="currentColor" />
    <circle cx="20.4" cy="22.6" r="3.7" fill="#0b1f16" />
    <circle cx="43.6" cy="22.6" r="3.7" fill="#0b1f16" />
    <circle cx="21.7" cy="21.3" r="1.25" fill="#f7fff8" />
    <circle cx="44.9" cy="21.3" r="1.25" fill="#f7fff8" />
    <ellipse cx="25.2" cy="36.4" rx="3.1" ry="2.4" fill="#f0b429" transform="rotate(-18 25.2 36.4)" />
    <ellipse cx="38.8" cy="35.2" rx="2.6" ry="2.1" fill="#1d8cff" transform="rotate(16 38.8 35.2)" />
    <ellipse cx="32.4" cy="42.2" rx="3.4" ry="2.5" fill="#e85d04" />
    <circle cx="27.6" cy="43.6" r="1.7" fill="#f0b429" />
    <path
      d="M24.2 46.6c3.4 2.6 12.2 2.6 15.6 0"
      fill="none"
      stroke="#0b1f16"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const BrandMark: React.FC<{ className?: string; size?: number }> = ({
  className = 'brand-mark',
  size = 36,
}) => (
  <span className={className}>
    <FrogMark size={size} />
    <span className="brand-word">Frog Trading Post</span>
  </span>
);
