import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { JsonLd } from '../../components/seo/JsonLd';
import { Section } from '../../components/ui/Section';
import { getSpeciesBySlug } from '../../data/species';
import { site } from '../../data/site';

export const SpeciesPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const species = getSpeciesBySlug(slug);

  if (!species) {
    return (
      <>
        <Seo
          title="Species notes not found — Frog Trading Post"
          description="That species page is not on the Frog Trading Post site."
          path={`/species/${slug ?? ''}`}
          robots="noindex,follow"
        />
        <Section className="page-intro">
          <h1>That species page is not here.</h1>
          <p>
            <Link to="/species">Back to species notes</Link>
          </p>
        </Section>
      </>
    );
  }

  const path = `/species/${species.slug}`;

  return (
    <>
      <Seo
        title={`${species.title} — Frog Trading Post`}
        description={species.description}
        path={path}
        image={species.image}
        type="article"
      />
      <JsonLd
        id={`species-article-${species.slug}`}
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: species.title,
          description: species.description,
          image: `${site.url}${species.image}`,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name, url: site.url },
          mainEntityOfPage: `${site.url}${path}`,
        }}
      />
      <JsonLd
        id={`species-faq-${species.slug}`}
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: species.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }}
      />
      <article className="guide-article">
        <Section className="page-intro">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/species">Species</Link>
            <span aria-hidden="true">/</span>
            <span>{species.name}</span>
          </nav>
          <p className="kicker">{species.difficulty}</p>
          <h1>{species.title}</h1>
          <p className="lede">{species.summary}</p>
          <p className="fine">{species.scientificName}</p>
        </Section>
        <Section>
          <figure className="figure">
            <img src={species.image} alt={species.imageAlt} />
          </figure>
        </Section>
        <Section>
          <div className="article-layout">
            <nav className="toc" aria-label="In this page">
              <p className="footer-label">In this page</p>
              <ol>
                {species.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="prose">
              {species.sections.map((section) => (
                <section key={section.id} id={section.id} className="guide-block">
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
              <section className="faq" aria-labelledby="species-faq-heading">
                <h2 id="species-faq-heading">Questions</h2>
                {species.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </section>
              <p>
                <Link to="/guides/buying-dart-frogs">Buying notes</Link>
                {' · '}
                <Link to="/guides/dart-frog-vivarium-setup">Vivarium setup</Link>
                {' · '}
                <Link to="/species">All species notes</Link>
              </p>
            </div>
          </div>
        </Section>
      </article>
    </>
  );
};
