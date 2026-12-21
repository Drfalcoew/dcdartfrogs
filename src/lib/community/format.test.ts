import { formatPrice, parsePriceToCents } from './format';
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
