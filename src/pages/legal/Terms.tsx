import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { site } from '../../data/site';

export const Terms: React.FC = () => {
  return (
    <>
      <Seo
        title="Terms — Frog Trading Post"
        description="Terms for using the Frog Trading Post site, kit shop, forum, and member marketplace."
        path="/terms"
      />
      <Section className="page-intro">
        <p className="kicker">Legal</p>
        <h1>Terms of use.</h1>
        <p className="lede">These terms cover frogtradingpost.com, including the kit shop and the community.</p>
      </Section>
      <Section>
        <div className="prose">
          <h2>The site</h2>
          <p>
            {site.name} is run by {site.owner} in {site.location}. The kit shop sells printed
            conversion fronts for Petco Imagitarium aquariums. The community lets members post,
            list items, and message each other.
          </p>
          <h2>Accounts</h2>
          <p>
            You need an account to post, list, or message. Keep your sign-in email secure. You are
            responsible for what you post under your account.
          </p>
          <h2>Kit shop</h2>
          <p>
            Kit checkout happens on Stripe. The aquarium is not included. Printed fronts fit Petco
            Imagitarium tanks only.
          </p>
          <h2>Member sales</h2>
          <p>
            Buyers and sellers deal directly. {site.name} is not a party to any sale and does not
            guarantee animals, payments, or shipping. See the{' '}
            <Link to="/marketplace-rules">marketplace rules</Link>.
          </p>
          <h2>Content</h2>
          <p>
            You keep ownership of what you post. You give {site.name} permission to show that
            content on the site. Moderators may remove content that breaks the{' '}
            <Link to="/guidelines">guidelines</Link>.
          </p>
          <h2>No professional advice</h2>
          <p>
            Care notes and forum posts are general keeper information. They are not veterinary,
            legal, or shipping advice.
          </p>
          <h2>Availability</h2>
          <p>
            The community depends on third-party services, including Supabase for accounts and
            data. Features can be unavailable during setup or an outage.
          </p>
          <h2>Contact</h2>
          <p>
            Kit questions go through the <Link to="/contact">order form</Link>. Privacy details are
            on the <Link to="/privacy">privacy page</Link>.
          </p>
        </div>
      </Section>
    </>
  );
};
