import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { kits, site } from '../../data/site';
import { kitPath } from '../../data/paths';
import { kitPhotos, roomPhotos } from '../../data/photos';

export const About: React.FC = () => {
  const frog = roomPhotos[1];
  const kit = kitPhotos[0];

  return (
    <>
      <Seo
        title="About — DC Dart Frogs"
        description={`Drew prints conversion kits for Petco Imagitarium aquariums only. 10-gallon ${kits[0].priceLabel}, 20-gallon ${kits[1].priceLabel}. Other brands will not fit.`}
        path="/about"
      />
      <Section className="page-intro">
        <div className="split align-start">
          <div>
            <p className="kicker">{site.location}</p>
            <h1>Two prototype kits, printed here.</h1>
            <p className="lede">
              {site.owner} designs the fronts and prints them in {site.location}. They fit Petco
              Imagitarium aquariums only. For sale: <Link to={kitPath(kits[0].slug)}>{kits[0].name}</Link> (
              {kits[0].priceLabel}) and <Link to={kitPath(kits[1].slug)}>{kits[1].name}</Link> (
              {kits[1].priceLabel}). The glass tank is not included. The kit shop does not sell
              frogs. Members can list captive-bred animals on the marketplace.
            </p>
          </div>
          <figure className="figure">
            <img src={kit.src} alt={kit.alt} width={kit.width} height={kit.height} />
          </figure>
        </div>
      </Section>
      <Section>
        <figure className="figure figure-narrow">
          <img src={frog.src} alt={frog.alt} width={frog.width} height={frog.height} />
        </figure>
      </Section>
    </>
  );
};
