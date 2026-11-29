import React from 'react';
import { Link } from 'react-router-dom';
import { kits, site } from '../../data/site';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="wordmark">DC Dart Frogs</p>
          <p>
            Printed in {site.location} by {site.owner}.
          </p>
        </div>
        <div>
          <p className="footer-label">Kits</p>
          <ul className="footer-links">
            <li>
              <Link to="/10-gallon">
                {kits[0].name} — {kits[0].priceLabel}
              </Link>
            </li>
            <li>
              <Link to="/20-gallon">
                {kits[1].name} — {kits[1].priceLabel}
              </Link>
            </li>
            <li>
              <Link to="/contact">Order</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Also</p>
          <ul className="footer-links">
            <li>
              <Link to="/guides">Care notes</Link>
            </li>
            <li>
              <Link to="/gallery">Photos</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
          <p>Petco Imagitarium tanks only. The tank is not included. Shipping is calculated at Stripe.</p>
        </div>
      </div>
      <div className="wrap footer-meta">
        <p>
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
};
