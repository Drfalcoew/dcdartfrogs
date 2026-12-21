import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { site } from '../../data/site';

export const Privacy: React.FC = () => {
  return (
    <>
      <Seo
        title="Privacy — DC Dart Frogs"
        description="How DC Dart Frogs uses Google Analytics, the order email form, and Stripe checkout. No account system is on this site."
        path="/privacy"
      />
      <Section className="page-intro">
        <p className="kicker">Privacy</p>
        <h1>What this site collects.</h1>
        <p className="lede">
          DC Dart Frogs is a small kit shop. There is no customer account system on this website.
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
            dcdartfrogs.com. Shipping is calculated on Stripe.
          </p>
          <h2>Questions</h2>
          <p>
            Use the <Link to="/contact">order form</Link> if you need to ask about a kit. This page
            describes the current site. It will need an update when the community forum launches.
          </p>
          {/* TODO: add a public contact email on the site if Drew wants one listed again. */}
        </div>
      </Section>
    </>
  );
};
