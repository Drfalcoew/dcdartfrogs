import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { ReportForm } from '../../components/community/ReportForm';
import {
  blockUser,
  fetchBlockedIds,
  fetchFeedbackForUser,
  fetchProfileByUsername,
  fetchSellerListings,
  setVerifiedBreeder,
  startConversation,
  unblockUser,
  fetchFotwWinner,
  fetchFrogRoom,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatPrice, formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { Feedback, FrogRoomFrog, FrogRoomVivarium, Listing, Profile } from '../../lib/community/types';
import { FrogRoom } from '../../components/community/FrogRoom';
import { useAuth } from '../../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { username = '' } = useParams();
  const { user, profile: me } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState('');
  const [frogs, setFrogs] = useState<FrogRoomFrog[]>([]);
  const [vivariums, setVivariums] = useState<FrogRoomVivarium[]>([]);
  const [crowned, setCrowned] = useState(false);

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
        if (user) {
          const ids = await fetchBlockedIds(user.id);
          setBlocked(ids.has(next.id));
        }
      })
      .catch((err) => setError(errorMessage(err)));
  }, [username, user]);

  useEffect(() => {
    if (location.hash !== '#frog-room' || !profile) {
      return;
    }
    const timer = window.setTimeout(() => {
      document.getElementById('frog-room')?.scrollIntoView({ block: 'start' });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [location.hash, profile, frogs.length]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="Member — DC Dart Frogs" description="Community member profile." path={`/u/${username}`} robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!profile && !error) {
    return (
      <Section className="page-intro">
        <Seo title="Member — DC Dart Frogs" description="Community member profile." path={`/u/${username}`} />
        <h1>Loading profile…</h1>
      </Section>
    );
  }

  if (!profile) {
    return (
      <Section className="page-intro">
        <Seo title="Member not found — DC Dart Frogs" description="That member is not here." path={`/u/${username}`} robots="noindex,follow" />
        <h1>That member is not here.</h1>
      </Section>
    );
  }

  const positives = feedback.filter((item) => item.rating === 'positive').length;

  return (
    <>
      <Seo
        title={`${profile.display_name} — DC Dart Frogs`}
        description={profile.bio || `${profile.display_name} on the DC Dart Frogs community.`}
        path={`/u/${profile.username}`}
        image={profile.avatar_url ?? undefined}
      />
      <Section className="page-intro">
        <p className="kicker">Member</p>
        <h1>{profile.display_name}</h1>
        <p className="fine">
          @{profile.username}
          {profile.region ? ` · ${profile.region}` : ''} · Joined {formatWhen(profile.joined_at)}
        </p>
        {profile.verified_breeder ? <p className="badge">Verified breeder</p> : null}
        {crowned ? <p className="crown-badge">Frog of the Week</p> : null}
        {profile.avatar_url ? <img className="profile-avatar" src={profile.avatar_url} alt="" /> : null}
        {profile.bio ? <p>{profile.bio}</p> : null}
        {error ? <p className="form-error">{error}</p> : null}
        <div className="hero-actions">
          {user && user.id !== profile.id ? (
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
          ) : null}
          {user && user.id !== profile.id ? (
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
        {user && user.id !== profile.id ? <ReportForm targetType="user" targetId={profile.id} /> : null}
      </Section>
      <Section>
        <FrogRoom
          ownerId={profile.id}
          isOwner={user?.id === profile.id}
          frogs={frogs}
          vivariums={vivariums}
          crowned={crowned}
          onChange={() => void loadRoom(profile.id)}
        />
      </Section>
      <Section>
        <h2>Listings</h2>
        {listings.length === 0 ? <p>No listings yet.</p> : null}
        <div className="listing-grid">
          {listings.map((listing) => (
            <article className="listing-card" key={listing.id}>
              <Link to={`/marketplace/${listing.id}`}>
                <h3>{listing.title}</h3>
              </Link>
              <p className="price-sm">{formatPrice(listing.price_cents)}</p>
              <p className="fine">{listing.status}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <h2>Feedback</h2>
        <p className="fine">
          {positives} positive · {feedback.length} total
        </p>
        <ul className="stack-list">
          {feedback.map((item) => (
            <li key={item.id}>
              <strong>{item.rating}</strong>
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
      </Section>
    </>
  );
};
