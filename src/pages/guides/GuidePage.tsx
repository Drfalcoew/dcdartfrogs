import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Seo } from '../../components/seo/Seo';
import { JsonLd } from '../../components/seo/JsonLd';
import { GuideArticle } from './GuideArticle';
import { getGuideBySlug } from '../../data/guides';
import { site } from '../../data/site';

export const GuidePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <>
        <Seo
          title="Guide not found — Frog Trading Post"
          description="That guide is not on the Frog Trading Post site."
          path={`/guides/${slug ?? ''}`}
          robots="noindex,follow"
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

  const path = `/guides/${guide.slug}`;
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    dateModified: guide.updated ?? 'December 2026',
    author: {
      '@type': 'Organization',
      name: site.name,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: `${site.url}${path}`,
    ...(guide.heroImage ? { image: `${site.url}${guide.heroImage}` } : {}),
  };

  return (
    <>
      <Seo
        title={`${guide.title} — Frog Trading Post`}
        description={guide.description}
        path={path}
        image={guide.heroImage}
        type="article"
      />
      <JsonLd id={`article-jsonld-${guide.slug}`} data={articleLd} />
      {guide.faqs && guide.faqs.length > 0 ? (
        <JsonLd
          id={`faq-jsonld-${guide.slug}`}
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }}
        />
      ) : null}
      <GuideArticle {...guide} />
    </>
  );
};
