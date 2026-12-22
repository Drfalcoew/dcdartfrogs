import React from 'react';
import { Link } from 'react-router-dom';
import { Profile } from '../../lib/community/types';
import { StaffBadge } from './StaffBadge';

type MemberChipProps = {
  profile?: Profile | null;
  fallback?: string;
  size?: 'sm' | 'md';
  meta?: string;
  badge?: React.ReactNode;
  avatarOnly?: boolean;
};

export const MemberChip: React.FC<MemberChipProps> = ({
  profile,
  fallback = 'Member',
  size = 'md',
  meta,
  badge,
  avatarOnly,
}) => {
  const px = size === 'sm' ? 32 : 40;

  if (!profile) {
    return (
      <span className={`member-chip member-chip-${size}`}>
        <span className="member-avatar-fallback" aria-hidden="true">
          {fallback.slice(0, 1).toUpperCase()}
        </span>
        <span className="member-chip-text">
          <span>{fallback}</span>
          {meta ? <span className="member-chip-meta">{meta}</span> : null}
        </span>
      </span>
    );
  }

  return (
    <Link className={`member-chip member-chip-${size}`} to={`/u/${profile.username}`} aria-label={profile.display_name}>
      {profile.avatar_url ? (
        <img src={profile.avatar_url} alt="" width={px} height={px} />
      ) : (
        <span className="member-avatar-fallback" aria-hidden="true">
          {profile.display_name.slice(0, 1).toUpperCase()}
        </span>
      )}
      {avatarOnly ? null : (
      <span className="member-chip-text">
        <span className="member-chip-name">
          {profile.display_name}
          {profile.verified_breeder ? (
            <span className="verified-check" title="Verified breeder" aria-label="Verified breeder">
              ✓
            </span>
          ) : null}
          <StaffBadge profile={profile} />
          {badge}
        </span>
        {meta ? <span className="member-chip-meta">{meta}</span> : null}
      </span>
      )}
    </Link>
  );
};
