import React from 'react';
import { Link } from 'react-router-dom';
import { COMMUNITY_OPENING_SOON } from '../../lib/community/config';
import { shopHomePath } from '../../data/paths';

type OpeningSoonProps = {
  title?: string;
};

export const OpeningSoon: React.FC<OpeningSoonProps> = ({ title = 'Community opening soon' }) => {
  return (
    <div className="opening-soon">
      <p className="kicker">Community</p>
      <h1>{title}</h1>
      <p className="lede">{COMMUNITY_OPENING_SOON}</p>
      <ul className="link-list">
        <li>
          <Link to="/guides">Care guides</Link>
        </li>
        <li>
          <Link to="/species">Species notes</Link>
        </li>
        <li>
          <Link to={shopHomePath}>Kit shop</Link>
        </li>
      </ul>
    </div>
  );
};
