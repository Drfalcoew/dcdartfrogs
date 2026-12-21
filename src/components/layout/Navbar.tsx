import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { kitPath, shopHomePath } from '../../data/paths';

const links = [
  { to: kitPath('10-gallon'), label: '10-gallon' },
  { to: kitPath('20-gallon'), label: '20-gallon' },
  { to: '/guides', label: 'Guides' },
  { to: '/species', label: 'Species' },
  { to: '/about', label: 'About' },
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
          DCDartFrogs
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
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link className="btn btn-primary header-buy" to={`${shopHomePath === '/' ? '/#kits' : shopHomePath}`}>
          Shop kits
        </Link>
      </div>
    </header>
  );
};
