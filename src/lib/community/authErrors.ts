import { errorMessage } from './errors';

export const passwordProblem = (password: string): string | null => {
  if (password.length < 8) {
    return 'Use at least 8 characters.';
  }
  return null;
};

export const authErrorMessage = (error: unknown, fallback: string): string => {
  const raw = errorMessage(error, fallback);
  if (/invalid login credentials|invalid credentials/i.test(raw)) {
    return 'Wrong email or password.';
  }
  if (/already registered|already been registered|user already exists/i.test(raw)) {
    return 'That email already has an account. Sign in, or use Forgot password.';
  }
  if (/password/i.test(raw) && /(least|weak|short|characters)/i.test(raw)) {
    return 'Use a password with at least 8 characters.';
  }
  if (/email not confirmed/i.test(raw)) {
    return 'Confirm your email, then sign in.';
  }
  return raw;
};
