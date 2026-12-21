export const MENTION_RE = /(^|[^a-z0-9_])@([a-z0-9_]{3,24})\b/gi;

export type MentionPart =
  | { type: 'text'; value: string }
  | { type: 'mention'; value: string; username: string };

export const splitMentions = (text: string): MentionPart[] => {
  const parts: MentionPart[] = [];
  let last = 0;
  const source = text ?? '';
  const pattern = new RegExp(MENTION_RE.source, 'gi');
  let match = pattern.exec(source);
  while (match) {
    const index = match.index ?? 0;
    const prefix = match[1] ?? '';
    const username = (match[2] ?? '').toLowerCase();
    const start = index + prefix.length;
    if (start > last) {
      parts.push({ type: 'text', value: source.slice(last, start) });
    }
    parts.push({ type: 'mention', value: `@${username}`, username });
    last = start + username.length + 1;
    match = pattern.exec(source);
  }
  if (last < source.length) {
    parts.push({ type: 'text', value: source.slice(last) });
  }
  return parts.length ? parts : [{ type: 'text', value: source }];
};

export const mentionUsernames = (text: string): string[] => {
  const names = splitMentions(text)
    .filter((part): part is Extract<MentionPart, { type: 'mention' }> => part.type === 'mention')
    .map((part) => part.username);
  return Array.from(new Set(names));
};

export const activeMentionQuery = (value: string, cursor: number): { start: number; query: string } | null => {
  const before = value.slice(0, cursor);
  const match = before.match(/(^|[^a-z0-9_])@([a-z0-9_]{0,24})$/i);
  if (!match) {
    return null;
  }
  const query = match[2] ?? '';
  return { start: cursor - query.length - 1, query };
};

export const sanitizeMentionQuery = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9_ ]/g, '').trim().slice(0, 24);
