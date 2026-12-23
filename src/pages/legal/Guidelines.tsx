import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';

export const Guidelines: React.FC = () => {
  return (
    <>
      <Seo
        title="Community guidelines — Frog Trading Post"
        description="Rules for posting, photos, and behavior on the Frog Trading Post community."
        path="/guidelines"
      />
      <Section className="page-intro">
        <p className="kicker">Community</p>
        <h1>Community guidelines.</h1>
        <p className="lede">This is a keeper forum. Keep it useful, legal, and safe for the animals.</p>
      </Section>
      <Section>
        <div className="prose">
          <h2>Be decent</h2>
          <p>No harassment, hate, or dogpiling. Disagree about husbandry without attacking people.</p>
          <h2>Animals come first</h2>
          <p>
            Do not post advice that treats animals as disposable. Health threads are keeper notes,
            not a substitute for a qualified veterinarian.
          </p>
          <h2>Captive-bred only</h2>
          <p>
            Do not advertise wild-caught reptiles or amphibians. Marketplace rules live on the{' '}
            <Link to="/marketplace-rules">marketplace rules</Link> page.
          </p>
          <h2>Photos and privacy</h2>
          <p>
            Post photos you have the right to share. Do not post other people’s addresses, phone
            numbers, or payment details.
          </p>
          <h2>Spam</h2>
          <p>No unsolicited ads outside the marketplace, and no flooding boards with repeat posts.</p>
          <h2>Moderation</h2>
          <p>
            Use Report on a post, listing, or profile. Moderators can pin, lock, or remove content.
            Repeat or serious problems can lose posting access.
          </p>
        </div>
      </Section>
    </>
  );
};
