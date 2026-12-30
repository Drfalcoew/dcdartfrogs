import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { site } from '../../data/site';

export const Privacy: React.FC = () => {
  return (
    <>
      <Seo
        title="Privacy — Frog Trading Post"
        description="How Frog Trading Post uses Google Analytics, Stripe checkout, and community accounts, posts, listings, and messages."
        path="/privacy"
      />
      <Section className="page-intro">
        <p className="kicker">Privacy</p>
        <h1>What this site collects.</h1>
        <p className="lede">
          The kit shop and the community collect different things. This page describes both.
        </p>
      </Section>
      <Section>
        <div className="prose">
          <h2>Google Analytics</h2>
          <p>
            The site loads Google Analytics 4 with measurement ID {site.gaMeasurementId}. It records
            page views and kit events such as viewing a kit, starting Stripe checkout, and a
            completed purchase when Stripe returns a session id. Ad storage is denied. Analytics
            storage is granted.
          </p>
          <h2>Order form</h2>
          <p>
            The contact form opens your own email app. The site does not keep a copy of that
            message. If you send email, that message lives in email, not in a database on this
            site.
          </p>
          <h2>Stripe</h2>
          <p>
            Kit checkout happens on Stripe’s payment pages. Card details are entered there, not on
            frogtradingpost.com. Shipping is calculated on Stripe.
          </p>
          <h2>Community accounts</h2>
          <p>
            If you join the community, sign-in is handled by Supabase. You use an email and
            password. The site stores a profile with a username, display name, optional
            avatar, state or region, bio, join date, email notification preference, and staff or verified-breeder flags.
            Frog Trading Post sends a welcome email when you join, and can email you when someone
            replies to your post. Reply emails can be turned off in Settings.
          </p>
          <h2>Posts, listings, photos, and messages</h2>
          <p>
            Wall posts, wall comments, forum posts, marketplace listings, uploaded photos, likes,
            reports, blocks, sale feedback, and direct messages are stored so the community can
            show them to the people who should see them. Direct messages are visible to the two members in the
            conversation, and to moderators when needed for safety.
          </p>
          <h2>What other members can see</h2>
          <p>
            Your public profile, forum posts, and listings are visible on the site. Your email
            address is not shown on your public profile.
          </p>
          <h2>Questions</h2>
          <p>
            Use the <Link to="/contact">order form</Link> if you need to ask about a kit. Community
            rules are on the <Link to="/guidelines">guidelines</Link> page.
          </p>
        </div>
      </Section>
    </>
  );
};
