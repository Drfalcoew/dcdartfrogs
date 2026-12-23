import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice, listingCategoryLabel } from '../../lib/community/format';
import { Listing } from '../../lib/community/types';
import { StaffBadge } from './StaffBadge';

export const isJustListed = (iso: string, now = Date.now()): boolean =>
  now - new Date(iso).getTime() < 24 * 60 * 60 * 1000;

const listingPlace = (listing: Listing): string =>
  listing.city ? `${listing.city}, ${listing.state}` : listing.state;

export const MarketTile: React.FC<{ listing: Listing }> = ({ listing }) => {
  const photo = listing.photo_urls[0];
  return (
    <Link className="market-tile" to={`/marketplace/${listing.id}`}>
      <span className="market-tile-photo">
        {photo ? <img src={photo} alt="" loading="lazy" /> : <span className="market-tile-empty">No photo</span>}
        {isJustListed(listing.created_at) ? <span className="market-badge">Just listed</span> : null}
        <span className={`market-badge market-badge-category cat-${listing.category === 'plants' || listing.category === 'feeders' ? 'supplies' : listing.category}`}>
          {listingCategoryLabel(listing.category)}
        </span>
      </span>
      <span className="market-tile-price">{formatPrice(listing.price_cents)}</span>
      <span className="market-tile-title">{listing.title}</span>
      <span className="market-tile-meta">{listingPlace(listing)}</span>
      {listing.seller ? (
        <span className="market-tile-seller">
          {listing.seller.display_name}
          <StaffBadge profile={listing.seller} />
        </span>
      ) : null}
    </Link>
  );
};
