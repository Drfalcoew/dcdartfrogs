import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProfileById } from '../../lib/community/api';
import { fotwDaysLeft } from '../../lib/community/format';
import { FotwEntry, FotwWinner, Profile } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';
import { loginHref } from '../../lib/community/returnTo';
import { StaffBadge } from './StaffBadge';

type FotwBannerProps = {
  entries: FotwEntry[];
  winner: FotwWinner | null;
  myVote: string | null;
  canVote: boolean;
  onVote: (entryId: string) => void;
};

const TrophyIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path
      fill="currentColor"
      d="M7 3h10v2h3v3a4 4 0 0 1-3.2 3.9A5 5 0 0 1 13 15.9V18h3v2H8v-2h3v-2.1A5 5 0 0 1 7.2 11.9 4 4 0 0 1 4 8V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z"
    />
  </svg>
);

export const FotwBanner: React.FC<FotwBannerProps> = ({ entries, winner, myVote, canVote, onVote }) => {
  const { user, profile } = useAuth();
  const [openId, setOpenId] = useState<string | null>(null);
  const [owners, setOwners] = useState<Record<string, Profile | null>>({});
  const enterHref = profile ? `/u/${profile.username}#frog-room` : loginHref('/enter-frog');
  const daysLeft = fotwDaysLeft();
  const openEntry = entries.find((entry) => entry.id === openId) ?? null;

  useEffect(() => {
    const ids = Array.from(new Set(entries.map((entry) => entry.owner_id)));
    if (!ids.length) {
      return;
    }
    let cancelled = false;
    Promise.all(ids.map(async (id) => [id, await fetchProfileById(id).catch(() => null)] as const)).then((rows) => {
      if (!cancelled) {
        setOwners(Object.fromEntries(rows));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [entries]);

  useEffect(() => {
    if (!openEntry) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenId(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [openEntry]);

  const header = (
    <div className="fotw-strip-head">
      <p className="fotw-strip-title">
        <TrophyIcon />
        <span>Frog of the Week</span>
        <span className="fotw-strip-ends">Ends in {daysLeft}d</span>
      </p>
      <Link className="fotw-enter" to={user ? enterHref : loginHref('/enter-frog')}>
        Enter yours
      </Link>
    </div>
  );

  if (!entries.length && !winner) {
    return (
      <section className="fotw-banner fotw-banner-empty">
        {header}
        <p className="fotw-empty-line">Contest is open. Add a frog in My Frog Room to enter.</p>
      </section>
    );
  }

  const owner = openEntry ? owners[openEntry.owner_id] : null;

  return (
    <section className="fotw-banner">
      {header}
      {winner && !entries.length ? (
        <p className="fotw-empty-line">
          Last week’s winner has the crown. {winner.vote_count} {winner.vote_count === 1 ? 'vote' : 'votes'}.
        </p>
      ) : null}
      {entries.length ? (
        <div className="fotw-strip" role="list">
          {entries.map((entry) => (
            <button
              type="button"
              role="listitem"
              className={myVote === entry.id ? 'fotw-thumb fotw-thumb-voted' : 'fotw-thumb'}
              key={entry.id}
              onClick={() => setOpenId(entry.id)}
            >
              <img src={entry.photo_url} alt="" loading="lazy" />
              <span className="fotw-thumb-name">{entry.nickname}</span>
              <span className="fotw-thumb-votes">{entry.vote_count}</span>
            </button>
          ))}
        </div>
      ) : null}
      {openEntry ? (
        <div className="fotw-sheet" role="dialog" aria-modal="true" aria-label={openEntry.nickname} onClick={() => setOpenId(null)}>
          <div className="fotw-sheet-card" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="fotw-sheet-close" onClick={() => setOpenId(null)} aria-label="Close">
              ×
            </button>
            <img src={openEntry.photo_url} alt={openEntry.nickname} />
            <h2>{openEntry.nickname}</h2>
            <p className="species-badge">{openEntry.species}</p>
            {owner ? (
              <p>
                <Link to={`/u/${owner.username}`}>
                  {owner.display_name}
                  <StaffBadge profile={owner} />
                </Link>
              </p>
            ) : null}
            <p className="fine">
              {openEntry.vote_count} {openEntry.vote_count === 1 ? 'vote' : 'votes'}
            </p>
            {canVote ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onVote(openEntry.id);
                }}
              >
                {myVote === openEntry.id ? 'Your vote' : 'Vote'}
              </button>
            ) : (
              <p className="fine">
                <Link to={loginHref()}>Sign in</Link> to vote.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
};
