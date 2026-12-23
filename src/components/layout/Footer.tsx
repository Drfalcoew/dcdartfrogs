import React from 'react';
import { Link } from 'react-router-dom';
import { kits, site } from '../../data/site';
import { kitPath, shopHomePath } from '../../data/paths';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="wordmark">
            <BrandMark />
          </p>
          <p>
            A trading community for frog keepers, open to reptiles, amphibians, invertebrates, and supplies.
          </p>
        </div>
        <div>
          <p className="footer-label">Community</p>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/?c=for-sale">For sale</Link>
            </li>
            <li>
              <Link to="/guidelines">Guidelines</Link>
            </li>
            <li>
              <Link to="/marketplace-rules">Marketplace rules</Link>
            </li>
            <li>
              <Link to="/terms">Terms</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Also</p>
          <ul className="footer-links">
            <li>
              <Link to={shopHomePath}>Kit shop</Link>
            </li>
            <li>
              <Link to={kitPath(kits[0].slug)}>
                {kits[0].name} — {kits[0].priceLabel}
              </Link>
            </li>
            <li>
              <Link to={kitPath(kits[1].slug)}>
                {kits[1].name} — {kits[1].priceLabel}
              </Link>
            </li>
            <li>
              <Link to="/guides">Care notes</Link>
            </li>
            <li>
              <Link to="/species">Species</Link>
            </li>
            <li>
              <Link to="/gallery">Photos</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
          <p>Member sales are between buyers and sellers. The kit shop is separate.</p>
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
