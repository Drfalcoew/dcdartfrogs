import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const BottomNav: React.FC = () => {
  const { user } = useAuth();

  return (
    <nav className="bottom-nav" aria-label="Mobile">
      <NavLink to="/" end>
        {icon(
          <>
            <path d="M4 10.5 12 4l8 6.5" />
            <path d="M6.5 9.8V20h11V9.8" />
          </>,
        )}
        <span>Home</span>
      </NavLink>
      <NavLink to="/marketplace">
        {icon(
          <>
            <path d="M4 9.5 6 4h12l2 5.5" />
            <path d="M4 9.5h16V20H4z" />
            <path d="M9 20v-6h6v6" />
          </>,
        )}
        <span>Marketplace</span>
      </NavLink>
      <NavLink to="/guides">
        {icon(
          <>
            <path d="M5 5.5A3.5 3.5 0 0 1 8.5 4H19v14.5H8.5A3.5 3.5 0 0 0 5 20z" />
            <path d="M5 5.5V20" />
          </>,
        )}
        <span>Guides</span>
      </NavLink>
      <NavLink to={user ? '/messages' : '/login'}>
        {user
          ? icon(
              <>
                <path d="M5 6h14v9H8l-3 3z" />
              </>,
            )
          : icon(
              <>
                <circle cx="10" cy="8" r="3" />
                <path d="M4.5 19c.6-3 2.8-4.6 5.5-4.6 1.2 0 2.3.3 3.2.9" />
                <path d="M17 11v6" />
                <path d="M14 14h6" />
              </>,
            )}
        <span>{user ? 'Inbox' : 'Join'}</span>
      </NavLink>
      <NavLink to={user ? '/settings' : '/login'}>
        {icon(
          <>
            <circle cx="12" cy="8" r="3.1" />
            <path d="M5.2 19.2c.7-3.2 3.3-5 6.8-5s6.1 1.8 6.8 5" />
          </>,
        )}
        <span>{user ? 'You' : 'Profile'}</span>
      </NavLink>
    </nav>
  );
};
