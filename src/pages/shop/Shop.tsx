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
        description={`Petco Imagitarium only. 10-gallon ${kits[0].priceLabel}. 20-gallon ${kits[1].priceLabel}. Other brands will not fit. The tank is not included.`}
        path="/shop"
      />
      <Section className="page-intro">
        <p className="kicker">Kits</p>
        <h1>10-gallon and 20-gallon.</h1>
        <p className="lede">
          Both fit Petco Imagitarium aquariums only. Other brands will not fit. The tank is not
          included.
        </p>
        <KitChoices />
      </Section>
    </>
  );
};
