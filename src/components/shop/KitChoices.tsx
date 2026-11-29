import React from 'react';
import { Link } from 'react-router-dom';
import { kits } from '../../data/site';
import { kitPhotos, twentyGallonPhotos } from '../../data/photos';

const cardPhoto = {
  '10': kitPhotos[0],
  '20': twentyGallonPhotos[0],
} as const;

export const KitChoices: React.FC = () => {
  return (
    <div className="kit-choices" id="kits">
      {kits.map((kit) => {
        const photo = cardPhoto[kit.id];
        return (
          <article className="kit-card" key={kit.id}>
            <Link to={`/${kit.slug}`}>
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
            </Link>
            <p className="kicker">{kit.id}-gallon</p>
            <h2>{kit.name}</h2>
            <p className="price">{kit.priceLabel}</p>
            <p>{kit.summary}</p>
            <a className="btn btn-primary" href={kit.stripeUrl}>
              Buy — {kit.priceLabel}
            </a>
          </article>
        );
      })}
    </div>
  );
};
