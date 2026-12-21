import { kitPath, shopHomePath, SHOP_BASE_PATH } from './paths';

test('shop lives under /shop', () => {
  expect(SHOP_BASE_PATH).toBe('/shop');
  expect(shopHomePath).toBe('/shop');
  expect(kitPath('10-gallon')).toBe('/shop/10-gallon');
  expect(kitPath('20-gallon')).toBe('/shop/20-gallon');
});
