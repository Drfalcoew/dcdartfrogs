// src/pages/shop/ConversionKits.tsx

import React, { useState } from 'react';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';

const STRIPE_PAYMENT_LINK =
  'https://buy.stripe.com/5kQ00i101fy93amcwy5ZC02';

const productImages = [
  {
    src: '/images/products/10g-vertical-kit-main.webp',
    alt: 'DCDartFrogs 10-gallon vertical aquarium conversion kit',
  },
  {
    src: '/images/products/10g-vertical-kit-front.webp',
    alt: 'Front view of the assembled 10-gallon vertical conversion kit',
  },
  {
    src: '/images/products/10g-vertical-kit-open.webp',
    alt: 'Conversion kit doors shown open',
  },
  {
    src: '/images/products/10g-vertical-kit-parts.webp',
    alt: 'Printed components included with the conversion kit',
  },
];

const includedItems = [
  'Printed lower door frame',
  'Printed upper ventilation panel',
  'Two front-opening doors',
  'Door hinges and latching components',
  'Ventilation screen sections',
  'Assembly and installation instructions',
];

const compatibilityItems = [
  'Designed for a standard 10-gallon glass aquarium',
  'Aquarium must be positioned vertically',
  'Measure your aquarium before ordering',
  'Aquarium, substrate, lighting, and plants are not included',
];

export const ConversionKits: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState(productImages[0]);

  const handlePurchase = () => {
    if (STRIPE_PAYMENT_LINK.includes('REPLACE_WITH')) {
      window.alert(
        'Add your Stripe Payment Link to STRIPE_PAYMENT_LINK before accepting orders.',
      );
      return;
    }

    window.location.assign(STRIPE_PAYMENT_LINK);
  };

  return (
    <main className="product-page">
      <Section className="product-hero">
        <div className="product-layout">
          <div className="product-gallery">
            <div className="product-main-image">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                draggable="false"
              />
            </div>

            <div
              className="product-thumbnails"
              aria-label="Product images"
            >
              {productImages.map((image) => {
                const isSelected = image.src === selectedImage.src;

                return (
                  <button
                    key={image.src}
                    type="button"
                    className={`product-thumbnail ${
                      isSelected ? 'product-thumbnail-active' : ''
                    }`}
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View ${image.alt}`}
                    aria-pressed={isSelected}
                  >
                    <img src={image.src} alt="" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="product-purchase-panel">
            <p className="product-eyebrow">
              AQUARIUM CONVERSION KIT
            </p>

            <h1>10-Gallon Vertical Conversion Kit</h1>

            <p className="product-summary">
              Convert a standard 10-gallon aquarium into a clean,
              front-opening vertical vivarium using components designed
              specifically for dart frog keepers.
            </p>

            <div className="product-rating-line">
              <span>Keeper-designed</span>
              <span aria-hidden="true">•</span>
              <span>Printed in California</span>
              <span aria-hidden="true">•</span>
              <span>Made to order</span>
            </div>

            <div className="product-price-block">
              <span className="product-price">$34.99</span>
              <span className="product-shipping">
                Shipping calculated at checkout
              </span>
            </div>

            <div className="product-notice">
              <strong>The aquarium is not included.</strong>
              <span>
                This listing includes the conversion components only. No glass included.
              </span>
            </div>

            <div className="product-purchase-actions">
              <Button onClick={handlePurchase}>
                Buy the Conversion Kit
              </Button>

              <p className="product-payment-note">
                Secure checkout powered by Stripe
              </p>
            </div>

            <div className="product-quick-details">
              <div>
                <span>Fit</span>
                <strong>Standard 10-gallon aquarium</strong>
              </div>

              <div>
                <span>Orientation</span>
                <strong>Vertical</strong>
              </div>

              <div>
                <span>Production</span>
                <strong>Printed to order</strong>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="product-information">
        <div className="product-information-grid">
          <article className="product-info-card">
            <p className="product-info-number">01</p>
            <h2>What It Does</h2>
            <p>
              A standard aquarium is inexpensive and easy to find, but it
              was not designed for front access. This kit creates a
              purpose-built front opening while preserving useful upper
              ventilation.
            </p>
          </article>

          <article className="product-info-card">
            <p className="product-info-number">02</p>
            <h2>Why Vertical?</h2>
            <p>
              Positioning a 10-gallon aquarium vertically provides more
              climbing height for plants, hardscape, and arboreal use while
              keeping the footprint compact.
            </p>
          </article>

          <article className="product-info-card">
            <p className="product-info-number">03</p>
            <h2>Built in a Frog Room</h2>
            <p>
              The design comes from real vivarium use—not from a generic
              novelty-print catalog. Each revision is tested around humidity,
              feeding, maintenance, and daily access.
            </p>
          </article>
        </div>
      </Section>

      <Section className="product-details-section">
        <div className="product-details-grid">
          <div className="product-details-copy">
            <p className="section-eyebrow">IN THE BOX</p>
            <h2>Everything Needed for the Conversion Hardware</h2>

            <ul className="product-check-list">
              {includedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="product-details-copy">
            <p className="section-eyebrow">CHECK BEFORE ORDERING</p>
            <h2>Compatibility and Requirements</h2>

            <ul className="product-check-list">
              {compatibilityItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="product-measurement-section">
        <div className="product-measurement-panel">
          <div>
            <p className="section-eyebrow">MEASURE BEFORE ORDERING</p>
            <h2>Confirm Your Aquarium Dimensions</h2>
            <p>
              Aquarium dimensions can vary slightly by manufacturer. Measure
              the outside width and glass opening before ordering so we can
              confirm compatibility.
            </p>
          </div>

          <a href="/contact" className="btn btn-secondary">
            Ask About Fitment
          </a>
        </div>
      </Section>

      <Section className="product-final-cta">
        <div className="product-final-cta-inner">
          <div>
            <p className="funnel-eyebrow">FIRST DCDARTFROGS KIT</p>
            <h2>Build Upward.</h2>
            <p>
              Turn an ordinary 10-gallon aquarium into a compact,
              front-opening vivarium without fabricating every component
              yourself.
            </p>
          </div>

          <div className="product-final-actions">
            <Button onClick={handlePurchase}>
              Order the 10-Gallon Kit — $34.99
            </Button>

            <span>Made to order in California</span>
          </div>
        </div>
      </Section>
    </main>
  );
};