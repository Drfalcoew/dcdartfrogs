import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { kits, site } from '../../data/site';
import { kitPhotos, roomPhotos } from '../../data/photos';

export const About: React.FC = () => {
  const frog = roomPhotos[1];
  const kit = kitPhotos[0];

  return (
    <>
      <Seo
        title="About — DC Dart Frogs"
        description={`Drew prints 10-gallon and 20-gallon aquarium conversion kits in California. ${kits[0].priceLabel} and ${kits[1].priceLabel}. The tank is not included.`}
        path="/about"
      />
      <Section className="page-intro">
        <div className="split align-start">
          <div>
            <p className="kicker">{site.location}</p>
            <h1>Two prototype kits, printed here.</h1>
            <p className="lede">
              {site.owner} designs the fronts and prints them in {site.location}. For sale:{' '}
              <Link to="/10-gallon">{kits[0].name}</Link> ({kits[0].priceLabel}) and{' '}
              <Link to="/20-gallon">{kits[1].name}</Link> ({kits[1].priceLabel}). The glass tank
              is not included. This site does not sell frogs.
            </p>
          </div>
          <figure className="figure">
            <img src={kit.src} alt={kit.alt} width={kit.width} height={kit.height} />
            <figcaption>10-gallon kit.</figcaption>
          </figure>
        </div>
      </Section>
      <Section>
        <figure className="figure figure-narrow">
          <img src={frog.src} alt={frog.alt} width={frog.width} height={frog.height} />
          <figcaption>{frog.caption}</figcaption>
        </figure>
      </Section>
    </>
  );
};
