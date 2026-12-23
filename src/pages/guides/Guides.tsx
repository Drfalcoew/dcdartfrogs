import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { guideArticles } from '../../data/guides';

export const Guides: React.FC = () => {
  const groups = guideArticles.reduce<Record<string, typeof guideArticles>>((acc, guide) => {
    const key = guide.category;
    acc[key] = acc[key] ? [...acc[key], guide] : [guide];
    return acc;
  }, {});

  return (
    <>
      <Seo
        title="Dart frog care guides — Frog Trading Post"
        description="Notes on converting a 10-gallon aquarium, plants, humidity, lighting, and vivarium maintenance."
        path="/guides"
      />
      <Section className="page-intro">
        <p className="kicker">Guides</p>
        <h1>Care notes from the frog room.</h1>
        <p className="lede">
          How a tank goes together. These are notes, not a promise that every room will behave
          the same way.
        </p>
        <p>
          Start with{' '}
          <Link to="/guides/beginner-dart-frogs">the beginner path</Link>
          {', '}
          <Link to="/guides/dart-frog-vivarium-setup">vivarium setup</Link>
          {', or the '}
          <Link to="/guides/10-gallon-aquarium-conversion">10-gallon conversion</Link>. Species
          notes live on the <Link to="/species">species pages</Link>.
        </p>
      </Section>
      <Section>
        {Object.entries(groups).map(([category, guides]) => (
          <div key={category} className="guide-group">
            <h2>{category}</h2>
            <ul className="guide-index">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
                  <p>{guide.description}</p>
                  <p className="fine">
                    {guide.readingTime}
                    {guide.updated ? ` · Updated ${guide.updated}` : ''}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>
    </>
  );
};
