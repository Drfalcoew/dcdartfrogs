import { averageStars, formatStarAverage, ratingFromStars, starsFromRating } from './feedback';

test('maps legacy ratings onto stars and back', () => {
  expect(starsFromRating('positive')).toBe(5);
  expect(starsFromRating('neutral')).toBe(3);
  expect(starsFromRating('negative')).toBe(1);
  expect(starsFromRating('positive', 4)).toBe(4);
  expect(ratingFromStars(5)).toBe('positive');
  expect(ratingFromStars(3)).toBe('neutral');
  expect(ratingFromStars(2)).toBe('negative');
});

test('averages received stars', () => {
  expect(averageStars([])).toBeNull();
  expect(averageStars([{ rating: 'positive', stars: 5 }, { rating: 'neutral', stars: 3 }])).toBe(4);
  expect(formatStarAverage(4, 2)).toBe('4.0 · 2 ratings');
  expect(formatStarAverage(null, 0)).toBe('No ratings yet');
});
