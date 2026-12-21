import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { shopHomePath } from '../../data/paths';

export const Community: React.FC = () => {
  return (
    <>
      <Seo
        title="Dart frog community coming soon — DC Dart Frogs"
        description="DC Dart Frogs is planning a community forum at dcdartfrogs.com. Care notes and species pages are already here. The kit shop will move to /shop."
        path="/community"
      />
      <Section className="page-intro">
        <p className="kicker">Community</p>
        <h1>A dart frog forum is coming.</h1>
        <p className="lede">
          The plan is to put a self-hosted Discourse forum at the root of dcdartfrogs.com and move
          the conversion-kit shop to /shop. That move has not happened yet. The kits are still sold
          from the current shop pages.
        </p>
      </Section>
      <Section>
        <div className="prose">
          <h2>What is here now</h2>
          <p>
            Until the forum opens, the useful public pages are the care guides, the species notes,
            and the kit listings. Those URLs are meant to stay readable next to a forum later.
          </p>
          <ul className="plain-list">
            <li>
              <Link to="/guides">Care guides</Link>
            </li>
            <li>
              <Link to="/species">Species notes</Link>
            </li>
            <li>
              <Link to={shopHomePath}>Current kit shop</Link>
            </li>
            <li>
              <Link to="/guides/buying-dart-frogs">Buying dart frogs</Link>
            </li>
          </ul>
          <h2>What this page is not</h2>
          <p>
            There is no signup form, member count, or launch date on this page. Those details are
            not published yet.
          </p>
          {/* TODO: add the forum launch date and signup URL when Discourse is live. */}
        </div>
      </Section>
    </>
  );
};
