// src/pages/GuidePage.tsx

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { GuideArticle } from './GuideArticle';
import { getGuideBySlug } from '../../data/guides';

export const GuidePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <main className="guide-not-found">
        <Section>
          <div className="guide-not-found-inner">
            <p className="section-eyebrow">GUIDE NOT FOUND</p>

            <h1>That Guide Isn’t Here Yet.</h1>

            <p>
              The link may be outdated, or the guide may still be under
              development.
            </p>

            <Link to="/guides">
              <Button>Return to Guides</Button>
            </Link>
          </div>
        </Section>
      </main>
    );
  }

  return <GuideArticle {...guide} />;
};