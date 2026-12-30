import React, { useEffect, useRef, useState } from 'react';
import { searchProfiles } from '../../lib/community/api';
import { clipToMaxLength } from '../../lib/community/limits';
import { activeMentionQuery } from '../../lib/community/mentions';
import { Profile } from '../../lib/community/types';
import { StaffBadge } from './StaffBadge';

type MentionFieldProps = {
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
  rows?: number;
  enterKeyHint?: 'send' | 'enter';
  className?: string;
};

export const MentionField: React.FC<MentionFieldProps> = ({
  value,
  onChange,
  multiline,
  placeholder,
  maxLength,
  required,
  rows,
  enterKeyHint,
  className,
}) => {
  const fieldRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const [matches, setMatches] = useState<Profile[]>([]);
  const [open, setOpen] = useState(false);
  const queryRef = useRef<{ start: number; query: string } | null>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const cursor = field?.selectionStart ?? value.length;
    const active = activeMentionQuery(value, cursor);
    queryRef.current = active;
    if (!active || active.query.length < 1) {
      setOpen(false);
      setMatches([]);
      return;
    }
    const timer = window.setTimeout(() => {
      searchProfiles(active.query, 6)
        .then((rows) => {
          setMatches(rows);
          setOpen(rows.length > 0);
        })
        .catch(() => {
          setOpen(false);
          setMatches([]);
        });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [value]);

  const choose = (profile: Profile) => {
    const active = queryRef.current;
    if (!active) {
      return;
    }
    const cursor = fieldRef.current?.selectionStart ?? value.length;
    const next = clipToMaxLength(
      `${value.slice(0, active.start)}@${profile.username} ${value.slice(cursor)}`,
      maxLength,
    );
    onChange(next);
    setOpen(false);
    window.setTimeout(() => {
      const pos = active.start + profile.username.length + 2;
      fieldRef.current?.focus();
      fieldRef.current?.setSelectionRange(pos, pos);
    }, 0);
  };

  const shared = {
    value,
    placeholder,
    maxLength,
    required,
    enterKeyHint,
    className,
    autoComplete: 'off' as const,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(clipToMaxLength(event.target.value, maxLength)),
  };

  return (
    <div className="mention-field">
      {multiline ? (
        <textarea
          {...shared}
          rows={rows}
          ref={(node) => {
            fieldRef.current = node;
          }}
        />
      ) : (
        <input
          {...shared}
          ref={(node) => {
            fieldRef.current = node;
          }}
        />
      )}
      {open ? (
        <ul className="mention-menu" role="listbox">
          {matches.map((profile) => (
            <li key={profile.id}>
              <button type="button" className="mention-option" onMouseDown={(event) => event.preventDefault()} onClick={() => choose(profile)}>
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt="" width={32} height={32} />
                ) : (
                  <span className="member-avatar-fallback" aria-hidden="true">
                    {profile.display_name.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span>
                  <strong>
                    {profile.display_name}
                    <StaffBadge profile={profile} />
                  </strong>
                  <span className="fine">@{profile.username}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};
