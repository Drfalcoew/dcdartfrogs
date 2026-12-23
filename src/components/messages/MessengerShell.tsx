import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchInboxRows } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatRelative } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { loginHref } from '../../lib/community/returnTo';
import { InboxRow } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';
import { OpeningSoon } from '../community/OpeningSoon';
import { StaffBadge } from '../community/StaffBadge';
import { Seo } from '../seo/Seo';

type MessengerShellProps = {
  conversationId?: string;
  children: React.ReactNode;
};

export const MessengerAvatar: React.FC<{ url?: string | null; name: string }> = ({ url, name }) => (
  <span className="messenger-avatar">
    {url ? (
      <img src={url} alt="" />
    ) : (
      <span className="messenger-avatar-fallback" aria-hidden="true">
        {name.slice(0, 1).toUpperCase()}
      </span>
    )}
  </span>
);

export const MessengerShell: React.FC<MessengerShellProps> = ({ conversationId, children }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rows, setRows] = useState<InboxRow[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isCommunityConfigured || !user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchInboxRows(user.id)
      .then(setRows)
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [user, conversationId]);

  if (!isCommunityConfigured) {
    return (
      <div className="messenger-page">
        <Seo title="Messages — Frog Trading Post" description="Member messages." path="/messages" robots="noindex,follow" />
        <OpeningSoon />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="messenger-page messenger-empty-page">
        <Seo title="Messages — Frog Trading Post" description="Member messages." path="/messages" robots="noindex,follow" />
        <h1>Sign in to read messages.</h1>
        <Link className="btn btn-primary" to={loginHref('/messages')}>
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className={conversationId ? 'messenger-page messenger-chat-open' : 'messenger-page'}>
      <Seo
        title="Messages — Frog Trading Post"
        description="Member messages."
        path={conversationId ? `/messages/${conversationId}` : '/messages'}
        robots="noindex,follow"
      />
      <div className="messenger-shell">
        <aside className="messenger-list" aria-label="Conversations">
          <div className="messenger-list-head">
            <h1>Messages</h1>
          </div>
          {error ? <p className="form-error">{error}</p> : null}
          {loading ? <p className="empty-state">Loading conversations…</p> : null}
          {!loading && rows.length === 0 ? (
            <div className="messenger-empty">
              <p>No conversations yet.</p>
              <p className="fine">Message a seller or a member from their profile.</p>
              <Link className="btn btn-secondary" to="/marketplace">
                Browse Marketplace
              </Link>
            </div>
          ) : null}
          <ul className="messenger-rows">
            {rows.map((row) => {
              const name = row.other?.display_name ?? 'Member';
              const active = row.id === conversationId;
              return (
                <li key={row.id}>
                  <button
                    type="button"
                    className={active ? 'messenger-row messenger-row-active' : 'messenger-row'}
                    onClick={() => navigate(`/messages/${row.id}`)}
                  >
                    <MessengerAvatar url={row.other?.avatar_url} name={name} />
                    <span className="messenger-row-text">
                      <span className={row.unread ? 'messenger-row-name messenger-unread' : 'messenger-row-name'}>
                        {name}
                        <StaffBadge profile={row.other} />
                      </span>
                      <span className={row.unread ? 'messenger-row-preview messenger-unread' : 'messenger-row-preview'}>
                        {row.preview || 'No messages yet'}
                      </span>
                    </span>
                    <span className="messenger-row-time">{formatRelative(row.last_message_at)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
        <section className="messenger-pane">{children}</section>
      </div>
    </div>
  );
};
