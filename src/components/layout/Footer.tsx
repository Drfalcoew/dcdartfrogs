import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../data/site';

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
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <p className="footer-label">On this site</p>
          <ul className="footer-links">
            <li>
              <Link to="/conversion-kits">10-gallon kit — {site.kit.priceLabel}</Link>
            </li>
            <li>
              <Link to="/shop">What is for sale</Link>
            </li>
            <li>
              <Link to="/guides">Care guides</Link>
            </li>
            <li>
              <Link to="/gallery">Photos</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Ordering</p>
          <p>
            One product has a price and a checkout link. Shipping cost is calculated on the Stripe
            page. A written shipping, returns, or live-arrival policy is not published.
          </p>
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
