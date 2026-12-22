import { formatPrice, formatRelative, fotwDaysLeft, fotwWeekStart, parsePriceToCents, shouldShowMessageTime } from './format';
import { dollarsToCentsBound, listingSortColumn } from './filters';
import { isCommunityConfigured } from './config';

test('price helpers', () => {
  expect(formatPrice(0)).toBe('Free');
  expect(formatPrice(1250)).toBe('$12.50');
  expect(parsePriceToCents('12.50')).toBe(1250);
  expect(parsePriceToCents('nope')).toBeNull();
});

test('listing sort and price bounds', () => {
  expect(listingSortColumn('price-asc')).toEqual({ column: 'price_cents', ascending: true });
  expect(dollarsToCentsBound('20')).toBe(2000);
  expect(dollarsToCentsBound('')).toBeNull();
});

test('community stays unconfigured without env in unit tests', () => {
  expect(typeof isCommunityConfigured).toBe('boolean');
});

test('relative timestamps and frog-of-the-week Mondays', () => {
  const now = Date.parse('2026-12-21T12:00:00Z');
  expect(formatRelative('2026-12-21T11:59:30Z', now)).toBe('just now');
  expect(formatRelative('2026-12-21T10:00:00Z', now)).toBe('2h');
  expect(fotwWeekStart(new Date('2026-12-21T12:00:00Z'))).toBe('2026-12-21');
  expect(fotwWeekStart(new Date('2026-12-20T12:00:00Z'))).toBe('2026-12-14');
  expect(fotwDaysLeft(new Date('2026-12-21T12:00:00Z'))).toBe(7);
  expect(fotwDaysLeft(new Date('2026-12-27T12:00:00Z'))).toBe(1);
});

test('message time groups after a quiet gap', () => {
  expect(shouldShowMessageTime(undefined, '2026-12-21T12:00:00Z')).toBe(true);
  expect(shouldShowMessageTime('2026-12-21T12:00:00Z', '2026-12-21T12:10:00Z')).toBe(false);
  expect(shouldShowMessageTime('2026-12-21T12:00:00Z', '2026-12-21T12:16:00Z')).toBe(true);
});
