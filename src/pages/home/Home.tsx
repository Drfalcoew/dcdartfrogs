import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { KitChoices } from '../../components/shop/KitChoices';
import { kits, site } from '../../data/site';
import { twentyGallonPhotos } from '../../data/photos';

const hero = twentyGallonPhotos[0];

export const Home: React.FC = () => {
  return (
    <>
      <Seo
        title="DC Dart Frogs — 10-gallon and 20-gallon conversion kits"
        description={site.description}
        path="/"
      />

      <Section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Printed by a keeper</p>
            <h1>Dart frog fronts. Two sizes.</h1>
            <p className="lede">
              A printed door for a standard aquarium stood on end. 10-gallon {kits[0].priceLabel}.
              20-gallon {kits[1].priceLabel}. Same front, scaled to the tank. {site.owner} prints
              them in {site.location}. The glass is not included.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={kits[0].stripeUrl}>
                Buy the 10-gallon — {kits[0].priceLabel}
              </a>
              <Link className="btn btn-secondary" to="/20-gallon">
                See the 20-gallon — {kits[1].priceLabel}
              </Link>
            </div>
            <p className="hero-trust">
              <span>Printed to order</span>
              <span aria-hidden="true">·</span>
              <span>California</span>
              <span aria-hidden="true">·</span>
              <span>Tank not included</span>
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
            <Link className="hero-callout" to="/20-gallon">
              <span>20-gallon, set up</span>
              <strong>{kits[1].priceLabel}</strong>
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <div className="section-head">
          <p className="kicker">The kits</p>
          <h2>Same front. Pick the aquarium.</h2>
        </div>
        <KitChoices />
      </Section>

      <Section className="band band-dark">
        <div className="funnel">
          <div>
            <p className="kicker">Checkout</p>
            <h2>Pay on Stripe. Shipping is calculated there.</h2>
            <p>The listing is the printed front only. You bring the glass tank.</p>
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
