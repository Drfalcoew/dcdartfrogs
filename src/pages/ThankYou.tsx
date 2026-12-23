import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { Section } from '../components/ui/Section';
import { getKit, KitId } from '../data/site';
import { shopHomePath } from '../data/paths';
import { trackPurchase } from '../lib/analytics';

const isKitId = (value: string): value is KitId => value === '10' || value === '20';

export const ThankYou: React.FC = () => {
  const [params] = useSearchParams();
  const kitParam = params.get('kit') ?? '';
  const sessionId = params.get('session_id') ?? '';
  const kit = isKitId(kitParam) ? getKit(kitParam) : undefined;

  useEffect(() => {
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex');
    return () => {
      robots?.setAttribute('content', 'index,follow');
    };
  }, []);

  useEffect(() => {
    if (!kit || !sessionId) {
      return;
    }
    trackPurchase(kit, sessionId);
  }, [kit, sessionId]);

  return (
    <>
      <Seo
        title="Order received — Frog Trading Post"
        description="Your kit payment was received."
        path="/thank-you"
        robots="noindex,follow"
      />
      <Section className="page-intro">
        <p className="kicker">Thank you</p>
        <h1>Payment received.</h1>
        <p className="lede">
          {kit
            ? `${kit.name} (${kit.priceLabel}). Drew will print it in California.`
            : 'Drew will print your kit in California.'}{' '}
          The aquarium is not included. Shipping is whatever Stripe showed at checkout.
        </p>
        <p>
          <Link to={shopHomePath}>Back to the kits</Link>
        </p>
      </Section>
    </>
  );
};
