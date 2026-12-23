import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';

export const MarketplaceRules: React.FC = () => {
  return (
    <>
      <Seo
        title="Marketplace rules — Frog Trading Post"
        description="Captive-bred only, follow local laws, and handle shipping safely. Frog Trading Post is not a party to member sales."
        path="/marketplace-rules"
      />
      <Section className="page-intro">
        <p className="kicker">Marketplace</p>
        <h1>Marketplace rules.</h1>
        <p className="lede">
          Members buy and sell with each other. Frog Trading Post is not a party to those sales.
        </p>
      </Section>
      <Section>
        <div className="prose">
          <h2>Captive-bred only</h2>
          <p>List captive-bred reptiles, amphibians, and invertebrates only. Do not list wild-caught animals.</p>
          <h2>Follow local and state laws</h2>
          <p>
            You are responsible for knowing whether a species, shipment, or sale is legal where you
            and the other person live. If you are unsure, do not list it.
          </p>
          <h2>Safe shipping</h2>
          <p>
            If you ship live animals, use a method that is legal, insulated, and timed so the
            animals are not left in extreme heat or cold. Agree on the shipper and arrival day
            before money moves.
          </p>
          <h2>Buyer and seller responsibility</h2>
          <p>
            Payment, pickup, shipping, refunds, and the condition of animals or goods are between
            the buyer and the seller. Frog Trading Post does not hold funds, inspect animals, or
            guarantee a sale.
          </p>
          <h2>Honest listings</h2>
          <p>
            Describe species, morph or locale, sex, age, and quantity as accurately as you can. Mark
            a listing pending or sold when it is no longer available.
          </p>
          <h2>Messages</h2>
          <p>
            Use on-site messages to arrange a sale. Do not pressure people to move off-site before
            you have the details you need.
          </p>
          <p>
            Also read the <Link to="/guidelines">community guidelines</Link> and{' '}
            <Link to="/terms">terms</Link>.
          </p>
        </div>
      </Section>
    </>
  );
};
