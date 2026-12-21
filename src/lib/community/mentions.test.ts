import { activeMentionQuery, mentionUsernames, splitMentions } from './mentions';

test('splits real mention tokens and leaves emails alone', () => {
  expect(mentionUsernames('Hi @drfalcoew and mail me at drew@example.com')).toEqual(['drfalcoew']);
  expect(splitMentions('See @Chillin_villain')).toEqual([
    { type: 'text', value: 'See ' },
    { type: 'mention', value: '@chillin_villain', username: 'chillin_villain' },
  ]);
});

test('reads the mention being typed at the cursor', () => {
  expect(activeMentionQuery('Hello @drf', 10)).toEqual({ start: 6, query: 'drf' });
  expect(activeMentionQuery('Hello there', 5)).toBeNull();
});
