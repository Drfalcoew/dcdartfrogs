import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { ReportForm } from '../../components/community/ReportForm';
import { FrogRoom } from '../../components/community/FrogRoom';
import { MarketTile } from '../../components/community/MarketTile';
import { ProfileFeed } from '../../components/community/ProfileFeed';
import { StaffBadge } from '../../components/community/StaffBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  blockUser,
  fetchBlockedIds,
  fetchFeedbackForUser,
  fetchFotwWinner,
  fetchFrogRoom,
  fetchProfileByUsername,
  fetchSellerListings,
  fetchThreadsByAuthor,
  fetchWallPostsByAuthor,
  setVerifiedBreeder,
  startConversation,
  unblockUser,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatJoined, formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { loginHref } from '../../lib/community/returnTo';
import { StarRating } from '../../components/community/StarRating';
import { averageStars, formatStarAverage, starsFromRating } from '../../lib/community/feedback';
import { Feedback, FrogRoomFrog, FrogRoomVivarium, Listing, Profile, Thread, WallPost } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

const TABS = [
  { id: 'posts', label: 'Posts' },
  { id: 'frogs', label: 'Frog Room' },
  { id: 'listings', label: 'Listings' },
  { id: 'about', label: 'About' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const isTab = (value: string | null): value is TabId => TABS.some((tab) => tab.id === value);

export const ProfilePage: React.FC = () => {
  const { username = '' } = useParams();
  const { user, profile: me } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState('');
  const [frogs, setFrogs] = useState<FrogRoomFrog[]>([]);
  const [vivariums, setVivariums] = useState<FrogRoomVivarium[]>([]);
  const [crowned, setCrowned] = useState(false);
  const [postCount, setPostCount] = useState(0);
  const [likeCount, setLikeCount] = useState(0);

  const tab: TabId = location.hash === '#frog-room' ? 'frogs' : isTab(params.get('tab')) ? (params.get('tab') as TabId) : 'posts';

  const loadRoom = (ownerId: string) =>
    Promise.all([fetchFrogRoom(ownerId), fetchFotwWinner().catch(() => null)]).then(([room, winner]) => {
      setFrogs(room.frogs);
      setVivariums(room.vivariums);
      setCrowned(Boolean(winner && winner.owner_id === ownerId && winner.vote_count > 0));
    });

  useEffect(() => {
    if (!isCommunityConfigured || !username) {
      return;
    }
    fetchProfileByUsername(username)
      .then(async (next) => {
        setProfile(next);
        if (!next) {
          return;
        }
        const [sellerListings, notes] = await Promise.all([
          fetchSellerListings(next.id),
          fetchFeedbackForUser(next.id),
        ]);
        setListings(sellerListings);
        setFeedback(notes);
        await loadRoom(next.id).catch(() => undefined);
        const [wallPosts, authorThreads] = await Promise.all([
          fetchWallPostsByAuthor(next.id).catch(() => [] as WallPost[]),
          fetchThreadsByAuthor(next.id).catch(() => [] as Thread[]),
        ]);
        setPostCount(wallPosts.length + authorThreads.length);
        setLikeCount(
          wallPosts.reduce((sum, post) => sum + post.like_count, 0) +
            authorThreads.reduce((sum, thread) => sum + thread.like_count, 0),
        );
        if (user) {
          const ids = await fetchBlockedIds(user.id);
          setBlocked(ids.has(next.id));
        }
      })
      .catch((err) => setError(errorMessage(err)));
  }, [username, user]);

  useEffect(() => {
    if (tab !== 'frogs' || !profile) {
      return;
    }
    const timer = window.setTimeout(() => {
      document.getElementById('frog-room')?.scrollIntoView({ block: 'start' });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [tab, profile, frogs.length, location.hash]);

  const sellerFeedback = useMemo(
    () =>
      feedback.filter((item) => {
        if (item.listing?.seller_id) {
          return item.listing.seller_id === profile?.id;
        }
        return item.to_id === profile?.id;
      }),
    [feedback, profile?.id],
  );
  const buyerFeedback = useMemo(
    () => feedback.filter((item) => item.listing?.buyer_id && item.listing.buyer_id === profile?.id),
    [feedback, profile?.id],
  );

  if (!isCommunityConfigured) {
    return (
      <div className="profile-page">
        <Seo title="Member — Frog Trading Post" description="Community member profile." path={`/u/${username}`} robots="noindex,follow" />
        <OpeningSoon />
      </div>
    );
  }

  if (!profile && !error) {
    return (
      <div className="profile-page">
        <Seo title="Member — Frog Trading Post" description="Community member profile." path={`/u/${username}`} />
        <p className="empty-state">Loading profile…</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-page">
        <Seo title="Member not found — Frog Trading Post" description="That member is not here." path={`/u/${username}`} robots="noindex,follow" />
        <h1>That member is not here.</h1>
      </div>
    );
  }

  const isOwner = user?.id === profile.id;
  const setTab = (next: TabId) => {
    const nextParams = new URLSearchParams(params);
    if (next === 'posts') {
      nextParams.delete('tab');
    } else {
      nextParams.set('tab', next);
    }
    setParams(nextParams, { replace: true });
    if (location.hash) {
      navigate({ pathname: location.pathname, search: nextParams.toString() ? `?${nextParams}` : '', hash: '' }, { replace: true });
    }
  };

  return (
    <div className="profile-page">
      <Seo
        title={`${profile.display_name} — Frog Trading Post`}
        description={profile.bio || `${profile.display_name} on the Frog Trading Post community.`}
        path={`/u/${profile.username}`}
        image={profile.avatar_url ?? undefined}
      />
      <div
        className="profile-cover"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(3, 7, 24, 0.08), rgba(3, 7, 24, 0.42)), url('/images/gallery_0.webp')",
        }}
      />
      <div className="profile-identity">
        <span className="profile-hero-avatar">
          {profile.avatar_url ? (
            <img src={profile.avatar_url} alt="" />
          ) : (
            <span className="profile-hero-fallback" aria-hidden="true">
              {profile.display_name.slice(0, 1).toUpperCase()}
            </span>
          )}
        </span>
        <div className="profile-identity-text">
          <h1>
            {profile.display_name}
            {profile.verified_breeder ? <span className="verified-check" title="Verified breeder">✓</span> : null}
            <StaffBadge profile={profile} />
          </h1>
          <p className="profile-handle">
            @{profile.username}
            {profile.region ? ` · ${profile.region}` : ''}
          </p>
          <p className="profile-joined">Joined {formatJoined(profile.joined_at)}</p>
          {crowned ? <p className="crown-badge">Frog of the Week</p> : null}
        </div>
        <ul className="profile-counts">
          <li>
            <strong>{postCount}</strong>
            <span>{postCount === 1 ? 'post' : 'posts'}</span>
          </li>
          <li>
            <strong>{frogs.length}</strong>
            <span>{frogs.length === 1 ? 'frog' : 'frogs'}</span>
          </li>
          <li>
            <strong>{likeCount}</strong>
            <span>{likeCount === 1 ? 'like' : 'likes'}</span>
          </li>
        </ul>
        {error ? <p className="form-error">{error}</p> : null}
        <div className="profile-actions">
          {isOwner ? (
            <Link className="btn btn-primary" to="/settings">
              Edit profile
            </Link>
          ) : null}
          {!isOwner ? (
            user ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  void startConversation(profile.id)
                    .then((id) => navigate(`/messages/${id}`))
                    .catch((err) => setError(errorMessage(err)))
                }
              >
                Message
              </button>
            ) : (
              <Link className="btn btn-primary" to={loginHref(`/u/${profile.username}`)}>
                Message
              </Link>
            )
          ) : null}
          {user && !isOwner ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                const action = blocked ? unblockUser(user.id, profile.id) : blockUser(user.id, profile.id);
                void action
                  .then(() => setBlocked(!blocked))
                  .catch((err) => setError(errorMessage(err)));
              }}
            >
              {blocked ? 'Unblock' : 'Block'}
            </button>
          ) : null}
        </div>
      </div>

      <nav className="profile-tabs" aria-label="Profile">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? 'profile-tab profile-tab-active' : 'profile-tab'}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="profile-panel">
        {tab === 'posts' ? (
          <ProfileFeed authorId={profile.id} />
        ) : null}
        {tab === 'frogs' ? (
          <FrogRoom
            ownerId={profile.id}
            isOwner={Boolean(isOwner)}
            frogs={frogs}
            vivariums={vivariums}
            crowned={crowned}
            onChange={() => void loadRoom(profile.id)}
          />
        ) : null}
        {tab === 'listings' ? (
          listings.length ? (
            <div className="market-grid">
              {listings.map((listing) => (
                <MarketTile listing={listing} key={listing.id} />
              ))}
            </div>
          ) : (
            <EmptyState title="No listings yet" body="When this keeper lists something for sale, it will show up here." />
          )
        ) : null}
        {tab === 'about' ? (
          <div className="profile-about">
            {profile.bio ? <p>{profile.bio}</p> : <EmptyState title="No bio yet" body="This keeper has not added a bio." />}
            <section className="profile-feedback">
              <h2>Feedback as a seller</h2>
              <p className="fine">{formatStarAverage(averageStars(sellerFeedback), sellerFeedback.length)}</p>
              <ul className="stack-list">
                {sellerFeedback.map((item) => (
                  <li key={item.id}>
                    <StarRating value={starsFromRating(item.rating, item.stars)} />
                    {item.from_profile ? (
                      <>
                        {' '}
                        from <Link to={`/u/${item.from_profile.username}`}>{item.from_profile.display_name}</Link>
                      </>
                    ) : null}
                    {item.comment ? <p>{item.comment}</p> : null}
                    <p className="fine">{formatWhen(item.created_at)}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className="profile-feedback">
              <h2>Feedback as a buyer</h2>
              <p className="fine">{formatStarAverage(averageStars(buyerFeedback), buyerFeedback.length)}</p>
              <ul className="stack-list">
                {buyerFeedback.map((item) => (
                  <li key={item.id}>
                    <StarRating value={starsFromRating(item.rating, item.stars)} />
                    {item.from_profile ? (
                      <>
                        {' '}
                        from <Link to={`/u/${item.from_profile.username}`}>{item.from_profile.display_name}</Link>
                      </>
                    ) : null}
                    {item.comment ? <p>{item.comment}</p> : null}
                    <p className="fine">{formatWhen(item.created_at)}</p>
                  </li>
                ))}
              </ul>
            </section>
            {user && !isOwner ? <ReportForm targetType="user" targetId={profile.id} /> : null}
            {me?.role === 'admin' ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  void setVerifiedBreeder(profile.id, !profile.verified_breeder).then(() =>
                    setProfile({ ...profile, verified_breeder: !profile.verified_breeder }),
                  )
                }
              >
                {profile.verified_breeder ? 'Remove verified badge' : 'Mark verified breeder'}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
};
