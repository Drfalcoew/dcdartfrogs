// src/components/home/Hero.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';

export const Hero: React.FC = () => {
  return (
    <Section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            PURPOSE-BUILT DART FROG EQUIPMENT
          </p>

          <h1>Dart Frog Gear, Printed by Keepers.</h1>

          <p className="hero-description">
            Aquarium conversion kits, reusable fruit fly culture tools, and
            vivarium accessories designed, printed, and tested in a real frog room.
          </p>

          <div className="hero-actions">
            <Link to="/shop">
              <Button>Shop Dart Frog Gear</Button>
            </Link>

            <Link to="/conversion-kits">
              <Button variant="secondary">
                View Conversion Kits
              </Button>
            </Link>
          </div>

          <div className="hero-trust-row">
            <span>Designed in-house</span>
            <span aria-hidden="true">•</span>
            <span>Tested with real frogs</span>
            <span aria-hidden="true">•</span>
            <span>Printed in the USA</span>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-image-wrap">
            <img
              src="/images/hero_photo.webp"
              draggable="false"
              alt="Dart frog vivarium using DCDartFrogs equipment"
              className="hero-photo"
            />

            <div className="hero-product-callout">
              <span className="hero-product-callout-label">
                FEATURED PRODUCT
              </span>

              <strong>Horizontal Aquarium Conversion Kit</strong>

              <Link to="/conversion-kits">
                See the kit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};