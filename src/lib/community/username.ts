const USERNAME_RE = /^[a-z0-9_]{3,24}$/;

export const normalizeUsername = (value: string): string => value.trim().toLowerCase();

export const usernameError = (value: string): string | null => {
  const username = normalizeUsername(value);
  if (!username) {
    return 'Pick a username.';
  }
  if (!USERNAME_RE.test(username)) {
    return 'Use 3–24 characters: lowercase letters, numbers, or underscore.';
  }
  return null;
};

export const isModeratorRole = (role: string | null | undefined): boolean =>
  role === 'moderator' || role === 'admin';
