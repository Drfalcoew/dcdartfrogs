import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { MemberChip } from '../../components/community/MemberChip';
import { ReportForm } from '../../components/community/ReportForm';
import { CardMenu } from '../../components/community/CardMenu';
import { FeedActions } from '../../components/community/FeedActions';
import { Lightbox } from '../../components/community/Lightbox';
import { MentionText } from '../../components/community/MentionText';
import { fetchThread, moderateThread } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatRelative } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { isModeratorRole } from '../../lib/community/username';
import { Thread } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const ThreadPage: React.FC = () => {
  const { threadId = '' } = useParams();
  const { user, profile } = useAuth();
  const [thread, setThread] = useState<Thread | null>(null);
  const [error, setError] = useState('');
  const [lightbox, setLightbox] = useState<string | null>(null);
  const mod = isModeratorRole(profile?.role);

  const reload = async () => {
    const nextThread = await fetchThread(threadId);
    setThread(nextThread);
    if (!nextThread) {
      setError('That post is not here.');
    }
  };

  useEffect(() => {
    if (!isCommunityConfigured || !threadId) {
      return;
    }
    reload().catch((err) => setError(errorMessage(err)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threadId, user?.id]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="Post — DC Dart Frogs" description="Community post." path={`/forum/t/${threadId}`} robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!thread && !error) {
    return (
      <Section className="wall-page">
        <Seo title="Post — DC Dart Frogs" description="Community post." path={`/forum/t/${threadId}`} />
        <p>Loading post…</p>
      </Section>
    );
  }

  if (!thread) {
    return (
      <Section className="page-intro">
        <Seo title="Post not found — DC Dart Frogs" description="That post is not available." path={`/forum/t/${threadId}`} robots="noindex,follow" />
        <h1>That post is not here.</h1>
        {error ? <p className="form-error">{error}</p> : null}
        <Link to="/">Back to the wall</Link>
      </Section>
    );
  }

  return (
    <>
      <Seo title={`${thread.title} — DC Dart Frogs`} description={thread.body.slice(0, 150)} path={`/forum/t/${thread.id}`} />
      <Section className="wall-page">
        <article className="wall-card post-view">
          <div className="wall-card-head">
            <MemberChip profile={thread.author} meta={formatRelative(thread.created_at)} />
            {thread.category ? (
              <Link className="chip" to={`/?c=${thread.category.slug}`}>
                {thread.category.name}
              </Link>
            ) : null}
            <CardMenu>
              {mod ? (
                <>
                  <button
                    type="button"
                    className="card-menu-item"
                    onClick={() => void moderateThread(thread.id, { pinned: !thread.pinned }).then(() => reload())}
                  >
                    {thread.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button
                    type="button"
                    className="card-menu-item"
                    onClick={() => void moderateThread(thread.id, { locked: !thread.locked }).then(() => reload())}
                  >
                    {thread.locked ? 'Unlock' : 'Lock'}
                  </button>
                  <button
                    type="button"
                    className="card-menu-item"
                    onClick={() =>
                      void moderateThread(thread.id, { deleted_at: new Date().toISOString() }).then(() => {
                        window.location.assign('/');
                      })
                    }
                  >
                    Delete
                  </button>
                </>
              ) : null}
              <ReportForm targetType="thread" targetId={thread.id} trigger="menu" />
            </CardMenu>
          </div>
          <h1 className="post-view-title">{thread.title}</h1>
          <p className="wall-body">
            <MentionText text={thread.body} />
          </p>
          {thread.image_urls.map((url) => (
            <button type="button" className="photo-button" key={url} onClick={() => setLightbox(url)}>
              <img className="wall-image" src={url} alt="" loading="lazy" />
            </button>
          ))}
          {error ? <p className="form-error">{error}</p> : null}
          <FeedActions
            kind="thread"
            targetId={thread.id}
            userId={user?.id}
            likeCount={thread.like_count}
            commentCount={thread.reply_count}
            liked={false}
            viewAllHref={`/forum/t/${thread.id}`}
            locked={thread.locked}
            defaultOpen
            onChanged={() => void reload()}
          />
        </article>
        <Lightbox src={lightbox} onClose={() => setLightbox(null)} />
      </Section>
    </>
  );
};
