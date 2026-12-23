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
        title="About — Frog Trading Post"
        description="Frog Trading Post is a trading community and marketplace for frog keepers, open to reptiles, amphibians, invertebrates, and supplies."
        path="/about"
      />
      <Section className="page-intro">
        <div className="split align-start">
          <div>
            <p className="kicker">{site.location}</p>
            <h1>A trading post for keepers.</h1>
            <p className="lede">
              Frog Trading Post is a free community and marketplace. The name starts with frogs, and
              the board is open to reptiles, amphibians, invertebrates, and supplies. Members list
              captive-bred animals and gear. {site.owner} also prints conversion kits for Petco
              Imagitarium aquariums: <Link to={kitPath(kits[0].slug)}>{kits[0].name}</Link> (
              {kits[0].priceLabel}) and <Link to={kitPath(kits[1].slug)}>{kits[1].name}</Link> (
              {kits[1].priceLabel}). The kit shop does not sell animals.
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
