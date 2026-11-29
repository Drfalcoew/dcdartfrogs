import React from 'react';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { PhotoSlot } from '../../components/ui/PhotoSlot';

export const VivariumAccessories: React.FC = () => {
  return (
    <>
      <Seo
        title="Vivarium accessories — nothing listed | DC Dart Frogs"
        description="DC Dart Frogs does not currently list vivarium accessories for sale. No prices or product photos."
        path="/vivarium-accessories"
      />
      <Section className="page-intro">
        <p className="kicker">No listing</p>
        <h1>Vivarium accessories are not for sale.</h1>
        <p className="lede">
          There is no price, photo, or checkout for feeding ledges, bromeliad cups, clips, or
          mounts. If you need a specific printed part, describe the tank and the part.
        </p>
        <Button to="/contact?subject=accessory">Ask about a part</Button>
        <div className="slot-gap">
          <PhotoSlot
            label="Accessory photos"
            detail="No product photos of accessories are in the site files."
          />
        </div>
      </Section>
    </>
  );
};
