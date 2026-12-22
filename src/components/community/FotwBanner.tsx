import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FotwEntry, FotwWinner } from '../../lib/community/types';
import { Lightbox } from './Lightbox';
import { useAuth } from '../../context/AuthContext';
import { loginHref } from '../../lib/community/returnTo';

type FotwBannerProps = {
  entries: FotwEntry[];
  winner: FotwWinner | null;
  myVote: string | null;
  canVote: boolean;
  onVote: (entryId: string) => void;
};

export const FotwBanner: React.FC<FotwBannerProps> = ({ entries, winner, myVote, canVote, onVote }) => {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { user, profile } = useAuth();
  const enterHref = profile ? `/u/${profile.username}#frog-room` : loginHref('/enter-frog');
  const enterLink = (
    <Link className="btn btn-primary" to={user ? enterHref : loginHref('/enter-frog')}>
      Enter your frog
    </Link>
  );

  if (!entries.length && !winner) {
    return (
      <section className="fotw-banner">
        <p className="kicker">Frog of the Week</p>
        <h2>This week’s contest is open.</h2>
        <p>Add a frog photo in My Frog Room, then enter it from your profile.</p>
        {enterLink}
      </section>
    );
  }

  return (
    <section className="fotw-banner">
      <p className="kicker">Frog of the Week</p>
      <h2>Vote for this week’s frog.</h2>
      {winner ? (
        <p className="fine">
          Last week’s winner has the crown. {winner.vote_count} {winner.vote_count === 1 ? 'vote' : 'votes'}.
        </p>
      ) : null}
      {user && profile ? (
        <p>
          <Link to={enterHref}>Enter your frog</Link>
        </p>
      ) : null}
      <div className="fotw-row">
        {entries.map((entry) => (
          <article className={myVote === entry.id ? 'fotw-card fotw-card-voted' : 'fotw-card'} key={entry.id}>
            <button type="button" className="photo-button" onClick={() => setLightbox(entry.photo_url)}>
              <img src={entry.photo_url} alt={entry.nickname} loading="lazy" />
            </button>
            <h3>{entry.nickname}</h3>
            <p className="species-badge">{entry.species}</p>
            <p className="fine">
              {entry.vote_count} {entry.vote_count === 1 ? 'vote' : 'votes'}
            </p>
            {canVote ? (
              <button type="button" className="text-action" onClick={() => onVote(entry.id)}>
                {myVote === entry.id ? 'Your vote' : 'Vote'}
              </button>
            ) : (
              <p className="fine">
                <Link to="/login">Sign in</Link> to vote.
              </p>
            )}
          </article>
        ))}
      </div>
      <Lightbox src={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
};
