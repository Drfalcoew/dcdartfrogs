import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { MarketTile } from '../../components/community/MarketTile';
import { listingCategories, ListingCategory } from '../../data/community';
import { fetchListings } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { errorMessage } from '../../lib/community/errors';
import { Listing } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const Marketplace: React.FC = () => {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const category = (params.get('type') ?? '') as ListingCategory | '';
  const query = params.get('q') ?? '';
  const [search, setSearch] = useState(query);
  const [listings, setListings] = useState<Listing[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(isCommunityConfigured);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    setLoading(true);
    fetchListings({ status: 'active', sort: 'newest', category, query }, 1, 40)
      .then((result) => setListings(result.listings))
      .catch((err) => setError(errorMessage(err, 'Listings could not be loaded.')))
      .finally(() => setLoading(false));
  }, [category, query]);

  const setType = (next: string) => {
    const copy = new URLSearchParams(params);
    if (next) {
      copy.set('type', next);
    } else {
      copy.delete('type');
    }
    setParams(copy);
  };

  return (
    <>
      <Seo
        title="Marketplace — DC Dart Frogs"
        description="Dart frogs, plants, feeders, and supplies listed by keepers."
        path="/marketplace"
      />
      <Section className="market-page">
        <div className="market-head">
          <div>
            <p className="kicker">Marketplace</p>
            <h1>For sale</h1>
          </div>
          <Link className="btn btn-primary" to={user ? '/?sell=1' : '/login'}>
            Sell
          </Link>
        </div>
        <form
          className="wall-search"
          onSubmit={(event) => {
            event.preventDefault();
            const next = new URLSearchParams(params);
            if (search.trim()) {
              next.set('q', search.trim());
            } else {
              next.delete('q');
            }
            setParams(next);
          }}
        >
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Marketplace"
            aria-label="Search Marketplace"
          />
        </form>
        <div className="market-filters">
          <button type="button" className={!category ? 'chip chip-active' : 'chip'} onClick={() => setType('')}>
            All
          </button>
          {listingCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              className={category === item.id ? 'chip chip-active' : 'chip'}
              onClick={() => setType(item.id)}
            >
              {item.id === 'supplies' ? 'Supplies' : item.id === 'plants' ? 'Plants' : item.label}
            </button>
          ))}
        </div>
        {error ? <p className="form-error">{error}</p> : null}
        {loading ? <p className="fine">Loading listings…</p> : null}
        {!loading && listings.length === 0 ? <p className="empty-state">Nothing for sale right now.</p> : null}
        <div className="market-grid">
          {listings.map((listing) => (
            <MarketTile key={listing.id} listing={listing} />
          ))}
        </div>
      </Section>
    </>
  );
};
