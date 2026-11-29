import React from 'react';
import { Link } from 'react-router-dom';
import { kits } from '../../data/site';
import { kitPhotos } from '../../data/photos';
import { PhotoSlot } from '../ui/PhotoSlot';

export const KitChoices: React.FC = () => {
  const photo = kitPhotos[0];

  return (
    <div className="kit-choices" id="kits">
      {kits.map((kit) => (
        <article className="kit-card" key={kit.id}>
          {kit.id === '10' ? (
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
          ) : (
            <PhotoSlot
              label="20-gallon photo"
              detail="A photo of the 20-gallon kit is not in the site files yet."
            />
          )}
          <h2>{kit.name}</h2>
          <p className="price">{kit.priceLabel}</p>
          <p>{kit.summary}</p>
          <Link className="btn btn-primary" to={`/${kit.slug}#order`}>
            Order — {kit.priceLabel}
          </Link>
        </article>
      ))}
    </div>
  );
};
