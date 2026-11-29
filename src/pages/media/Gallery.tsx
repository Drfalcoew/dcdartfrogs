import React from 'react';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { roomPhotos } from '../../data/photos';

export const Gallery: React.FC = () => {
  return (
    <>
      <Seo
        title="Photos — DC Dart Frogs"
        description="Frog and vivarium photos used on the DC Dart Frogs site. Captions describe what is visible."
        path="/gallery"
      />
      <Section className="page-intro">
        <p className="kicker">Photos</p>
        <h1>Frogs and planted tanks.</h1>
        <p className="lede">
          These are the photographs in the site files. Species are named only when the animal is
          in the frame.
        </p>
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
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
};
