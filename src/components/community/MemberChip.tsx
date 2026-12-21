import React from 'react';
import { Link } from 'react-router-dom';
import { Profile } from '../../lib/community/types';

type MemberChipProps = {
  profile?: Profile | null;
  fallback?: string;
};

export const MemberChip: React.FC<MemberChipProps> = ({ profile, fallback = 'Member' }) => {
  if (!profile) {
    return <span className="member-chip">{fallback}</span>;
  }

  return (
    <Link className="member-chip" to={`/u/${profile.username}`}>
      {profile.avatar_url ? (
        <img src={profile.avatar_url} alt="" width={28} height={28} />
      ) : (
        <span className="member-avatar-fallback" aria-hidden="true">
          {profile.display_name.slice(0, 1).toUpperCase()}
        </span>
      )}
      <span>{profile.display_name}</span>
      {profile.verified_breeder ? <span className="badge">Verified breeder</span> : null}
    </Link>
  );
};
