// src/components/home/FunnelStrip.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';

export const FunnelStrip: React.FC = () => {
  return (
    <Section className="funnel-strip">
      <div className="funnel-strip-inner">
        <div className="funnel-strip-copy">
          <p className="funnel-eyebrow">
            START WITH THE ENCLOSURE
          </p>

          <h2>Convert an Aquarium Into a Dart Frog Vivarium.</h2>

          <p>
            Skip the improvised parts and messy workarounds. Our horizontal
            conversion kits are designed to create a clean, secure, front-opening
            setup using standard glass aquariums.
          </p>

          <div className="funnel-benefits">
            <span>Multiple aquarium sizes</span>
            <span>Keeper-designed components</span>
            <span>Printed to order</span>
          </div>
        </div>

        <div className="funnel-strip-actions">
          <Link to="/conversion-kits">
            <Button>Shop Conversion Kits</Button>
          </Link>

          <Link to="/builds">
            <Button variant="secondary">
              See Our Builds
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
};