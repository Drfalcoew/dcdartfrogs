import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { ProductJsonLd } from '../../components/seo/ProductJsonLd';
import { Section } from '../../components/ui/Section';
import { kitCompatibility, kitIncludes, site } from '../../data/site';
import { kitPhotos } from '../../data/photos';

export const ConversionKits: React.FC = () => {
  const [selected, setSelected] = useState(0);
  const photo = kitPhotos[selected];

  const buy = () => {
    if (site.kit.stripeUrl.includes('REPLACE_WITH')) {
      window.alert('The Stripe payment link is not set.');
      return;
    }
    window.location.assign(site.kit.stripeUrl);
  };

  return (
    <>
      <Seo
        title={`${site.kit.name} — ${site.kit.priceLabel} | DC Dart Frogs`}
        description="Printed front hardware for a standard 10-gallon aquarium stood vertically. $34.99, printed to order in California. The glass tank is not included."
        path="/conversion-kits"
      />
      <ProductJsonLd />

      <Section className="product">
        <div className="product-grid">
          <div>
            <div className="product-frame">
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
            </div>
            <p className="caption">{photo.caption}</p>
            <div className="thumbs" aria-label="Kit photos">
              {kitPhotos.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  className={index === selected ? 'thumb thumb-active' : 'thumb'}
                  onClick={() => setSelected(index)}
                  aria-label={item.caption}
                  aria-pressed={index === selected}
                >
                  <img src={item.src} alt="" width={item.width} height={item.height} />
                </button>
              ))}
            </div>
          </div>

          <div id="order" className="order">
            <p className="kicker">Aquarium conversion kit</p>
            <h1>{site.kit.name}</h1>
            <p className="price">{site.kit.priceLabel}</p>
            <p>
              Printed parts that close the front of a standard 10-gallon aquarium after you stand
              the tank on end. Doors for feeding and maintenance, vents at the top and bottom.
            </p>
            <div className="notice">
              <strong>The aquarium is not included.</strong>
              <p>You buy the glass tank yourself. This checkout is only the printed front.</p>
            </div>
            <button type="button" className="btn btn-primary btn-buy" onClick={buy}>
              Buy the kit — {site.kit.priceLabel}
            </button>
            <p className="fine">
              Checkout is Stripe’s page. Shipping is calculated there. This site does not show a
              shipping price.
            </p>
            <dl className="spec">
              <div>
                <dt>Fit</dt>
                <dd>Standard 10-gallon aquarium</dd>
              </div>
              <div>
                <dt>Orientation</dt>
                <dd>Vertical</dd>
              </div>
              <div>
                <dt>Production</dt>
                <dd>Printed to order in {site.location}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section>
        <div className="split">
          <div>
            <h2>In the box</h2>
            <ul className="plain-list">
              {kitIncludes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Before you order</h2>
            <ul className="plain-list">
              {kitCompatibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              “Ten gallon” is a capacity, not a guaranteed opening size. Measure the outside width
              and height of the opening, and check for a plastic rim.{' '}
              <Link to="/contact?subject=kit-fit">Ask about fit</Link> if the brand is unusual.
            </p>
          </div>
        </div>
      </Section>

      <Section className="band">
        <h2>Ordering facts</h2>
        <ul className="plain-list">
          <li>Price is {site.kit.priceLabel} for the printed kit.</li>
          <li>Printed to order in {site.location}. No lead time is published.</li>
          <li>Shipping cost is calculated at Stripe checkout. There is no separate shipping page.</li>
          <li>No returns policy is published.</li>
          <li>This is plastic hardware, not a live animal. There is no live-arrival guarantee.</li>
        </ul>
        <p>
          Installation notes are in the{' '}
          <Link to="/guides/10-gallon-aquarium-conversion">10-gallon conversion guide</Link>.
          Silicone has to cure before plants or frogs go in.
        </p>
      </Section>

    </>
  );
};
