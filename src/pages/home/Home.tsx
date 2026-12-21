import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { JsonLd } from '../../components/seo/JsonLd';
import { Section } from '../../components/ui/Section';
import { MemberChip } from '../../components/community/MemberChip';
import { forumCategories } from '../../data/community';
import { site } from '../../data/site';
import { shopHomePath } from '../../data/paths';
import { roomPhotos } from '../../data/photos';
import { fetchListings, fetchThreads } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatPrice, formatWhen } from '../../lib/community/format';
import { Listing, Thread } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

const hero = roomPhotos[0];

export const Home: React.FC = () => {
  const { user } = useAuth();
  const [threads, setThreads] = useState<Thread[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    let active = true;
    Promise.all([fetchThreads({ page: 1 }), fetchListings({ status: 'active', sort: 'newest' }, 1)])
      .then(([threadResult, listingResult]) => {
        if (!active) {
          return;
        }
        setThreads(threadResult.threads.slice(0, 6));
        setListings(listingResult.listings.slice(0, 6));
      })
      .catch(() => {
        if (active) {
          setLoadError('Live posts could not be loaded right now. Guides and the shop still work.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Seo
        title="DC Dart Frogs — dart frog community, marketplace, and care notes"
        description="A free home for dart frog keepers: discussion, buy-and-sell listings, care guides, and conversion kits. Captive-bred animals only."
        path="/"
        image={hero.src}
      />
      <JsonLd
        id="home-org-jsonld"
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: site.name,
              url: site.url,
              founder: { '@type': 'Person', name: site.owner },
              areaServed: 'US',
            },
            {
              '@type': 'WebSite',
              name: site.name,
              url: site.url,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${site.url}/forum?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            },
          ],
        }}
      />

      <Section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">A free keeper community</p>
            <h1>Talk frogs. Trade with keepers.</h1>
            <p className="lede">
              Discussion, a buy-and-sell board, and free messages between members. The kit shop is
              still here under Shop. Captive-bred animals only, and follow your local laws.
            </p>
            <div className="hero-actions">
              {user ? (
                <Link className="btn btn-primary" to="/forum/new">
                  Start a thread
                </Link>
              ) : (
                <Link className="btn btn-primary" to="/login">
                  Join free
                </Link>
              )}
              <Link className="btn btn-secondary" to="/marketplace">
                Browse the marketplace
              </Link>
            </div>
            {!isCommunityConfigured ? (
              <p className="notice">
                Community accounts are opening soon. Guides, species notes, and the kit shop already
                work.
              </p>
            ) : null}
          </div>
          <div className="hero-media">
            <img className="hero-photo" src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="section-head">
          <p className="kicker">Forum</p>
          <h2>Latest threads</h2>
        </div>
        {loadError ? <p className="form-error">{loadError}</p> : null}
        {!isCommunityConfigured ? (
          <p>Threads will show here when the community database is connected.</p>
        ) : threads.length === 0 ? (
          <p>
            No threads yet. <Link to="/forum">Open the forum</Link> and start the first one.
          </p>
        ) : (
          <ul className="stack-list">
            {threads.map((thread) => (
              <li key={thread.id}>
                <Link to={`/forum/t/${thread.id}`}>{thread.title}</Link>
                <p className="fine">
                  {thread.category?.name ?? 'Forum'} · {thread.reply_count} replies ·{' '}
                  {formatWhen(thread.last_activity_at)}
                </p>
                <MemberChip profile={thread.author} />
              </li>
            ))}
          </ul>
        )}
        <p>
          <Link to="/forum">All forum categories</Link>
        </p>
      </Section>

      <Section className="band">
        <div className="section-head">
          <p className="kicker">Marketplace</p>
          <h2>Newest listings</h2>
        </div>
        {!isCommunityConfigured ? (
          <p>Listings will show here when the community database is connected.</p>
        ) : listings.length === 0 ? (
          <p>
            No active listings yet. <Link to="/marketplace">Open the marketplace</Link>.
          </p>
        ) : (
          <div className="listing-grid">
            {listings.map((listing) => (
              <article className="listing-card" key={listing.id}>
                <Link to={`/marketplace/${listing.id}`}>
                  {listing.photo_urls[0] ? (
                    <img src={listing.photo_urls[0]} alt="" />
                  ) : (
                    <div className="listing-photo-empty">No photo</div>
                  )}
                  <h3>{listing.title}</h3>
                </Link>
                <p className="price-sm">{formatPrice(listing.price_cents)}</p>
                <p className="fine">
                  {listing.city ? `${listing.city}, ` : ''}
                  {listing.state}
                </p>
              </article>
            ))}
          </div>
        )}
      </Section>

      <Section>
        <div className="section-head">
          <p className="kicker">Boards</p>
          <h2>Forum categories</h2>
        </div>
        <div className="category-grid">
          {forumCategories.map((category) => (
            <Link className="category-card" key={category.slug} to={`/forum/c/${category.slug}`}>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="section-head">
          <p className="kicker">Keep reading</p>
          <h2>Guides, species, and kits</h2>
        </div>
        <ul className="link-list">
          <li>
            <Link to="/guides">Care guides</Link>
          </li>
          <li>
            <Link to="/species">Species notes</Link>
          </li>
          <li>
            <Link to={shopHomePath}>Conversion kit shop</Link>
          </li>
          <li>
            <Link to="/guidelines">Community guidelines</Link>
          </li>
          <li>
            <Link to="/marketplace-rules">Marketplace rules</Link>
          </li>
        </ul>
      </Section>
    </>
  );
};
