import { assertMaxLength, clipToMaxLength, COMMENT_MAX_LENGTH, POST_MAX_LENGTH } from './limits';

describe('community text limits', () => {
  it('clips values to the requested max length', () => {
    expect(clipToMaxLength('abcdef', 4)).toBe('abcd');
    expect(clipToMaxLength('abcd', 4)).toBe('abcd');
    expect(clipToMaxLength('abcd')).toBe('abcd');
  });

  it('rejects posts and comments over the cap', () => {
    expect(() => assertMaxLength('a'.repeat(POST_MAX_LENGTH), POST_MAX_LENGTH, 'Post')).not.toThrow();
    expect(() => assertMaxLength('a'.repeat(POST_MAX_LENGTH + 1), POST_MAX_LENGTH, 'Post')).toThrow(
      'Post must be 2000 characters or fewer.',
    );
    expect(() => assertMaxLength('a'.repeat(COMMENT_MAX_LENGTH + 1), COMMENT_MAX_LENGTH, 'Comment')).toThrow(
      'Comment must be 1000 characters or fewer.',
    );
  });
});
