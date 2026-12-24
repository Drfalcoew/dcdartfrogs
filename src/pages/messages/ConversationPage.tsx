import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MessengerAvatar, MessengerShell } from '../../components/messages/MessengerShell';
import { StaffBadge } from '../../components/community/StaffBadge';
import {
  fetchConversation,
  fetchMessages,
  fetchProfileById,
  markConversationRead,
  sendMessage,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatMessageStamp, shouldShowMessageTime } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { Conversation, Message, Profile } from '../../lib/community/types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { EmptyState } from '../../components/ui/EmptyState';

export const ConversationPage: React.FC = () => {
  const { conversationId = '' } = useParams();
  const { user } = useAuth();
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [other, setOther] = useState<Profile | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length]);

  const send = () => {
    if (!user || !body.trim() || busy) {
      return;
    }
    setBusy(true);
    void sendMessage(conversationId, user.id, body.trim())
      .then(() => {
        setBody('');
        return reload();
      })
      .catch((err) => setError(errorMessage(err, 'Could not send that message.')))
      .finally(() => setBusy(false));
  };

  return (
    <MessengerShell conversationId={conversationId}>
      <div className="messenger-chat">
        <header className="messenger-chat-head">
          <Link className="messenger-back" to="/messages" aria-label="Back to inbox">
            ←
          </Link>
          <MessengerAvatar url={other?.avatar_url} name={other?.display_name ?? 'Member'} />
          <div className="messenger-chat-who">
            {other ? (
              <Link to={`/u/${other.username}`}>
                {other.display_name}
                <StaffBadge profile={other} />
              </Link>
            ) : (
              <strong>Conversation</strong>
            )}
            {conversation?.listing_id ? (
              <Link className="fine" to={`/marketplace/${conversation.listing_id}`}>
                About this listing
              </Link>
            ) : (
              <span className="fine">Direct message</span>
            )}
          </div>
        </header>
        {error ? <p className="form-error">{error}</p> : null}
        <div className="messenger-thread">
          {messages.length === 0 ? <EmptyState title="No messages yet" body="Say hello and start the conversation." /> : null}
          {messages.map((message, index) => {
            const mine = message.sender_id === user?.id;
            const showTime = shouldShowMessageTime(messages[index - 1]?.created_at, message.created_at);
            return (
              <div key={message.id} className={mine ? 'messenger-bubble-wrap mine' : 'messenger-bubble-wrap'}>
                {showTime ? <p className="messenger-stamp">{formatMessageStamp(message.created_at)}</p> : null}
                <p className={mine ? 'messenger-bubble mine' : 'messenger-bubble'}>{message.body}</p>
              </div>
            );
          })}
          <div ref={endRef} />
        </div>
        <form
          className="messenger-composer"
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          <div className="comment-pill">
            <input
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Message"
              maxLength={4000}
              enterKeyHint="send"
              aria-label="Message"
            />
            <button type="submit" className="comment-send" aria-label="Send message" disabled={!body.trim() || busy}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M3.4 20.6 21 12 3.4 3.4l.1 6.7L15 12 3.5 13.9z" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </MessengerShell>
  );
};
