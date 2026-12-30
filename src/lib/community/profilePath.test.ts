import { ownProfilePath } from './profilePath';

test('own profile path uses the public username page', () => {
  expect(ownProfilePath({ username: 'alicefrog' })).toBe('/u/alicefrog');
  expect(ownProfilePath({ username: '' })).toBe('/settings');
  expect(ownProfilePath(null)).toBe('/settings');
});
