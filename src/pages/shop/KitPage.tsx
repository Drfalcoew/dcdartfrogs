import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { ProductJsonLd } from '../../components/seo/ProductJsonLd';
import { Section } from '../../components/ui/Section';
import { PhotoSlot } from '../../components/ui/PhotoSlot';
import { Kit, kitIncludes, site } from '../../data/site';
import { kitPhotos } from '../../data/photos';

type KitPageProps = {
  kit: Kit;
};

export const KitPage: React.FC<KitPageProps> = ({ kit }) => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);
  const photo = kitPhotos[selected];
  const hasCheckout = kit.stripeUrl.length > 0;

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
        title={`${kit.name} — ${kit.priceLabel} | DC Dart Frogs`}
        description={`${kit.summary} ${kit.priceLabel}, printed to order in ${site.location}.`}
        path={`/${kit.slug}`}
      />
      <ProductJsonLd kit={kit} />

      <Section className="product">
        <div className="product-grid">
          <div>
            {kit.id === '10' ? (
              <>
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
              </>
            ) : (
              <PhotoSlot
                label="20-gallon photo"
                detail="No photo of the 20-gallon kit is on the site yet. The price is $39."
              />
            )}
          </div>

          <div id="order" className="order">
            <p className="kicker">Prototype kit</p>
            <h1>{kit.name}</h1>
            <p className="price">{kit.priceLabel}</p>
            <p>{kit.summary}</p>
            <div className="notice">
              <strong>The aquarium is not included.</strong>
              <p>You supply the glass tank and stand it vertically. This price is the printed front.</p>
            </div>
            <button type="button" className="btn btn-primary btn-buy" onClick={order}>
              {hasCheckout ? 'Buy' : 'Order'} — {kit.priceLabel}
            </button>
            <p className="fine">
              {hasCheckout
                ? 'Checkout is Stripe’s page. Shipping is calculated there.'
                : 'The order form is the next step. Shipping cost is not listed on this site.'}
            </p>
            <dl className="spec">
              <div>
                <dt>Fit</dt>
                <dd>Standard {kit.id}-gallon aquarium</dd>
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
                <li>Measure the opening. Ten-gallon tanks are not all the same size.</li>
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
          <div className="prose">
            <h2>What this size is</h2>
            <p>
              A printed front for a standard 20-gallon aquarium, stood on end, in the same style as
              the <Link to="/10-gallon">10-gallon kit</Link>. A separate parts photo and a written
              parts list for this size are not on the site yet.
            </p>
            <p>The tank, silicone, substrate, lighting, and plants are not included.</p>
          </div>
        </Section>
      )}
    </>
  );
};
