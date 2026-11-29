import React from 'react';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { KitChoices } from '../../components/shop/KitChoices';

export const Shop: React.FC = () => {
  return (
    <>
      <Seo
        title="Kits — $29 and $39 | DC Dart Frogs"
        description="10-gallon prototype conversion kit $29. 20-gallon prototype conversion kit $39. The glass tank is not included."
        path="/shop"
      />
      <Section className="page-intro">
        <p className="kicker">Kits</p>
        <h1>10-gallon and 20-gallon.</h1>
        <p className="lede">Both are printed fronts. The aquarium is not included.</p>
        <KitChoices />
      </Section>
    </>
  );
};
