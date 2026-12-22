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

export const isSeedProfile = (profile: { username?: string | null } | null | undefined): boolean =>
  Boolean(profile?.username && /(^|_)seed(_|$)/i.test(profile.username));

export const staffBadgeLabel = (
  profile: { role?: string | null; username?: string | null } | null | undefined,
): 'Admin' | 'Mod' | null => {
  if (!profile || isSeedProfile(profile)) {
    return null;
  }
  if (profile.role === 'admin') {
    return 'Admin';
  }
  if (profile.role === 'moderator') {
    return 'Mod';
  }
  return null;
};
