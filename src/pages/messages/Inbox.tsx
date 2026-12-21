import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { fetchConversations, fetchProfileById } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { Conversation, Profile } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const Inbox: React.FC = () => {
  const { user } = useAuth();
  const [rows, setRows] = useState<Array<Conversation & { other?: Profile | null }>>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isCommunityConfigured || !user) {
      return;
    }
    fetchConversations(user.id)
      .then(async (conversations) => {
        const withProfiles = await Promise.all(
          conversations.map(async (conversation) => {
            const otherId = conversation.user_low === user.id ? conversation.user_high : conversation.user_low;
            const other = await fetchProfileById(otherId);
            return { ...conversation, other };
          }),
        );
        setRows(withProfiles);
      })
      .catch((err) => setError(errorMessage(err)));
  }, [user]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="Messages — DC Dart Frogs" description="Member messages." path="/messages" robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!user) {
    return (
      <Section className="page-intro">
        <Seo title="Messages — DC Dart Frogs" description="Member messages." path="/messages" robots="noindex,follow" />
        <h1>Sign in to read messages.</h1>
        <Link to="/login">Sign in</Link>
      </Section>
    );
  }

  return (
    <>
      <Seo title="Messages — DC Dart Frogs" description="Member messages." path="/messages" robots="noindex,follow" />
      <Section className="page-intro">
        <p className="kicker">Inbox</p>
        <h1>Messages.</h1>
        <p className="lede">Free 1:1 messages between members.</p>
        {error ? <p className="form-error">{error}</p> : null}
        {rows.length === 0 ? <p>No conversations yet. Message a seller or a member profile.</p> : null}
        <ul className="stack-list">
          {rows.map((row) => (
            <li key={row.id}>
              <Link to={`/messages/${row.id}`}>{row.other?.display_name ?? 'Member'}</Link>
              <p className="fine">{formatWhen(row.last_message_at)}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};
