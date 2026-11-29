// src/pages/Media/Gallery.tsx
import React from 'react';
import { Section } from '../../components/ui/Section';
import { Card } from '../../components/ui/Card';

export const Gallery: React.FC = () => {
  // Build array of image paths from /public/images/
  const images = Array.from({ length: 6 }, (_, i) => `/images/gallery_${i}.webp`);

  return (
    <Section>
      <h1>Gallery</h1>
      <p className="section-subtitle">
        A peek into some of the vivariums, frogs, and builds from the DCDartFrogs ecosystem.
      </p>

      <div className="grid-3">
        {images.map((src, idx) => (
          <Card key={idx}>
            <div className="gallery-image-wrapper">
              <img
                src={src}
                alt={`Vivarium ${idx + 1}`}
                loading="lazy"
                className="gallery-image"
              />
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};
