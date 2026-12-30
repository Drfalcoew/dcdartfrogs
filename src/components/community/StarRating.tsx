import React from 'react';
import { FeedbackStars, isFeedbackStars } from '../../lib/community/feedback';

type StarRatingProps = {
  value: number;
  onChange?: (stars: FeedbackStars) => void;
  label?: string;
};

export const StarRating: React.FC<StarRatingProps> = ({ value, onChange, label = 'Rating' }) => {
  const stars = [1, 2, 3, 4, 5] as const;
  if (!onChange) {
    return (
      <span className="star-rating" aria-label={`${value} out of 5 stars`}>
        {stars.map((star) => (
          <span key={star} className={star <= value ? 'star-rating-on' : 'star-rating-off'} aria-hidden="true">
            ★
          </span>
        ))}
      </span>
    );
  }

  return (
    <div className="star-rating star-rating-input" role="radiogroup" aria-label={label}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= value ? 'star-rating-btn star-rating-on' : 'star-rating-btn'}
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
          onClick={() => {
            if (isFeedbackStars(star)) {
              onChange(star);
            }
          }}
        >
          ★
        </button>
      ))}
    </div>
  );
};
