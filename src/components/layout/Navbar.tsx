// src/components/layout/Navbar.tsx
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          DCDartFrogs
        </Link>

        <button
          className="navbar-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
        </button>

        <nav
          className={`navbar-links ${open ? 'navbar-links-open' : ''}`}
          aria-label="Primary navigation"
        >

          <NavLink to="/conversion-kits" onClick={closeMenu}>
            10-Gallon kit
          </NavLink>

          <NavLink to="/fruit-fly-tools" onClick={closeMenu}>
            Fruit Fly Tools
          </NavLink>

          <NavLink to="/builds" onClick={closeMenu}>
            Builds
          </NavLink>

          <NavLink to="/guides" onClick={closeMenu}>
            Guides
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
        </nav>

        <Link
          to="/contact"
          className="navbar-cta"
          onClick={closeMenu}
        >
          Contact
        </Link>
      </div>
    </header>
  );
};