import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { JsonLd } from '../../components/seo/JsonLd';
import { Section } from '../../components/ui/Section';
import { MemberChip } from '../../components/community/MemberChip';
import { ImagePicker } from '../../components/community/ImagePicker';
import { ReportForm } from '../../components/community/ReportForm';
import { CardMenu } from '../../components/community/CardMenu';
import { forumCategories } from '../../data/community';
import { site } from '../../data/site';
import { shopHomePath } from '../../data/paths';
import {
  createWallComment,
  createWallPost,
  deleteWallComment,
  deleteWallPost,
  fetchLikedWallPostIds,
  fetchListings,
  fetchThreads,
  fetchWallComments,
  fetchWallPosts,
  toggleWallLike,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { mergeFeed } from '../../lib/community/feed';
import { formatPrice, formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { isModeratorRole } from '../../lib/community/username';
import { FeedItem, Listing, Thread, WallComment, WallPost } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

const FEED_STEP = 8;

export const Home: React.FC = () => {
  const { user, profile } = useAuth();
  const [posts, setPosts] = useState<WallPost[]>([]);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [limit, setLimit] = useState(FEED_STEP);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [openComments, setOpenComments] = useState<Record<string, WallComment[]>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [composer, setComposer] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [loadError, setLoadError] = useState('');
  const [postError, setPostError] = useState('');
  const [busy, setBusy] = useState(false);
  const mod = isModeratorRole(profile?.role);

  const loadFeed = async (nextLimit: number) => {
    const [wallResult, threadResult, listingResult] = await Promise.all([
      fetchWallPosts(nextLimit).catch(() => [] as WallPost[]),
      fetchThreads({ page: 1, limit: nextLimit }),
      fetchListings({ status: 'active', sort: 'newest' }, 1, nextLimit),
    ]);
    setPosts(wallResult);
    setThreads(threadResult.threads);
    setListings(listingResult.listings);
    if (user) {
      setLiked(
        await fetchLikedWallPostIds(
          user.id,
          wallResult.map((post) => post.id),
        ).catch(() => new Set<string>()),
      );
    }
  };

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    loadFeed(limit).catch(() => {
      setLoadError('The wall could not be loaded right now. Guides and the shop still work.');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit, user?.id]);

  const feed = useMemo(() => mergeFeed(posts, threads, listings).slice(0, limit * 2), [posts, threads, listings, limit]);
  const canLoadMore = posts.length >= limit || threads.length >= limit || listings.length >= limit;

  const submitPost = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) {
      return;
    }
    setBusy(true);
    setPostError('');
    try {
      await createWallPost({ authorId: user.id, body: composer.trim(), imageUrls: photos });
      setComposer('');
      setPhotos([]);
      await loadFeed(limit);
    } catch (err) {
      setPostError(errorMessage(err, 'Could not post that to the wall.'));
    } finally {
      setBusy(false);
    }
  };

  const openThread = async (postId: string) => {
    try {
      const comments = await fetchWallComments(postId);
      setOpenComments((current) => ({ ...current, [postId]: comments }));
    } catch (err) {
      setLoadError(errorMessage(err));
    }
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
            <p className="kicker">Community wall</p>
            <h1>What’s happening with the frogs.</h1>
            {!isCommunityConfigured ? (
              <p className="notice">
                Community accounts are opening soon. Guides, species notes, and the kit shop already work.
              </p>
            ) : null}

            <div className="wall-composer">
              {user ? (
                <form onSubmit={(event) => void submitPost(event)}>
                  <label>
                    <span className="sr-only">Wall post</span>
                    <textarea
                      value={composer}
                      onChange={(event) => setComposer(event.target.value)}
                      placeholder="What's happening in your vivarium?"
                      rows={3}
                      maxLength={4000}
                      required
                    />
                  </label>
                  {postError ? <p className="form-error">{postError}</p> : null}
                  <div className="composer-bar">
                    <ImagePicker
                      userId={user.id}
                      bucket="forum"
                      maxFiles={4}
                      urls={photos}
                      onChange={setPhotos}
                      variant="composer"
                    />
                    <button className="btn btn-primary" type="submit" disabled={busy || !composer.trim()}>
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
            {isCommunityConfigured && feed.length === 0 && !loadError ? (
              <p>The wall is quiet. Post a photo, start a thread, or list something for sale.</p>
            ) : null}

            <div className="wall-feed">
              {feed.map((item) => (
                <FeedCard
                  key={item.id}
                  item={item}
                  userId={user?.id}
                  liked={item.kind === 'wall' ? liked.has(item.post.id) : false}
                  comments={item.kind === 'wall' ? openComments[item.post.id] : undefined}
                  draft={item.kind === 'wall' ? commentDrafts[item.post.id] ?? '' : ''}
                  canModerate={mod}
                  onLike={
                    item.kind === 'wall' && user
                      ? () =>
                          void toggleWallLike(item.post.id, user.id, liked.has(item.post.id)).then(() => loadFeed(limit))
                      : undefined
                  }
                  onOpenComments={item.kind === 'wall' ? () => void openThread(item.post.id) : undefined}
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
                          }).then(async () => {
                            setCommentDrafts((current) => ({ ...current, [item.post.id]: '' }));
                            await openThread(item.post.id);
                            await loadFeed(limit);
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
                            ? void deleteWallComment(comment.id).then(() => openThread(item.post.id))
                            : undefined
                      : undefined
                  }
                />
              ))}
            </div>

            {canLoadMore ? (
              <button type="button" className="btn btn-secondary" onClick={() => setLimit((value) => value + FEED_STEP)}>
                Load more
              </button>
            ) : null}
          </div>

          <aside className="wall-sidebar">
            <div className="wall-side-card">
              <h2>Forum boards</h2>
              <ul className="link-list">
                {forumCategories.map((category) => (
                  <li key={category.slug}>
                    <Link to={`/forum/c/${category.slug}`}>{category.name}</Link>
                  </li>
                ))}
              </ul>
              <p>
                <Link to="/forum">Open the forum</Link>
              </p>
            </div>
            <div className="wall-side-card">
              <h2>Keep reading</h2>
              <ul className="link-list">
                <li>
                  <Link to="/marketplace">Marketplace</Link>
                </li>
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
}) => {
  if (item.kind === 'thread') {
    const thread = item.thread;
    return (
      <article className="wall-card">
        <p className="kicker">Forum · {thread.category?.name ?? 'Thread'}</p>
        <MemberChip profile={thread.author} />
        <p className="fine">{formatWhen(thread.created_at)}</p>
        <h2>
          <Link to={`/forum/t/${thread.id}`}>{thread.title}</Link>
        </h2>
        <p className="wall-body">{thread.body}</p>
        {thread.image_urls[0] ? <img className="wall-image" src={thread.image_urls[0]} alt="" /> : null}
        <p className="fine">
          {thread.like_count} likes · {thread.reply_count} comments
        </p>
      </article>
    );
  }

  if (item.kind === 'listing') {
    const listing = item.listing;
    return (
      <article className="wall-card">
        <p className="kicker">Marketplace</p>
        <MemberChip profile={listing.seller} />
        <p className="fine">{formatWhen(listing.created_at)}</p>
        <h2>
          <Link to={`/marketplace/${listing.id}`}>{listing.title}</Link>
        </h2>
        {listing.photo_urls[0] ? <img className="wall-image" src={listing.photo_urls[0]} alt="" /> : null}
        <p className="price-sm">{formatPrice(listing.price_cents)}</p>
        <p className="wall-body">{listing.description}</p>
        <p className="fine">
          {listing.city ? `${listing.city}, ` : ''}
          {listing.state}
        </p>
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
          <MemberChip profile={post.author} />
          <p className="fine">{formatWhen(post.created_at)}</p>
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
      <p className="wall-body">{post.body}</p>
      {post.image_urls.map((url) => (
        <img className="wall-image" key={url} src={url} alt="" />
      ))}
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
            <span>Like{post.like_count ? ` · ${post.like_count}` : ''}</span>
          </button>
        ) : (
          <span className="wall-action wall-action-static">
            <ThumbIcon />
            <span>Like{post.like_count ? ` · ${post.like_count}` : ''}</span>
          </span>
        )}
        <button type="button" className="wall-action" onClick={onOpenComments}>
          <CommentIcon />
          <span>Comment{post.comment_count ? ` · ${post.comment_count}` : ''}</span>
        </button>
      </div>
      {comments ? (
        <div className="wall-comments">
          {comments.map((comment) => (
            <div className="wall-comment" key={comment.id}>
              <div className="wall-card-head">
                <div>
                  <MemberChip profile={comment.author} />
                  <p className="fine">{formatWhen(comment.created_at)}</p>
                </div>
                {userId ? (
                  <CardMenu>
                    {onDeleteComment && (userId === comment.author_id || canModerate) ? (
                      <button type="button" className="card-menu-item" onClick={() => onDeleteComment(comment)}>
                        Delete
                      </button>
                    ) : null}
                    <ReportForm targetType="wall_comment" targetId={comment.id} trigger="menu" />
                  </CardMenu>
                ) : null}
              </div>
              <p>{comment.body}</p>
            </div>
          ))}
          {userId ? (
            <form
              className="wall-comment-form"
              onSubmit={(event) => {
                event.preventDefault();
                onComment?.();
              }}
            >
              <input
                value={draft}
                onChange={(event) => onDraft?.(event.target.value)}
                placeholder="Write a comment"
                maxLength={2000}
                required
              />
              <button className="wall-comment-submit" type="submit">
                Comment
              </button>
            </form>
          ) : (
            <p className="fine">
              <Link to="/login">Sign in</Link> to comment.
            </p>
          )}
        </div>
      ) : null}
    </article>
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
