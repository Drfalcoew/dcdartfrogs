import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { site } from '../../data/site';
import { kitPhotos } from '../../data/photos';

export const Shop: React.FC = () => {
  return (
    <>
      <Seo
        title="What is for sale — DC Dart Frogs"
        description="The 10-gallon vertical conversion kit is the only DC Dart Frogs product with a price and checkout. The fruit fly insert and accessories are not for sale."
        path="/shop"
      />
      <Section className="page-intro">
        <p className="kicker">Shop</p>
        <h1>What is for sale</h1>
        <p className="lede">
          One product has a price. The other pages are here so you do not land on an empty catalog.
        </p>
      </Section>
      <Section>
        <article className="catalog">
          <img
            src={kitPhotos[0].src}
            alt={kitPhotos[0].alt}
            width={kitPhotos[0].width}
            height={kitPhotos[0].height}
          />
          <div>
            <p className="status">For sale</p>
            <h2>{site.kit.name}</h2>
            <p className="price">{site.kit.priceLabel}</p>
            <p>
              Printed front for a standard 10-gallon aquarium stood on end. The tank is not
              included. Shipping is calculated at Stripe checkout.
            </p>
            <Button to="/conversion-kits#order">Buy the kit — {site.kit.priceLabel}</Button>
          </div>
        </article>

        <div className="stack">
          <article className="row-card">
            <p className="status">Not for sale</p>
            <div>
              <h3>Fruit fly culture insert</h3>
              <p>Prototype. No price.</p>
            </div>
            <Link to="/fruit-fly-tools">Status</Link>
          </article>
          <article className="row-card">
            <p className="status">Not for sale</p>
            <div>
              <h3>Vivarium accessories</h3>
              <p>Nothing listed.</p>
            </div>
            <Link to="/vivarium-accessories">Note</Link>
          </article>
          <article className="row-card">
            <p className="status">Not for sale</p>
            <div>
              <h3>Horizontal conversion kit</h3>
              <p>No listing, no price, and no product photo of a finished horizontal kit.</p>
            </div>
            <Link to="/contact?subject=horizontal-kit">Ask</Link>
          </article>
        </div>
      </Section>
    </>
  );
};
