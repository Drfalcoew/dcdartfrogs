import { isModeratorRole, normalizeUsername, usernameError } from './username';

test('normalizes and validates usernames', () => {
  expect(normalizeUsername('  FrogKeeper ')).toBe('frogkeeper');
  expect(usernameError('ab')).toMatch(/3–24/);
  expect(usernameError('good_name1')).toBeNull();
  expect(usernameError('Bad-Name')).toMatch(/lowercase/);
});

test('moderator roles', () => {
  expect(isModeratorRole('member')).toBe(false);
  expect(isModeratorRole('moderator')).toBe(true);
  expect(isModeratorRole('admin')).toBe(true);
});
