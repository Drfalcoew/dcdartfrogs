import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { JsonLd } from '../../components/seo/JsonLd';
import { Section } from '../../components/ui/Section';
import { speciesArticles } from '../../data/species';
import { site } from '../../data/site';

export const SpeciesIndex: React.FC = () => {
  return (
    <>
      <Seo
        title="Dart frog species notes — Frog Trading Post"
        description="Care notes for azure, bumblebee, and mint terribilis dart frogs. The kit shop does not sell frogs."
        path="/species"
        image="/images/business_photo.jpg"
      />
      <JsonLd
        id="species-index-jsonld"
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Dart frog species notes',
          url: `${site.url}/species`,
          description:
            'Care notes for azure, bumblebee, and mint terribilis dart frogs. The kit shop does not sell frogs.',
        }}
      />
      <Section className="page-intro">
        <p className="kicker">Species</p>
        <h1>Three frogs named on this site.</h1>
        <p className="lede">
          These pages are care notes for the species already listed in the Frog Trading Post files.
          They are not a catalog. The kit shop does not sell frogs. Member listings live on the
          marketplace.
        </p>
      </Section>
      <Section>
        <div className="species-grid">
          {speciesArticles.map((species) => (
            <article className="species-card" key={species.slug}>
              <Link to={`/species/${species.slug}`}>
                <img src={species.image} alt={species.imageAlt} />
              </Link>
              <p className="kicker">{species.difficulty}</p>
              <h2>
                <Link to={`/species/${species.slug}`}>{species.name}</Link>
              </h2>
              <p className="fine">{species.scientificName}</p>
              <p>{species.summary}</p>
            </article>
          ))}
        </div>
        <p>
          New to the hobby? Start with the{' '}
          <Link to="/guides/beginner-dart-frogs">beginner path</Link> and the{' '}
          <Link to="/guides/buying-dart-frogs">buying notes</Link>.
        </p>
      </Section>
    </>
  );
};
