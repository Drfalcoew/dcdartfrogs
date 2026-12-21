import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`skeleton ${className}`.trim()} aria-hidden="true" />
);

export const FeedSkeleton: React.FC = () => (
  <div className="wall-feed" aria-busy="true" aria-label="Loading">
    {[0, 1, 2].map((key) => (
      <div className="wall-card" key={key}>
        <Skeleton className="skeleton-line skeleton-short" />
        <Skeleton className="skeleton-line" />
        <Skeleton className="skeleton-block" />
      </div>
    ))}
  </div>
);
