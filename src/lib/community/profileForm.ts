import { usernameError } from './username';

export type ProfileFormValues = {
  username: string;
  displayName: string;
  bio: string;
};

export type ProfileFormErrors = {
  username?: string;
  displayName?: string;
  bio?: string;
};

export const DISPLAY_NAME_MAX = 60;
export const BIO_MAX = 600;

export const validateProfileForm = (values: ProfileFormValues): ProfileFormErrors => {
  const errors: ProfileFormErrors = {};
  const usernameProblem = usernameError(values.username);
  if (usernameProblem) {
    errors.username = usernameProblem;
  }
  const displayName = values.displayName.trim();
  if (!displayName) {
    errors.displayName = 'Add a display name.';
  } else if (displayName.length > DISPLAY_NAME_MAX) {
    errors.displayName = `Use ${DISPLAY_NAME_MAX} characters or fewer.`;
  }
  if (values.bio.length > BIO_MAX) {
    errors.bio = `Use ${BIO_MAX} characters or fewer.`;
  }
  return errors;
};

export const profileFormHasErrors = (errors: ProfileFormErrors): boolean =>
  Boolean(errors.username || errors.displayName || errors.bio);
