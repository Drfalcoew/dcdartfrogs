export const POST_MAX_LENGTH = 2000;
export const COMMENT_MAX_LENGTH = 1000;

export const clipToMaxLength = (value: string, maxLength?: number): string =>
  typeof maxLength === 'number' ? value.slice(0, maxLength) : value;

export const assertMaxLength = (value: string, maxLength: number, label: string): void => {
  if (value.length > maxLength) {
    throw new Error(`${label} must be ${maxLength} characters or fewer.`);
  }
};
