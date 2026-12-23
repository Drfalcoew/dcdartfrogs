import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { Section } from '../components/ui/Section';
import { kitPath } from '../data/paths';

export const NotFound: React.FC = () => {
  return (
    <>
      <Seo
        title="Page not found — Frog Trading Post"
        description="That page is not on the Frog Trading Post site."
        path="/404"
        robots="noindex,follow"
      />
      <Section className="page-intro">
        <p className="kicker">404</p>
        <h1>That page is not on this site.</h1>
        <p className="lede">The link may be old. These pages are.</p>
        <ul className="link-list">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/?c=for-sale">For sale</Link>
          </li>
          <li>
            <Link to={kitPath('10-gallon')}>10-gallon kit — $29</Link>
          </li>
          <li>
            <Link to={kitPath('20-gallon')}>20-gallon kit — $44</Link>
          </li>
          <li>
            <Link to="/guides">Guides</Link>
          </li>
          <li>
            <Link to="/species">Species notes</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </Section>
    </>
  );
};
