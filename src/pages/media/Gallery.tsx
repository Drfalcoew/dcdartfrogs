import React from 'react';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { roomPhotos } from '../../data/photos';

export const Gallery: React.FC = () => {
  return (
    <>
      <Seo
        title="Photos — Frog Trading Post"
        description="Frog and vivarium photos used on the Frog Trading Post site. Captions describe what is visible."
        path="/gallery"
      />
      <Section className="page-intro">
        <p className="kicker">Photos</p>
        <h1>Frogs and planted tanks.</h1>
        <p className="lede">Frogs and planted tanks from the files on this site.</p>
      </Section>
      <Section>
        <div className="photo-grid">
          {roomPhotos.map((photo) => (
            <figure key={photo.src} className="figure">
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
};
