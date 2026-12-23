import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { PhotoSlot } from '../../components/ui/PhotoSlot';

export type GuideSection = {
  id: string;
  title: string;
  content: React.ReactNode;
};

export type GuideFaq = {
  question: string;
  answer: string;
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
  faqs?: GuideFaq[];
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
  faqs,
  relatedProduct,
}) => {
  return (
    <article className="guide-article">
      <Section className="page-intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/guides">Guides</Link>
          <span aria-hidden="true">/</span>
          <span>{category}</span>
        </nav>
        <p className="kicker">{category}</p>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
        <p className="fine">
          {readingTime}
          {updated ? ` · Updated ${updated}` : ''}
          {' · Frog Trading Post'}
        </p>
      </Section>

      {heroImage ? (
        <Section>
          <figure className="figure">
            <img src={heroImage} alt={heroImageAlt ?? title} />
          </figure>
        </Section>
      ) : null}

      <Section>
        <div className="article-layout">
          <nav className="toc" aria-label="In this guide">
            <p className="footer-label">In this guide</p>
            <ol>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="prose">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="guide-block">
                <h2>{section.title}</h2>
                {section.content}
              </section>
            ))}
            <div className="guide-callout">
              <strong>Watch the frogs and the tank.</strong>
              <p>
                Rooms, species, and enclosures differ. Use this as a starting point and change
                what the animals and the plants are telling you.
              </p>
            </div>
            {faqs && faqs.length > 0 ? (
              <section className="faq" aria-labelledby="guide-faq-heading">
                <h2 id="guide-faq-heading">Questions</h2>
                {faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </section>
            ) : null}
          </div>
        </div>
      </Section>

      {relatedProduct ? (
        <Section>
          <aside className="related">
            {relatedProduct.image ? (
              <img src={relatedProduct.image} alt={relatedProduct.imageAlt} />
            ) : (
              <PhotoSlot label="No product photo" detail={relatedProduct.imageAlt} />
            )}
            <div>
              <p className="kicker">{relatedProduct.eyebrow}</p>
              <h2>{relatedProduct.title}</h2>
              <p>{relatedProduct.description}</p>
              <Button to={relatedProduct.route}>{relatedProduct.buttonText}</Button>
            </div>
          </aside>
        </Section>
      ) : null}
    </article>
  );
};
