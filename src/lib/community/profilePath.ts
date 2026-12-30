/** Public profile URL for the signed-in member, or settings if the username is missing. */
export const ownProfilePath = (profile: { username?: string | null } | null | undefined): string =>
  profile?.username ? `/u/${profile.username}` : '/settings';
