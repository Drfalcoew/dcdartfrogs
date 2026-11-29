import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { kitPhotos } from '../../data/photos';

export const Builds: React.FC = () => {
  return (
    <>
      <Seo
        title="The 10-gallon build — DC Dart Frogs"
        description="Photos of the vertical 10-gallon conversion kit Drew prints. The tank in the pictures is a standard aquarium stood on end."
        path="/builds"
      />
      <Section className="page-intro">
        <p className="kicker">The build you can buy parts for</p>
        <h1>A 10-gallon tank, stood up, with a printed front.</h1>
        <p className="lede">
          These are the kit photos. They were taken outside on a table. They are not a finished,
          planted frog enclosure.
        </p>
      </Section>
      <Section>
        <div className="photo-grid photo-grid-2">
          {kitPhotos.map((photo) => (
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
          <Link to="/conversion-kits#order">Kit details and checkout</Link>
          {' · '}
          <Link to="/guides/10-gallon-aquarium-conversion">Installation notes</Link>
          {' · '}
          <Link to="/gallery">Frog and vivarium photos</Link>
        </p>
      </Section>
    </>
  );
};
