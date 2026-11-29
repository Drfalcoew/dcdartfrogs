import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../../data/site';

const links = [
  { to: '/conversion-kits', label: 'Kit' },
  { to: '/fruit-fly-tools', label: 'Fruit flies' },
  { to: '/guides', label: 'Guides' },
  { to: '/gallery', label: 'Photos' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header-inner">
        <Link to="/" className="wordmark">
          DC Dart Frogs
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="site-nav" className={open ? 'nav nav-open' : 'nav'} aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
          <a className="nav-mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </nav>

        <Link className="btn btn-primary header-buy" to="/conversion-kits#order">
          Buy the kit
        </Link>
      </div>
    </header>
  );
};
