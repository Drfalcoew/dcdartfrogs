import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { kits } from '../../data/site';

const links = [
  { to: '/10-gallon', label: `10-gallon ${kits[0].priceLabel}` },
  { to: '/20-gallon', label: `20-gallon ${kits[1].priceLabel}` },
  { to: '/contact', label: 'Order' },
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
        </nav>

        <Link className="btn btn-primary header-buy" to="/#kits">
          Kits
        </Link>
      </div>
    </header>
  );
};
