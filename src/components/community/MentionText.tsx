import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProfilesByUsernames } from '../../lib/community/api';
import { mentionUsernames, splitMentions } from '../../lib/community/mentions';
import { isCommunityConfigured } from '../../lib/community/config';

const cache = new Map<string, boolean>();

export const MentionText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const [known, setKnown] = useState<Set<string>>(new Set());

  useEffect(() => {
    const names = mentionUsernames(text);
    if (!isCommunityConfigured || !names.length) {
      setKnown(new Set());
      return;
    }
    const missing = names.filter((name) => !cache.has(name));
    if (!missing.length) {
      setKnown(new Set(names.filter((name) => cache.get(name))));
      return;
    }
    let active = true;
    fetchProfilesByUsernames(missing)
      .then((rows) => {
        const found = new Set(rows.map((row) => row.username.toLowerCase()));
        missing.forEach((name) => cache.set(name, found.has(name)));
        if (active) {
          setKnown(new Set(names.filter((name) => cache.get(name))));
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [text]);

  return (
    <span className={className}>
      {splitMentions(text).map((part, index) =>
        part.type === 'mention' && known.has(part.username) ? (
          <Link key={`${part.username}-${index}`} className="mention-link" to={`/u/${part.username}`}>
            @{part.username}
          </Link>
        ) : (
          <React.Fragment key={index}>{part.value}</React.Fragment>
        ),
      )}
    </span>
  );
};
