import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { ProductJsonLd } from '../../components/seo/ProductJsonLd';
import { Section } from '../../components/ui/Section';
import { Kit, kitIncludes, site } from '../../data/site';
import { kitPath } from '../../data/paths';
import { kitPhotos, twentyGallonPhotos } from '../../data/photos';
import { trackViewItem } from '../../lib/analytics';

type KitPageProps = {
  kit: Kit;
};

export const KitPage: React.FC<KitPageProps> = ({ kit }) => {
  const navigate = useNavigate();
  const photos = kit.id === '20' ? twentyGallonPhotos : kitPhotos;
  const [selected, setSelected] = useState(0);
  const photo = photos[selected];
  const hasCheckout = kit.stripeUrl.length > 0;

  useEffect(() => {
    trackViewItem(kit, 'Kit page');
  }, [kit]);

  const order = () => {
    if (hasCheckout) {
      window.location.assign(kit.stripeUrl);
      return;
    }
    navigate(`/contact?kit=${kit.id}`);
  };

  return (
    <>
      <Seo
        title={`${kit.name} — ${kit.priceLabel} | Frog Trading Post`}
        description={`${kit.summary} ${kit.priceLabel}, printed to order in ${site.location}.`}
        path={kitPath(kit.slug)}
      />
      <ProductJsonLd kit={kit} />

      <Section className="product">
        <div className="product-grid">
          <div>
            <div className="product-frame">
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
            </div>
            <div className="thumbs" aria-label="Kit photos">
              {photos.map((item, index) => (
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
            <p className="kicker">Prototype kit</p>
            <h1>{kit.name}</h1>
            <p className="price">{kit.priceLabel}</p>
            <p>{kit.summary}</p>
            <div className="notice">
              <strong>The aquarium is not included.</strong>
              <p>
                Petco Imagitarium only. Other brands will not fit. You supply that tank and stand it
                vertically. This price is the printed front.
              </p>
            </div>
            {hasCheckout ? (
              <a className="btn btn-primary btn-buy" href={kit.stripeUrl}>
                Buy — {kit.priceLabel}
              </a>
            ) : (
              <button type="button" className="btn btn-primary btn-buy" onClick={order}>
                Order — {kit.priceLabel}
              </button>
            )}
            <p className="fine">
              {hasCheckout
                ? 'Checkout is Stripe’s page. Shipping is calculated there.'
                : 'The order form is the next step. Shipping cost is not listed on this site.'}
            </p>
            <dl className="spec">
              <div>
                <dt>Fit</dt>
                <dd>Petco Imagitarium {kit.id}-gallon only</dd>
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

      {kit.id === '10' ? (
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
                <li>Petco Imagitarium 10-gallon only. Aqueon and other brands will not fit.</li>
                <li>Aquarium, silicone, substrate, lighting, and plants are not included.</li>
                <li>
                  <Link to="/guides/10-gallon-aquarium-conversion">How the conversion goes together</Link>
                </li>
              </ul>
            </div>
          </div>
        </Section>
      ) : (
        <Section>
          <div className="split">
            <div>
              <h2>Before you order</h2>
              <ul className="plain-list">
                <li>Petco Imagitarium 20-gallon only. Aqueon and other brands will not fit.</li>
                <li>Aquarium, silicone, substrate, lighting, and plants are not included.</li>
                <li>
                  <Link to="/guides/20-gallon-aquarium-conversion">How the 20-gallon conversion fits</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>Photos on this page</h2>
              <p>
                The 20-gallon photos show two planted tanks side by side. Plants, misting, and
                livestock are not part of the kit.
              </p>
            </div>
          </div>
        </Section>
      )}
    </>
  );
};
