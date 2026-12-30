import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { shopHomePath } from '../../data/paths';
import { useAuth } from '../../context/AuthContext';
import { fetchUnreadCount } from '../../lib/community/api';
import { isModeratorRole } from '../../lib/community/username';
import { ownProfilePath } from '../../lib/community/profilePath';
import { BrandMark } from './BrandMark';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/guides', label: 'Guides' },
  { to: '/species', label: 'Species' },
  { to: shopHomePath, label: 'Shop' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const location = useLocation();
  const { user, profile, configured } = useAuth();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!user) {
      setUnread(0);
      return;
    }
    let active = true;
    const load = () => {
      fetchUnreadCount(user.id)
        .then((count) => {
          if (active) {
            setUnread(count);
          }
        })
        .catch(() => undefined);
    };
    load();
    const timer = window.setInterval(load, 20000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [user, location.pathname]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header-inner">
        <Link to="/" className="wordmark" aria-label="Frog Trading Post">
          <BrandMark />
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav-bar" />
          <span className="nav-bar" />
          <span className="nav-bar" />
        </button>

        <nav id="site-nav" className={open ? 'nav nav-open' : 'nav'} aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
          {configured && user ? (
            <>
              <NavLink to="/messages">Inbox{unread ? ` (${unread})` : ''}</NavLink>
              <NavLink to={ownProfilePath(profile)}>Profile</NavLink>
              {isModeratorRole(profile?.role) ? <NavLink to="/mod">Mod</NavLink> : null}
            </>
          ) : (
            <NavLink to="/login">{configured ? 'Join' : 'Account'}</NavLink>
          )}
        </nav>

        <Link className="btn btn-primary header-buy" to={user ? '/marketplace/new' : '/login'}>
          {user ? 'Sell' : 'Join free'}
        </Link>
      </div>
    </header>
  );
};
