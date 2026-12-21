import React from 'react';
import { Link } from 'react-router-dom';
import { Listing } from '../../lib/community/types';
import { MarketTile } from './MarketTile';

export const MarketCarousel: React.FC<{ listings: Listing[] }> = ({ listings }) => {
  if (listings.length < 2) {
    return null;
  }
  return (
    <section className="market-carousel" aria-label="Marketplace">
      <div className="market-carousel-head">
        <h2>Marketplace · For sale</h2>
        <Link to="/marketplace">See all</Link>
      </div>
      <div className="market-carousel-row">
        {listings.map((listing) => (
          <MarketTile key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
};
