import { Feedback } from './types';

export const FEEDBACK_COMMENT_MAX = 280;

export type FeedbackStars = 1 | 2 | 3 | 4 | 5;

export const isFeedbackStars = (value: number): value is FeedbackStars =>
  Number.isInteger(value) && value >= 1 && value <= 5;

export const ratingFromStars = (stars: FeedbackStars): Feedback['rating'] => {
  if (stars >= 4) {
    return 'positive';
  }
  if (stars === 3) {
    return 'neutral';
  }
  return 'negative';
};

export const starsFromRating = (rating: Feedback['rating'] | null | undefined, stars?: number | null): FeedbackStars => {
  if (typeof stars === 'number' && isFeedbackStars(stars)) {
    return stars;
  }
  if (rating === 'positive') {
    return 5;
  }
  if (rating === 'negative') {
    return 1;
  }
  return 3;
};

export const averageStars = (items: Array<{ rating: Feedback['rating']; stars?: number | null }>): number | null => {
  if (!items.length) {
    return null;
  }
  const total = items.reduce((sum, item) => sum + starsFromRating(item.rating, item.stars), 0);
  return Math.round((total / items.length) * 10) / 10;
};

export const formatStarAverage = (average: number | null, count: number): string => {
  if (!count || average === null) {
    return 'No ratings yet';
  }
  return `${average.toFixed(1)} · ${count} ${count === 1 ? 'rating' : 'ratings'}`;
};
