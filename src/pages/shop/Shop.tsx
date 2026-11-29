import React from 'react';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { KitChoices } from '../../components/shop/KitChoices';
import { kits } from '../../data/site';

export const Shop: React.FC = () => {
  return (
    <>
      <Seo
        title={`Kits — ${kits[0].priceLabel} and ${kits[1].priceLabel} | DC Dart Frogs`}
        description={`10-gallon prototype conversion kit ${kits[0].priceLabel}. 20-gallon prototype conversion kit ${kits[1].priceLabel}. The glass tank is not included.`}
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
