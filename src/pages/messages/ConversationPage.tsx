import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import {
  fetchConversation,
  fetchMessages,
  fetchProfileById,
  markConversationRead,
  sendMessage,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { Conversation, Message, Profile } from '../../lib/community/types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

export const ConversationPage: React.FC = () => {
  const { conversationId = '' } = useParams();
  const { user } = useAuth();
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [other, setOther] = useState<Profile | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  const reload = async () => {
    if (!user) {
      return;
    }
    const next = await fetchConversation(conversationId);
    setConversation(next);
    if (!next) {
      return;
    }
    const otherId = next.user_low === user.id ? next.user_high : next.user_low;
    setOther(await fetchProfileById(otherId));
    setMessages(await fetchMessages(conversationId));
    await markConversationRead(conversationId, user.id);
  };

  useEffect(() => {
    if (!isCommunityConfigured || !user || !conversationId) {
      return;
    }
    void reload().catch((err) => setError(errorMessage(err)));
    const timer = window.setInterval(() => {
      void reload().catch(() => undefined);
    }, 8000);

    const channel = supabase
      ?.channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
        () => {
          void reload().catch(() => undefined);
        },
      )
      .subscribe();

    return () => {
      window.clearInterval(timer);
      if (channel && supabase) {
        void supabase.removeChannel(channel);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId, user?.id]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="Conversation — DC Dart Frogs" description="Member conversation." path={`/messages/${conversationId}`} robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!user) {
    return (
      <Section className="page-intro">
        <Seo title="Conversation — DC Dart Frogs" description="Member conversation." path={`/messages/${conversationId}`} robots="noindex,follow" />
        <h1>Sign in to read messages.</h1>
        <Link to="/login">Sign in</Link>
      </Section>
    );
  }

  return (
    <>
      <Seo
        title={`Message ${other?.display_name ?? 'member'} — DC Dart Frogs`}
        description="Member conversation."
        path={`/messages/${conversationId}`}
        robots="noindex,follow"
      />
      <Section className="page-intro">
        <p className="crumbs">
          <Link to="/messages">Inbox</Link>
        </p>
        <h1>{other ? other.display_name : 'Conversation'}</h1>
        {other ? (
          <p>
            <Link to={`/u/${other.username}`}>View profile</Link>
          </p>
        ) : null}
        {conversation?.listing_id ? (
          <p>
            About listing: <Link to={`/marketplace/${conversation.listing_id}`}>open listing</Link>
          </p>
        ) : null}
        {error ? <p className="form-error">{error}</p> : null}
        <ul className="message-list">
          {messages.map((message) => (
            <li key={message.id} className={message.sender_id === user.id ? 'message mine' : 'message'}>
              <p>{message.body}</p>
              <p className="fine">{formatWhen(message.created_at)}</p>
            </li>
          ))}
        </ul>
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault();
            void sendMessage(conversationId, user.id, body.trim())
              .then(() => {
                setBody('');
                return reload();
              })
              .catch((err) => setError(errorMessage(err, 'Could not send that message.')));
          }}
        >
          <label>
            Message
            <textarea value={body} onChange={(event) => setBody(event.target.value)} rows={3} required maxLength={4000} />
          </label>
          <button className="btn btn-primary" type="submit">
            Send
          </button>
        </form>
      </Section>
    </>
  );
};
