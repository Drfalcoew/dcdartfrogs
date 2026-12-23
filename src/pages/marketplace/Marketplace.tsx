import React, { useEffect, useRef, useState } from 'react';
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
import { useFeedPaging } from '../../context/FeedPagingContext';
import { EmptyState } from '../../components/ui/EmptyState';

const PAGE_SIZE = 20;

export const Marketplace: React.FC = () => {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const category = (params.get('type') ?? '') as ListingCategory | '';
  const query = params.get('q') ?? '';
  const [search, setSearch] = useState(query);
  const [listings, setListings] = useState<Listing[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(isCommunityConfigured);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadGen = useRef(0);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const canObserve = typeof IntersectionObserver !== 'undefined';
  const loadArmed = useRef(true);
  useFeedPaging(hasMore);

  useEffect(() => {
    setPage(1);
  }, [category, query]);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    const gen = ++loadGen.current;
    if (page === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    fetchListings({ status: 'active', sort: 'newest', category, query }, page, PAGE_SIZE)
      .then((result) => {
        if (gen !== loadGen.current) {
          return;
        }
        setListings((current) => {
          if (page === 1) {
            return result.listings;
          }
          const seen = new Set(current.map((item) => item.id));
          return [...current, ...result.listings.filter((item) => !seen.has(item.id))];
        });
        setHasMore(result.listings.length >= PAGE_SIZE);
      })
      .catch((err) => {
        if (gen === loadGen.current) {
          setError(errorMessage(err, 'Listings could not be loaded.'));
        }
      })
      .finally(() => {
        if (gen === loadGen.current) {
          setLoading(false);
          setLoadingMore(false);
        }
      });
  }, [category, query, page]);

  useEffect(() => {
    if (!hasMore || !canObserve || loading || loadingMore) {
      return;
    }
    const node = sentinelRef.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (!visible) {
          loadArmed.current = true;
          return;
        }
        if (!loadArmed.current) {
          return;
        }
        loadArmed.current = false;
        setPage((value) => value + 1);
      },
      { rootMargin: '80px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, canObserve, loading, loadingMore, listings.length]);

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
        title="Marketplace — Frog Trading Post"
        description="Frogs, reptiles, amphibians, invertebrates, and supplies listed by keepers."
        path="/marketplace"
      />
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div>
            <p className="kicker">Marketplace</p>
            <h1>Frogs, reptiles, inverts, and supplies.</h1>
            <p className="page-hero-sub">Keeper listings with price, category, and location up front.</p>
          </div>
          <Link className="btn btn-primary" to={user ? '/?sell=1' : '/login'}>
            Sell
          </Link>
        </div>
      </section>
      <Section className="market-page">
        <div className="market-head">
          <div>
            <p className="kicker">Browse</p>
            <h2>For sale</h2>
          </div>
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
              {item.label}
            </button>
          ))}
        </div>
        {error ? <p className="form-error">{error}</p> : null}
        {loading ? <p className="fine">Loading listings…</p> : null}
        {!loading && listings.length === 0 ? (
          <EmptyState
            title={category || query ? 'No listings match this filter' : 'Nothing for sale right now'}
            body={
              category || query
                ? 'Try another category or clear the search to see more of the marketplace.'
                : 'When keepers list frogs, reptiles, amphibians, inverts, or supplies, they will show up here.'
            }
          />
        ) : null}
        <div className="market-grid">
          {listings.map((listing) => (
            <MarketTile key={listing.id} listing={listing} />
          ))}
        </div>
        {loadingMore ? <p className="fine">Loading more listings…</p> : null}
        {hasMore ? <div ref={sentinelRef} className="feed-sentinel" aria-hidden="true" /> : null}
        {hasMore && !canObserve ? (
          <button type="button" className="btn btn-secondary" onClick={() => setPage((value) => value + 1)}>
            Load more
          </button>
        ) : null}
        {!loading && !hasMore && listings.length > 0 ? <p className="feed-caught-up">You’re all caught up.</p> : null}
      </Section>
    </>
  );
};
