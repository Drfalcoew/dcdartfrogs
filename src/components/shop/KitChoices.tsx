import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { kits } from '../../data/site';
import { kitPath } from '../../data/paths';
import { kitPhotos, twentyGallonPhotos } from '../../data/photos';
import { trackSelectItem, trackViewItem } from '../../lib/analytics';

const cardPhoto = {
  '10': kitPhotos[0],
  '20': twentyGallonPhotos[0],
} as const;

export const KitChoices: React.FC = () => {
  const location = useLocation();
  const listName = location.pathname === '/' ? 'Home' : 'Shop';
  const seen = useRef<Set<string>>(new Set());

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('[data-kit-id]');
    if (cards.length === 0 || typeof IntersectionObserver === 'undefined') {
      kits.forEach((kit) => trackViewItem(kit, listName));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          const id = (entry.target as HTMLElement).dataset.kitId;
          const kit = kits.find((item) => item.id === id);
          if (!kit || seen.current.has(kit.id)) {
            return;
          }
          seen.current.add(kit.id);
          trackViewItem(kit, listName);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [listName]);

  return (
    <div className="kit-choices" id="kits">
      {kits.map((kit) => {
        const photo = cardPhoto[kit.id];
        return (
          <article className="kit-card" key={kit.id} data-kit-id={kit.id}>
            <Link to={kitPath(kit.slug)} onClick={() => trackSelectItem(kit, listName)}>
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
