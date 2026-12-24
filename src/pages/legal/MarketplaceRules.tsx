import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';

export const MarketplaceRules: React.FC = () => {
  return (
    <>
      <Seo
        title="Marketplace rules — Frog Trading Post"
        description="Rules for live-animal and supply sales. Follow the law, ship safely, and deal directly. Frog Trading Post is not a party to member sales."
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
          <h2>What you can list</h2>
          <p>
            List captive-bred animals and ordinary supplies. Do not list anything illegal. Do not
            list wild-caught animals where that is prohibited. Do not list CITES-protected or
            endangered species unless you have the proper permits.
          </p>
          <h2>Follow your state and local laws</h2>
          <p>
            Some species are banned in some states. You are responsible for knowing the rules where
            you and the other person live. If you are unsure, do not list it.
          </p>
          <h2>Honest listings</h2>
          <p>
            Describe species, morph or locale, sex, age, and quantity accurately. Do not mislabel or
            misrepresent an animal. Mark a listing pending or sold when it is no longer available.
          </p>
          <h2>Buyers and sellers deal directly</h2>
          <p>
            Payment, pickup, shipping, refunds, and the condition of animals or goods are between
            the buyer and the seller. Frog Trading Post is not a party to any sale and does not
            guarantee animals, payments, or shipping. Use a protected payment method, and check the
            seller’s history before you pay.
          </p>
          <h2>Live animal shipping</h2>
          <p>
            Shipping must follow the carrier’s rules and the law. USPS does not take reptiles or
            amphibians. Use a reptile-friendly carrier or an overnight service, and pack so the
            animal is safe from heat and cold. Agree on the shipper and arrival day before money
            moves.
          </p>
          <h2>Moderation</h2>
          <p>
            Admins and mods may remove listings and ban accounts that break these rules.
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
