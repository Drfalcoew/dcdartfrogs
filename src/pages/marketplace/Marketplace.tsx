import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { Pagination } from '../../components/community/Pagination';
import { listingCategories, PAGE_SIZE, usStates } from '../../data/community';
import { fetchListings } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatPrice, listingCategoryLabel } from '../../lib/community/format';
import { ListingFilters, ListingSort } from '../../lib/community/filters';
import { errorMessage } from '../../lib/community/errors';
import { Listing } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const Marketplace: React.FC = () => {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get('page') ?? '1') || 1);
  const filters: ListingFilters = {
    category: (params.get('category') as ListingFilters['category']) || '',
    species: params.get('species') ?? '',
    state: params.get('state') ?? '',
    minPrice: params.get('min') ?? '',
    maxPrice: params.get('max') ?? '',
    query: params.get('q') ?? '',
    sort: (params.get('sort') as ListingSort) || 'newest',
    status: 'active',
  };
  const [listings, setListings] = useState<Listing[]>([]);
  const [count, setCount] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    fetchListings(filters, page)
      .then((result) => {
        setListings(result.listings);
        setCount(result.count);
      })
      .catch((err) => setError(errorMessage(err)));
    // filters object is rebuilt each render; depend on params string instead
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, page]);

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    });
    next.delete('page');
    setParams(next);
  };

  return (
    <>
      <Seo
        title="Marketplace — dart frog buy and sell | DC Dart Frogs"
        description="Member listings for captive-bred dart frogs, plants, feeders, and vivarium supplies. DC Dart Frogs is not a party to member sales."
        path="/marketplace"
      />
      <Section className="page-intro">
        {!isCommunityConfigured ? (
          <OpeningSoon title="Marketplace opening soon" />
        ) : (
          <>
            <p className="kicker">Marketplace</p>
            <h1>Buy and sell with keepers.</h1>
            <p className="lede">
              Captive-bred animals only. Read the <Link to="/marketplace-rules">marketplace rules</Link>{' '}
              before you list or buy. DC Dart Frogs is not a party to member sales.
            </p>
            {user ? (
              <Link className="btn btn-primary" to="/marketplace/new">
                Post a listing
              </Link>
            ) : (
              <Link className="btn btn-primary" to="/login">
                Sign in to sell
              </Link>
            )}
          </>
        )}
      </Section>
      {isCommunityConfigured ? (
        <Section>
          <form className="filter-grid" onSubmit={(event) => event.preventDefault()}>
            <label>
              Search
              <input
                defaultValue={filters.query}
                onBlur={(event) => update({ q: event.target.value })}
              />
            </label>
            <label>
              Category
              <select value={filters.category} onChange={(event) => update({ category: event.target.value })}>
                <option value="">All</option>
                {listingCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Species
              <input defaultValue={filters.species} onBlur={(event) => update({ species: event.target.value })} />
            </label>
            <label>
              State
              <select value={filters.state} onChange={(event) => update({ state: event.target.value })}>
                <option value="">All</option>
                {usStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Min price
              <input defaultValue={filters.minPrice} onBlur={(event) => update({ min: event.target.value })} />
            </label>
            <label>
              Max price
              <input defaultValue={filters.maxPrice} onBlur={(event) => update({ max: event.target.value })} />
            </label>
            <label>
              Sort
              <select value={filters.sort} onChange={(event) => update({ sort: event.target.value })}>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </form>
          {error ? <p className="form-error">{error}</p> : null}
          {listings.length === 0 ? <p>No active listings match those filters.</p> : null}
          <div className="listing-grid">
            {listings.map((listing) => (
              <article className="listing-card" key={listing.id}>
                <Link to={`/marketplace/${listing.id}`}>
                  {listing.photo_urls[0] ? <img src={listing.photo_urls[0]} alt="" /> : <div className="listing-photo-empty">No photo</div>}
                  <h2>{listing.title}</h2>
                </Link>
                <p className="price-sm">{formatPrice(listing.price_cents)}</p>
                <p className="fine">
                  {listingCategoryLabel(listing.category)}
                  {listing.species ? ` · ${listing.species}` : ''} · {listing.state}
                </p>
              </article>
            ))}
          </div>
          <Pagination
            page={page}
            count={count}
            pageSize={PAGE_SIZE}
            onPage={(next) => {
              const nextParams = new URLSearchParams(params);
              nextParams.set('page', String(next));
              setParams(nextParams);
            }}
          />
        </Section>
      ) : null}
    </>
  );
};
