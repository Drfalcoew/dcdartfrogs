import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { KitChoices } from '../../components/shop/KitChoices';
import { site } from '../../data/site';
import { roomPhotos } from '../../data/photos';

const homePhotos = [roomPhotos[0], roomPhotos[1], roomPhotos[3], roomPhotos[2]];

export const Home: React.FC = () => {
  return (
    <>
      <Seo
        title="DC Dart Frogs — 10-gallon and 20-gallon conversion kits"
        description={site.description}
        path="/"
      />

      <Section className="hero">
        <p className="kicker">For dart frog keepers</p>
        <h1>Prototype conversion kits. Two sizes.</h1>
        <p className="lede">
          Printed fronts so a standard aquarium can stand on end and open from the front.{' '}
          {site.owner} prints them in {site.location}. The glass tank is not included.
        </p>
      </Section>

      <Section>
        <KitChoices />
        <dl className="facts">
          <div>
            <dt>10-gallon</dt>
            <dd>$29</dd>
          </div>
          <div>
            <dt>20-gallon</dt>
            <dd>$39</dd>
          </div>
          <div>
            <dt>Tank</dt>
            <dd>Not included</dd>
          </div>
          <div>
            <dt>Made</dt>
            <dd>Printed to order in {site.location}</dd>
          </div>
        </dl>
      </Section>

      <Section className="band">
        <div className="section-head">
          <h2>Frogs and tanks</h2>
          <p>Photos already in the site files.</p>
        </div>
        <div className="photo-grid">
          {homePhotos.map((photo) => (
            <figure key={photo.src} className="figure">
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p>
          <Link to="/gallery">All photos</Link>
          {' · '}
          <Link to="/guides/10-gallon-aquarium-conversion">How a 10-gallon conversion goes together</Link>
        </p>
      </Section>
    </>
  );
};
