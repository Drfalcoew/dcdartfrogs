import { authErrorMessage, passwordProblem } from './authErrors';

test('passwordProblem requires 8 characters', () => {
  expect(passwordProblem('short')).toMatch(/8/);
  expect(passwordProblem('longenough')).toBeNull();
});

test('authErrorMessage maps common Supabase auth errors', () => {
  expect(authErrorMessage(new Error('Invalid login credentials'), 'fallback')).toMatch(/Wrong email/);
  expect(authErrorMessage(new Error('User already registered'), 'fallback')).toMatch(/already has an account/);
  expect(authErrorMessage(new Error('Password should be at least 6 characters'), 'fallback')).toMatch(/8/);
});
