import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { JsonLd } from '../../components/seo/JsonLd';
import { Section } from '../../components/ui/Section';
import { KitChoices } from '../../components/shop/KitChoices';
import { kits, site } from '../../data/site';
import { kitPath, shopHomePath } from '../../data/paths';
import { twentyGallonPhotos } from '../../data/photos';
import { trackSelectItem } from '../../lib/analytics';

const hero = twentyGallonPhotos[0];

export const Shop: React.FC = () => {
  return (
    <>
      <Seo
        title="Frog Trading Post shop — 10-gallon and 20-gallon conversion kits"
        description={site.description}
        path={shopHomePath}
      />
      <JsonLd
        id="shop-org-jsonld"
        data={{
          '@context': 'https://schema.org',
          '@type': 'OnlineStore',
          name: site.name,
          url: `${site.url}${shopHomePath}`,
          image: `${site.url}/images/products/10g-vertical-kit-front.webp`,
          description: site.description,
        }}
      />

      <section className="page-hero page-hero-shop">
        <div className="wrap page-hero-inner">
          <div>
            <p className="kicker">Kit shop</p>
            <h2>Conversion kits from the same keeper community.</h2>
            <p className="page-hero-sub">Printed fronts for Imagitarium tanks, sold alongside the marketplace and wall.</p>
          </div>
        </div>
      </section>
      <Section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Printed by a keeper</p>
            <h1>Dart frog fronts. Two sizes.</h1>
            <p className="lede">
              A printed door for a Petco Imagitarium aquarium, stood on end. 10-gallon{' '}
              {kits[0].priceLabel}. 20-gallon {kits[1].priceLabel}. Same front, scaled to that tank.
              These do not fit other brands. {site.owner} prints them in {site.location}. The glass
              is not included.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={kits[0].stripeUrl}>
                Buy the 10-gallon — {kits[0].priceLabel}
              </a>
              <Link
                className="btn btn-secondary"
                to={kitPath(kits[1].slug)}
                onClick={() => trackSelectItem(kits[1], 'Shop')}
              >
                See the 20-gallon — {kits[1].priceLabel}
              </Link>
            </div>
            <p className="hero-trust">
              <span>Printed to order</span>
              <span aria-hidden="true">·</span>
              <span>California</span>
              <span aria-hidden="true">·</span>
              <span>Imagitarium only</span>
            </p>
          </div>

          <div className="hero-media">
            <img
              className="hero-photo"
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="section-head">
          <p className="kicker">The kits</p>
          <h2>Imagitarium only. 10 or 20 gallon.</h2>
        </div>
        <KitChoices />
      </Section>

      <Section>
        <div className="section-head">
          <p className="kicker">Notes</p>
          <h2>Care notes for the frog room.</h2>
          <p>
            The kit shop does not sell frogs. Members can list captive-bred animals on the
            marketplace. The guides and species pages are here for keepers who want a tank that
            actually works.
          </p>
        </div>
        <ul className="link-list">
          <li>
            <Link to="/guides/beginner-dart-frogs">Beginner path into dart frogs</Link>
          </li>
          <li>
            <Link to="/guides/dart-frog-vivarium-setup">Vivarium setup</Link>
          </li>
          <li>
            <Link to="/species">Species notes</Link>
          </li>
          <li>
            <Link to="/?c=for-sale">Member listings</Link>
          </li>
        </ul>
      </Section>

      <Section className="band band-dark">
        <div className="funnel">
          <div>
            <p className="kicker">Checkout</p>
            <h2>Pay on Stripe. Shipping is calculated there.</h2>
            <p>Petco Imagitarium tanks only. You are buying the printed front. You bring the glass.</p>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href={kits[0].stripeUrl}>
              10-gallon — {kits[0].priceLabel}
            </a>
            <a className="btn btn-secondary" href={kits[1].stripeUrl}>
              20-gallon — {kits[1].priceLabel}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
};
