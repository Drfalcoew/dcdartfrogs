import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const BottomNav: React.FC = () => {
  const { user } = useAuth();

  return (
    <nav className="bottom-nav" aria-label="Mobile">
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/marketplace">Marketplace</NavLink>
      <NavLink to="/guides">Guides</NavLink>
      <NavLink to={user ? '/messages' : '/login'}>{user ? 'Inbox' : 'Join'}</NavLink>
      <NavLink to={user ? '/settings' : '/login'}>{user ? 'You' : 'Profile'}</NavLink>
    </nav>
  );
};
