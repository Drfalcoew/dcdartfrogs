import { profileFormHasErrors, validateProfileForm } from './profileForm';

test('validates keeper profile fields', () => {
  expect(validateProfileForm({ username: 'ab', displayName: '', bio: '' })).toEqual({
    username: 'Use 3–24 characters: lowercase letters, numbers, or underscore.',
    displayName: 'Add a display name.',
  });
  expect(profileFormHasErrors(validateProfileForm({ username: 'alicefrog', displayName: 'Alice', bio: 'Hi' }))).toBe(
    false,
  );
});
