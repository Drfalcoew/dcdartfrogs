import React from 'react';
import { staffBadgeLabel } from '../../lib/community/username';
import { Profile } from '../../lib/community/types';

export const StaffBadge: React.FC<{ profile?: Pick<Profile, 'role' | 'username'> | null }> = ({ profile }) => {
  const label = staffBadgeLabel(profile);
  if (!label) {
    return null;
  }
  return (
    <span className={label === 'Admin' ? 'staff-badge staff-badge-admin' : 'staff-badge staff-badge-mod'} title={label}>
      {label}
    </span>
  );
};
