import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { JsonLd } from '../../components/seo/JsonLd';
import { Section } from '../../components/ui/Section';
import { MemberChip } from '../../components/community/MemberChip';
import { ImagePicker } from '../../components/community/ImagePicker';
import { ReportForm } from '../../components/community/ReportForm';
import { CardMenu } from '../../components/community/CardMenu';
import { FeedSkeleton } from '../../components/community/Skeleton';
import { FotwBanner } from '../../components/community/FotwBanner';
import { Lightbox } from '../../components/community/Lightbox';
import { PhotoGrid } from '../../components/community/PhotoGrid';
import { IMAGE_LIMITS } from '../../data/community';
import { FeedActions } from '../../components/community/FeedActions';
import { MarketCarousel } from '../../components/community/MarketCarousel';
import { ChipBar } from '../../components/community/ChipBar';
import { CommentBubble, CommentComposer } from '../../components/community/CommentBubble';
import { MentionField } from '../../components/community/MentionField';
import { MentionText } from '../../components/community/MentionText';
import { forumCategories, listingCategories, usStates } from '../../data/community';
import { site } from '../../data/site';
import { shopHomePath } from '../../data/paths';
import {
  createListing,
  createWallComment,
  createWallPost,
  fetchCategories,
  deleteWallComment,
  deleteWallPost,
  fetchLikedWallPostIds,
  fetchListings,
  fetchThreads,
  fetchWallComments,
  fetchWallPosts,
  fetchFotwEntries,
  fetchFotwWinner,
  fetchMyFotwVote,
  toggleWallLike,
  voteFotw,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { mergeFeed } from '../../lib/community/feed';
import { formatPrice, formatRelative, fotwWeekStart, parsePriceToCents } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { isModeratorRole } from '../../lib/community/username';
import {
  FeedItem,
  ForumCategory,
  FotwEntry,
  FotwWinner,
  Listing,
  Thread,
  WallComment,
  WallPost,
} from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';
import { loginHref } from '../../lib/community/returnTo';
import { showToast } from '../../components/community/Toast';
import { useFeedPaging } from '../../context/FeedPagingContext';

const FEED_STEP = 20;

export const Home: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const category = params.get('c') ?? '';
  const sellIntent = params.get('sell') === '1';
  const query = params.get('q') ?? '';
  const [search, setSearch] = useState(query);
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [postCategory, setPostCategory] = useState('');
  const [forSale, setForSale] = useState(false);
  const [salePrice, setSalePrice] = useState('');
  const [saleCity, setSaleCity] = useState('');
  const [saleState, setSaleState] = useState('CA');
  const [saleKind, setSaleKind] = useState<Listing['category']>('frogs');
  const [posts, setPosts] = useState<WallPost[]>([]);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [marketListings, setMarketListings] = useState<Listing[]>([]);
  const [limit, setLimit] = useState(FEED_STEP);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [openComments, setOpenComments] = useState<Record<string, WallComment[]>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [composer, setComposer] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [loadError, setLoadError] = useState('');
  const [postError, setPostError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(isCommunityConfigured);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadGen = useRef(0);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const canObserve = typeof IntersectionObserver !== 'undefined';
  const loadArmed = useRef(true);
  const [fotw, setFotw] = useState<FotwEntry[]>([]);
  const [winner, setWinner] = useState<FotwWinner | null>(null);
  const [myVote, setMyVote] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ photos: string[]; index: number } | null>(null);
  const mod = isModeratorRole(profile?.role);

  useEffect(() => {
    if (profile?.region && profile.region.length === 2) {
      setSaleState(profile.region);
    }
  }, [profile?.region]);

  useEffect(() => {
    if (sellIntent) {
      setForSale(true);
    }
  }, [sellIntent]);

  useEffect(() => {
    if (category === 'for-sale') {
      navigate('/marketplace', { replace: true });
    }
  }, [category, navigate]);

  const loadFeed = async (nextLimit: number) => {
    if (category && category !== 'for-sale' && categories.length === 0) {
      return;
    }
    const gen = ++loadGen.current;
    if (nextLimit > FEED_STEP) {
      setLoadingMore(true);
    }
    const categoryId = categories.find((item) => item.slug === category)?.id;
    const listingsOnly = category === 'for-sale';
    const general = category === 'general-discussion';
    const [wallResult, threadResult, listingResult] = await Promise.all([
      listingsOnly
        ? Promise.resolve([] as WallPost[])
        : fetchWallPosts(nextLimit, categoryId ? { categoryId, includeUncategorized: general } : undefined).catch(
            () => [] as WallPost[],
          ),
      listingsOnly
        ? Promise.resolve({ threads: [] as Thread[], count: 0 })
        : fetchThreads({ page: 1, limit: nextLimit, categoryId, query }),
      category && category !== 'for-sale'
        ? Promise.resolve({ listings: [] as Listing[], count: 0 })
        : fetchListings({ status: 'active', sort: 'newest', query }, 1, nextLimit),
    ]);
    if (gen !== loadGen.current) {
      return;
    }
    setPosts(wallResult);
    setThreads(threadResult.threads);
    setListings(listingResult.listings);
    if (!category) {
      const market = await fetchListings({ status: 'active', sort: 'newest' }, 1, 12).catch(() => ({
        listings: [] as Listing[],
        count: 0,
      }));
      setMarketListings(market.listings);
    } else {
      setMarketListings([]);
    }
    if (user) {
      setLiked(
        await fetchLikedWallPostIds(
          user.id,
          wallResult.map((post) => post.id),
        ).catch(() => new Set<string>()),
      );
    }
    const [entries, lastWinner] = await Promise.all([
      fetchFotwEntries().catch(() => [] as FotwEntry[]),
      fetchFotwWinner().catch(() => null),
    ]);
    setFotw(entries);
    setWinner(lastWinner);
    if (user) {
      setMyVote(await fetchMyFotwVote(user.id, fotwWeekStart()).catch(() => null));
    }
    if (gen !== loadGen.current) {
      return;
    }
    setLoading(false);
    setLoadingMore(false);
  };

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    loadFeed(limit).catch(() => {
      setLoadError('The wall could not be loaded right now. Guides and the shop still work.');
      setLoading(false);
      setLoadingMore(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit, user?.id, category, query, categories]);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    fetchCategories()
      .then((rows) => {
        setCategories(rows);
        const general = rows.find((item) => item.slug === 'general-discussion') ?? rows[0];
        if (!postCategory && general) {
          setPostCategory(general.id);
        }
      })
      .catch(() => undefined);
  }, [postCategory]);

  const feed = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const visiblePosts = needle
      ? posts.filter((post) => post.body.toLowerCase().includes(needle))
      : posts;
    return mergeFeed(visiblePosts, threads, listings);
  }, [posts, threads, listings, query]);
  const canLoadMore = posts.length >= limit || threads.length >= limit || listings.length >= limit;
  useFeedPaging(canLoadMore);

  useEffect(() => {
    setLimit(FEED_STEP);
  }, [category, query]);

  useEffect(() => {
    if (!canLoadMore || !canObserve || loading || loadingMore) {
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
        setLimit((value) => value + FEED_STEP);
      },
      { rootMargin: '80px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [canLoadMore, canObserve, loading, loadingMore, feed.length]);

  const submitPost = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) {
      return;
    }
    setBusy(true);
    setPostError('');
    try {
      if (forSale) {
        const price = parsePriceToCents(salePrice);
        if (price === null) {
          throw new Error('Add a price for this listing.');
        }
        const body = composer.trim();
        const title = body.split('\n')[0].slice(0, 80);
        await createListing({
          seller_id: user.id,
          title: title.length >= 4 ? title : 'For sale',
          description: body,
          category: saleKind,
          species: null,
          morph: null,
          sex: 'unknown',
          age: null,
          quantity: 1,
          price_cents: price,
          photo_urls: photos,
          state: saleState,
          city: saleCity.trim() || null,
          shipping: false,
          local_pickup: true,
        });
      } else {
        await createWallPost({
          authorId: user.id,
          body: composer.trim(),
          imageUrls: photos,
          categoryId: postCategory || null,
        });
      }
      setComposer('');
      setPhotos([]);
      setSalePrice('');
      setForSale(false);
      await loadFeed(limit);
    } catch (err) {
      setPostError(errorMessage(err, 'Could not post that to the wall.'));
    } finally {
      setBusy(false);
    }
  };

  const loadComments = async (postId: string) => {
    try {
      const comments = await fetchWallComments(postId);
      setOpenComments((current) => ({ ...current, [postId]: comments }));
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  };

  const openThread = async (postId: string) => {
    if (openComments[postId]) {
      setOpenComments((current) => {
        const next = { ...current };
        delete next[postId];
        return next;
      });
      return;
    }
    await loadComments(postId);
  };

  return (
    <>
      <Seo
        title="DC Dart Frogs — dart frog community wall, marketplace, and care notes"
        description="A free home for dart frog keepers: a community wall, discussion, buy-and-sell listings, care guides, and conversion kits."
        path="/"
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
            },
          ],
        }}
      />

      <Section className="wall-page">
        <div className="wall-layout">
          <div className="wall-main">
            <p className="kicker">Home</p>
            <h1>What’s happening with the frogs.</h1>
            <ChipBar
              label="Wall filters"
              items={[
                { key: 'all', label: 'All', to: query ? `/?q=${encodeURIComponent(query)}` : '/', active: !category },
                {
                  key: 'for-sale',
                  label: 'For sale',
                  to: '/marketplace',
                  active: category === 'for-sale',
                },
                ...(categories.length
                  ? categories
                  : forumCategories.map((item, index) => ({ ...item, id: item.slug, sort_order: index }))
                ).map((item) => ({
                  key: item.slug,
                  label: item.name,
                  to: query ? `/?c=${item.slug}&q=${encodeURIComponent(query)}` : `/?c=${item.slug}`,
                  active: category === item.slug,
                })),
              ]}
            />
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
              <span className="wall-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path
                    fill="currentColor"
                    d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.2 4.2-1.4 1.4-4.2-4.2A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"
                  />
                </svg>
              </span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search the wall"
                aria-label="Search the wall"
              />
              {search ? (
                <button
                  type="button"
                  className="wall-search-clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearch('');
                    const next = new URLSearchParams(params);
                    next.delete('q');
                    setParams(next);
                  }}
                >
                  ×
                </button>
              ) : null}
            </form>
            {!isCommunityConfigured ? (
              <p className="notice">
                Community accounts are opening soon. Guides, species notes, and the kit shop already work.
              </p>
            ) : null}

            {isCommunityConfigured ? (
              <FotwBanner
                entries={fotw}
                winner={winner}
                myVote={myVote}
                canVote={Boolean(user)}
                onVote={(entryId) => {
                  if (!user) {
                    return;
                  }
                  setMyVote(entryId);
                  void voteFotw(entryId, user.id, fotwWeekStart())
                    .then(() => loadFeed(limit))
                    .catch((err) => setLoadError(errorMessage(err)));
                }}
              />
            ) : null}

            <div className="wall-composer">
              {user ? (
                <form onSubmit={(event) => void submitPost(event)}>
                  <label>
                    <span className="sr-only">Wall post</span>
                    <MentionField
                      multiline
                      value={composer}
                      onChange={setComposer}
                      placeholder="What's happening in your vivarium?"
                      rows={3}
                      maxLength={4000}
                      required
                    />
                  </label>
                  <div className="composer-options">
                    <label>
                      <span className="sr-only">Category</span>
                      <select value={postCategory} onChange={(event) => setPostCategory(event.target.value)}>
                        {(categories.length ? categories : []).map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      className={forSale ? 'sale-toggle sale-toggle-on' : 'sale-toggle'}
                      aria-pressed={forSale}
                      onClick={() => setForSale((value) => !value)}
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M3 5h8.2L21 14.8 14.8 21 5 11.2V5zm4.2 2.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"
                        />
                      </svg>
                      For sale
                    </button>
                  </div>
                  {forSale ? (
                    <div className="composer-sale">
                      <input
                        value={salePrice}
                        onChange={(event) => setSalePrice(event.target.value)}
                        placeholder="Price"
                        inputMode="decimal"
                        required
                      />
                      <select value={saleKind} onChange={(event) => setSaleKind(event.target.value as Listing['category'])}>
                        {listingCategories.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                      <input value={saleCity} onChange={(event) => setSaleCity(event.target.value)} placeholder="City" />
                      <select value={saleState} onChange={(event) => setSaleState(event.target.value)}>
                        {usStates.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : null}
                  {postError ? <p className="form-error">{postError}</p> : null}
                  <div className="composer-bar">
                    <ImagePicker
                      userId={user.id}
                      bucket="forum"
                      maxFiles={forSale ? IMAGE_LIMITS.maxListingPhotos : IMAGE_LIMITS.maxForumImages}
                      urls={photos}
                      onChange={setPhotos}
                      variant="composer"
                    />
                    <button
                      className="btn btn-primary"
                      type="submit"
                      disabled={busy || !composer.trim() || (forSale && !salePrice.trim())}
                    >
                      Post
                    </button>
                  </div>
                </form>
              ) : (
                <p>
                  <Link to="/login">Sign in</Link> to post on the wall. You can still read along.
                </p>
              )}
            </div>

            {loadError ? <p className="form-error">{loadError}</p> : null}
            {loading ? <FeedSkeleton /> : null}
            {isCommunityConfigured && !loading && feed.length === 0 && !loadError ? (
              <p className="empty-state">The wall is quiet. Post a photo, start a thread, or list something for sale.</p>
            ) : null}

            <div className="wall-feed" hidden={loading}>
              {feed.map((item, index) => (
                <React.Fragment key={item.id}>
                <FeedCard
                  key={item.id}
                  item={item}
                  userId={user?.id}
                  liked={item.kind === 'wall' ? liked.has(item.post.id) : false}
                  comments={item.kind === 'wall' ? openComments[item.post.id] : undefined}
                  draft={item.kind === 'wall' ? commentDrafts[item.post.id] ?? '' : ''}
                  canModerate={mod}
                  onLike={
                    item.kind === 'wall'
                      ? () => {
                          if (!user) {
                            navigate(loginHref());
                            return;
                          }
                          const already = liked.has(item.post.id);
                          setLiked((current) => {
                            const next = new Set(current);
                            if (already) {
                              next.delete(item.post.id);
                            } else {
                              next.add(item.post.id);
                            }
                            return next;
                          });
                          setPosts((current) =>
                            current.map((post) =>
                              post.id === item.post.id
                                ? { ...post, like_count: Math.max(0, post.like_count + (already ? -1 : 1)) }
                                : post,
                            ),
                          );
                          void toggleWallLike(item.post.id, user.id, already).catch((err) => {
                            showToast(errorMessage(err, 'Could not update that like.'));
                            void loadFeed(limit);
                          });
                        }
                      : undefined
                  }
                  crowned={item.kind === 'wall' && winner?.owner_id === item.post.author_id}
                  onOpenPhoto={(photos, index) => setLightbox({ photos, index })}
                  viewerName={profile?.display_name}
                  viewerAvatar={profile?.avatar_url}
                  onOpenComments={
                    item.kind === 'wall'
                      ? () => {
                          if (!user) {
                            navigate(loginHref());
                            return;
                          }
                          void openThread(item.post.id);
                        }
                      : undefined
                  }
                  onDraft={
                    item.kind === 'wall'
                      ? (value) => setCommentDrafts((current) => ({ ...current, [item.post.id]: value }))
                      : undefined
                  }
                  onComment={
                    item.kind === 'wall' && user
                      ? () =>
                          void createWallComment({
                            postId: item.post.id,
                            authorId: user.id,
                            body: (commentDrafts[item.post.id] ?? '').trim(),
                          }).then(async (comment) => {
                            setCommentDrafts((current) => ({ ...current, [item.post.id]: '' }));
                            setOpenComments((current) => ({
                              ...current,
                              [item.post.id]: [...(current[item.post.id] ?? []), comment],
                            }));
                            await loadComments(item.post.id);
                            await loadFeed(limit);
                          }).catch((err) => {
                            showToast(errorMessage(err, 'Could not post that comment.'));
                          })
                      : undefined
                  }
                  onDeletePost={
                    item.kind === 'wall' && user && (user.id === item.post.author_id || mod)
                      ? () => void deleteWallPost(item.post.id).then(() => loadFeed(limit))
                      : undefined
                  }
                  onDeleteComment={
                    item.kind === 'wall'
                      ? (comment) =>
                          user && (user.id === comment.author_id || mod)
                            ? void deleteWallComment(comment.id).then(() => loadComments(item.post.id))
                            : undefined
                      : undefined
                  }
                />
                {(index + 1) % 5 === 0 && marketListings.length >= 2 ? (
                  <MarketCarousel
                    listings={
                      item.kind === 'listing'
                        ? marketListings.filter((listing) => listing.id !== item.listing.id)
                        : marketListings
                    }
                  />
                ) : null}
                </React.Fragment>
              ))}
            </div>

            {loadingMore ? (
              <div className="feed-more" aria-busy="true" aria-label="Loading more posts">
                <FeedSkeleton />
              </div>
            ) : null}
            {canLoadMore ? <div ref={sentinelRef} className="feed-sentinel" aria-hidden="true" /> : null}
            {canLoadMore && !canObserve ? (
              <button type="button" className="btn btn-secondary" onClick={() => setLimit((value) => value + FEED_STEP)}>
                Load more
              </button>
            ) : null}
            {!loading && !canLoadMore && feed.length > 0 ? <p className="feed-caught-up">You’re all caught up.</p> : null}
            <Lightbox
              photos={lightbox?.photos}
              index={lightbox?.index ?? 0}
              onIndex={(index) => setLightbox((current) => (current ? { ...current, index } : current))}
              onClose={() => setLightbox(null)}
            />
          </div>

          <aside className="wall-sidebar">
            <div className="wall-side-card">
              <h2>Filter the wall</h2>
              <nav className="side-nav">
                <Link className={!category ? 'side-nav-link side-nav-active' : 'side-nav-link'} to="/">
                  All
                </Link>
                <Link className="side-nav-link" to="/marketplace">
                  Marketplace
                </Link>
                {forumCategories.map((item) => (
                  <Link
                    key={item.slug}
                    className={category === item.slug ? 'side-nav-link side-nav-active' : 'side-nav-link'}
                    to={`/?c=${item.slug}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="wall-side-card">
              <h2>Keep reading</h2>
              <nav className="side-nav">
                <Link className="side-nav-link" to="/marketplace">Marketplace</Link>
                <Link className="side-nav-link" to="/guides">Care guides</Link>
                <Link className="side-nav-link" to="/species">Species notes</Link>
                <Link className="side-nav-link" to={shopHomePath}>Conversion kit shop</Link>
                <Link className="side-nav-link" to="/guidelines">Community guidelines</Link>
                <Link className="side-nav-link" to="/marketplace-rules">Marketplace rules</Link>
              </nav>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
};

type FeedCardProps = {
  item: FeedItem;
  userId?: string;
  liked: boolean;
  comments?: WallComment[];
  draft: string;
  canModerate: boolean;
  onLike?: () => void;
  onOpenComments?: () => void;
  onDraft?: (value: string) => void;
  onComment?: () => void;
  onDeletePost?: () => void;
  onDeleteComment?: (comment: WallComment) => void;
  crowned?: boolean;
  onOpenPhoto?: (photos: string[], index: number) => void;
  viewerName?: string;
  viewerAvatar?: string | null;
};

const FeedCard: React.FC<FeedCardProps> = ({
  item,
  userId,
  liked,
  comments,
  draft,
  canModerate,
  onLike,
  onOpenComments,
  onDraft,
  onComment,
  onDeletePost,
  onDeleteComment,
  crowned,
  onOpenPhoto,
  viewerName,
  viewerAvatar,
}) => {
  if (item.kind === 'thread') {
    const thread = item.thread;
    return (
      <article className="wall-card">
        <div className="wall-card-head">
          <MemberChip
            profile={thread.author}
            meta={[formatRelative(thread.created_at), thread.category?.name].filter(Boolean).join(' · ')}
          />
        </div>
        <h2>
          <Link to={`/forum/t/${thread.id}`}>{thread.title}</Link>
        </h2>
        <p className="wall-body">
          <MentionText text={thread.body} />
        </p>
        <PhotoGrid photos={thread.image_urls} onOpen={(index) => onOpenPhoto?.(thread.image_urls, index)} />
        <FeedActions
          kind="thread"
          targetId={thread.id}
          userId={userId}
          likeCount={thread.like_count}
          commentCount={thread.reply_count}
          liked={false}
          viewAllHref={`/forum/t/${thread.id}`}
          locked={thread.locked}
          onChanged={() => undefined}
        />
      </article>
    );
  }

  if (item.kind === 'listing') {
    const listing = item.listing;
    return (
      <article className="wall-card">
        <div className="wall-card-head">
          <MemberChip
            profile={listing.seller}
            meta={[
              formatRelative(listing.created_at),
              'For sale',
              [listing.city, listing.state].filter(Boolean).join(', '),
            ]
              .filter(Boolean)
              .join(' · ')}
          />
        </div>
        <h2>
          <Link to={`/marketplace/${listing.id}`}>{listing.title}</Link>
        </h2>
        <PhotoGrid photos={listing.photo_urls} onOpen={(index) => onOpenPhoto?.(listing.photo_urls, index)} />
        <div className="listing-meta">
          <p className="price-sm">{formatPrice(listing.price_cents)}</p>
          <p className="fine">
            {listing.city ? `${listing.city}, ` : ''}
            {listing.state}
          </p>
        </div>
        <p className="wall-body">
          <MentionText text={listing.description} />
        </p>
        <FeedActions
          kind="listing"
          targetId={listing.id}
          userId={userId}
          likeCount={listing.like_count ?? 0}
          commentCount={listing.comment_count ?? 0}
          liked={false}
          viewAllHref={`/marketplace/${listing.id}`}
          onChanged={() => undefined}
        />
      </article>
    );
  }

  const post = item.post;
  const showSummary = post.like_count > 0 || post.comment_count > 0;
  const canManagePost = Boolean(onDeletePost || userId);

  return (
    <article className="wall-card">
      <div className="wall-card-head">
        <div>
          <MemberChip
            profile={post.author}
            meta={[formatRelative(post.created_at), post.category?.name].filter(Boolean).join(' · ')}
            badge={crowned ? <span className="crown-badge">Frog of the Week</span> : null}
          />
        </div>
        {canManagePost ? (
          <CardMenu>
            {onDeletePost ? (
              <button type="button" className="card-menu-item" onClick={onDeletePost}>
                Delete
              </button>
            ) : null}
            <ReportForm targetType="wall_post" targetId={post.id} trigger="menu" />
          </CardMenu>
        ) : null}
      </div>
      <p className="wall-body">
        <MentionText text={post.body} />
      </p>
      <PhotoGrid photos={post.image_urls} onOpen={(index) => onOpenPhoto?.(post.image_urls, index)} />
      {showSummary ? (
        <p className="wall-summary">
          {post.like_count > 0 ? <span>{post.like_count} {post.like_count === 1 ? 'like' : 'likes'}</span> : null}
          {post.comment_count > 0 ? (
            <span>
              {post.comment_count} {post.comment_count === 1 ? 'comment' : 'comments'}
            </span>
          ) : null}
        </p>
      ) : null}
      <div className="wall-actions">
        {onLike ? (
          <button type="button" className={liked ? 'wall-action wall-action-liked' : 'wall-action'} onClick={onLike}>
            <ThumbIcon />
            <span className="wall-action-word">Like</span>
            {post.like_count ? <span className="wall-action-count">{post.like_count}</span> : null}
          </button>
        ) : (
          <span className="wall-action wall-action-static">
            <ThumbIcon />
            <span className="wall-action-word">Like</span>
            {post.like_count ? <span className="wall-action-count">{post.like_count}</span> : null}
          </span>
        )}
        <button type="button" className="wall-action" onClick={onOpenComments}>
          <CommentIcon />
          <span className="wall-action-word">Comment</span>
          {post.comment_count ? <span className="wall-action-count">{post.comment_count}</span> : null}
        </button>
      </div>
      {comments ? (
        <WallCommentList
          comments={comments}
          userId={userId}
          canModerate={canModerate}
          draft={draft}
          viewerName={viewerName}
          viewerAvatar={viewerAvatar}
          onDeleteComment={onDeleteComment}
          onDraft={onDraft}
          onComment={onComment}
          onHide={onOpenComments}
        />
      ) : null}
    </article>
  );
};

const WallCommentList: React.FC<{
  comments: WallComment[];
  userId?: string;
  canModerate: boolean;
  draft: string;
  viewerName?: string;
  viewerAvatar?: string | null;
  onDeleteComment?: (comment: WallComment) => void;
  onDraft?: (value: string) => void;
  onComment?: () => void;
  onHide?: () => void;
}> = ({ comments, userId, canModerate, draft, viewerName, viewerAvatar, onDeleteComment, onDraft, onComment, onHide }) => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? comments : comments.slice(-2);
  const hidden = Math.max(0, comments.length - 2);

  return (
    <div className="wall-comments">
      {!showAll && hidden > 0 ? (
        <button type="button" className="comment-more" onClick={() => setShowAll(true)}>
          View {hidden} more comments
        </button>
      ) : null}
      {visible.map((comment) => (
        <CommentBubble
          key={comment.id}
          author={comment.author}
          body={comment.body}
          createdAt={comment.created_at}
          reportType={userId ? 'wall_comment' : undefined}
          reportId={comment.id}
          canManage={Boolean(userId && (userId === comment.author_id || canModerate))}
          onDelete={onDeleteComment ? () => onDeleteComment(comment) : undefined}
          onReply={() => onDraft?.(comment.author ? `@${comment.author.display_name} ` : '')}
        />
      ))}
      <button type="button" className="comment-more" onClick={onHide}>
        Hide comments
      </button>
      {userId ? (
        <CommentComposer
          avatarUrl={viewerAvatar}
          name={viewerName}
          value={draft}
          placeholder="Write a comment"
          onChange={(value) => onDraft?.(value)}
          onSubmit={() => onComment?.()}
        />
      ) : (
        <p className="fine">
          <Link to="/login">Sign in</Link> to comment.
        </p>
      )}
    </div>
  );
};

const ThumbIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      fill="currentColor"
      d="M2 21h4V9H2v12zm20-11.2c0-1-.8-1.8-1.8-1.8h-5.3l.8-3.8.1-.6c0-.4-.2-.8-.4-1.1L14.2 2 8.6 7.6C8.2 8 8 8.5 8 9v10c0 1.1.9 2 2 2h7.5c.8 0 1.5-.5 1.8-1.2l2.5-5.9c.1-.2.2-.5.2-.7v-1.4z"
    />
  </svg>
);

const CommentIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      fill="currentColor"
      d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z"
    />
  </svg>
);
