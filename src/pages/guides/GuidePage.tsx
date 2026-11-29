import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Seo } from '../../components/seo/Seo';
import { GuideArticle } from './GuideArticle';
import { getGuideBySlug } from '../../data/guides';

export const GuidePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <>
        <Seo
          title="Guide not found — DC Dart Frogs"
          description="That guide is not on the DC Dart Frogs site."
          path={`/guides/${slug ?? ''}`}
        />
        <Section className="page-intro">
          <h1>That guide is not here.</h1>
          <p>
            <Link to="/guides">Back to the guides</Link>
          </p>
        </Section>
      </>
    );
  }

  return (
    <>
      <Seo
        title={`${guide.title} — DC Dart Frogs`}
        description={guide.description}
        path={`/guides/${guide.slug}`}
      />
      <GuideArticle {...guide} />
    </>
  );
};
