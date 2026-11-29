// src/components/guides/GuideArticle.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';

export type GuideSection = {
  id: string;
  title: string;
  content: React.ReactNode;
};

export type GuideArticleProps = {
  category: string;
  title: string;
  description: string;
  readingTime: string;
  updated?: string;
  heroImage?: string;
  heroImageAlt?: string;
  sections: GuideSection[];
  relatedProduct?: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    route: string;
    buttonText: string;
  };
};

export const GuideArticle: React.FC<GuideArticleProps> = ({
  category,
  title,
  description,
  readingTime,
  updated,
  heroImage,
  heroImageAlt,
  sections,
  relatedProduct,
}) => {
  return (
    <main className="guide-article-page">
      <Section className="guide-article-hero">
        <div className="guide-article-hero-inner">
          <nav className="guide-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/guides">Guides</Link>
            <span aria-hidden="true">/</span>
            <span>{category}</span>
          </nav>

          <span className="guide-article-category">{category}</span>

          <h1>{title}</h1>

          <p className="guide-article-description">{description}</p>

          <div className="guide-article-meta">
            <span>{readingTime}</span>

            {updated && (
              <>
                <span aria-hidden="true">•</span>
                <span>Updated {updated}</span>
              </>
            )}

            <span aria-hidden="true">•</span>
            <span>Written by DCDartFrogs</span>
          </div>
        </div>
      </Section>

      {heroImage && (
        <Section className="guide-article-image-section">
          <div className="guide-article-hero-image">
            <img
              src={heroImage}
              alt={heroImageAlt ?? title}
              draggable="false"
            />
          </div>
        </Section>
      )}

      <Section className="guide-article-body-section">
        <div className="guide-article-layout">
          <aside className="guide-table-of-contents">
            <p>IN THIS GUIDE</p>

            <nav>
              {sections.map((section, index) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="guide-article-content">
            {sections.map((section) => (
              <section
                className="guide-content-section"
                id={section.id}
                key={section.id}
              >
                <h2>{section.title}</h2>
                {section.content}
              </section>
            ))}

            <div className="guide-article-warning">
              <strong>Observe the animals and the enclosure.</strong>

              <p>
                Every frog room and vivarium is slightly different. Use these
                guides as a strong starting point, then adjust according to the
                species, enclosure, climate, and behavior you actually observe.
              </p>
            </div>
          </article>
        </div>
      </Section>

      {relatedProduct && (
        <Section className="guide-related-product">
          <div className="guide-related-product-inner">
            <div className="guide-related-product-image">
              <img
                src={relatedProduct.image}
                alt={relatedProduct.imageAlt}
                draggable="false"
              />
            </div>

            <div className="guide-related-product-copy">
              <p className="funnel-eyebrow">{relatedProduct.eyebrow}</p>

              <h2>{relatedProduct.title}</h2>

              <p>{relatedProduct.description}</p>

              <Link to={relatedProduct.route}>
                <Button>{relatedProduct.buttonText}</Button>
              </Link>
            </div>
          </div>
        </Section>
      )}

      <Section className="guide-article-footer">
        <div className="guide-article-footer-inner">
          <div>
            <p className="funnel-eyebrow">KEEP LEARNING</p>
            <h2>Build the Whole System.</h2>
            <p>
              Browse the complete DCDartFrogs guide library for vivarium
              construction, plants, feeding, maintenance, and troubleshooting.
            </p>
          </div>

          <Link to="/guides">
            <Button>View All Guides</Button>
          </Link>
        </div>
      </Section>
    </main>
  );
};