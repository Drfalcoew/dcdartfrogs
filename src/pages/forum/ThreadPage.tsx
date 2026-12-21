import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { MemberChip } from '../../components/community/MemberChip';
import { ReportForm } from '../../components/community/ReportForm';
import { ImagePicker } from '../../components/community/ImagePicker';
import { Pagination } from '../../components/community/Pagination';
import { IMAGE_LIMITS, PAGE_SIZE } from '../../data/community';
import {
  createPost,
  fetchLikedPostIds,
  fetchLikedThreadIds,
  fetchPosts,
  fetchThread,
  moderatePost,
  moderateThread,
  togglePostLike,
  toggleThreadLike,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { isModeratorRole } from '../../lib/community/username';
import { Post, Thread } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';
import { MentionField } from '../../components/community/MentionField';
import { MentionText } from '../../components/community/MentionText';

export const ThreadPage: React.FC = () => {
  const { threadId = '' } = useParams();
  const { user, profile } = useAuth();
  const [thread, setThread] = useState<Thread | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [reply, setReply] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [likedThread, setLikedThread] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [error, setError] = useState('');
  const mod = isModeratorRole(profile?.role);

  const reload = async () => {
    const nextThread = await fetchThread(threadId);
    setThread(nextThread);
    const result = await fetchPosts(threadId, page);
    setPosts(result.posts);
    setCount(result.count);
    if (user && nextThread) {
      const threadLikes = await fetchLikedThreadIds(user.id, [nextThread.id]);
      setLikedThread(threadLikes.has(nextThread.id));
      setLikedPosts(await fetchLikedPostIds(user.id, result.posts.map((post) => post.id)));
    }
  };

  useEffect(() => {
    if (!isCommunityConfigured || !threadId) {
      return;
    }
    reload().catch((err) => setError(errorMessage(err)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threadId, page, user?.id]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="Thread — DC Dart Frogs" description="Forum thread." path={`/forum/t/${threadId}`} robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!thread && !error) {
    return (
      <Section className="page-intro">
        <Seo title="Thread — DC Dart Frogs" description="Forum thread." path={`/forum/t/${threadId}`} />
        <h1>Loading thread…</h1>
      </Section>
    );
  }

  if (!thread) {
    return (
      <Section className="page-intro">
        <Seo title="Thread not found — DC Dart Frogs" description="That thread is not available." path={`/forum/t/${threadId}`} robots="noindex,follow" />
        <h1>That thread is not here.</h1>
        {error ? <p className="form-error">{error}</p> : null}
        <Link to="/">Back to the wall</Link>
      </Section>
    );
  }

  const submitReply = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) {
      return;
    }
    try {
      await createPost({ threadId: thread.id, authorId: user.id, body: reply.trim(), imageUrls: images });
      setReply('');
      setImages([]);
      await reload();
    } catch (err) {
      setError(errorMessage(err, 'Could not post that reply.'));
    }
  };

  return (
    <>
      <Seo
        title={`${thread.title} — DC Dart Frogs`}
        description={thread.body.slice(0, 150)}
        path={`/forum/t/${thread.id}`}
      />
      <Section className="page-intro">
        <p className="crumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          {thread.category ? <Link to={`/?c=${thread.category.slug}`}>{thread.category.name}</Link> : null}
        </p>
        <h1>{thread.title}</h1>
        <MemberChip profile={thread.author} />
        <p className="fine">{formatWhen(thread.created_at)}</p>
        <div className="post-body">
          <MentionText text={thread.body} />
        </div>
        {thread.image_urls.length ? (
          <div className="photo-grid">
            {thread.image_urls.map((url) => (
              <img key={url} src={url} alt="" />
            ))}
          </div>
        ) : null}
        <div className="hero-actions">
          {user ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                void toggleThreadLike(thread.id, user.id, likedThread).then(() => reload())
              }
            >
              {likedThread ? 'Unlike' : 'Like'} · {thread.like_count}
            </button>
          ) : (
            <p className="fine">{thread.like_count} likes</p>
          )}
        </div>
        <ReportForm targetType="thread" targetId={thread.id} />
        {mod ? (
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => void moderateThread(thread.id, { pinned: !thread.pinned }).then(() => reload())}
            >
              {thread.pinned ? 'Unpin' : 'Pin'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => void moderateThread(thread.id, { locked: !thread.locked }).then(() => reload())}
            >
              {thread.locked ? 'Unlock' : 'Lock'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                void moderateThread(thread.id, { deleted_at: new Date().toISOString() }).then(() => {
                  window.location.assign('/');
                })
              }
            >
              Delete thread
            </button>
          </div>
        ) : null}
      </Section>
      <Section>
        <h2>Replies</h2>
        {error ? <p className="form-error">{error}</p> : null}
        <ul className="stack-list">
          {posts.map((post) => (
            <li key={post.id}>
              <MemberChip profile={post.author} />
              <p className="fine">{formatWhen(post.created_at)}</p>
              <div className="post-body">
                <MentionText text={post.body} />
              </div>
              {post.image_urls.map((url) => (
                <img key={url} src={url} alt="" />
              ))}
              {user ? (
                <button
                  type="button"
                  className="btn btn-text"
                  onClick={() =>
                    void togglePostLike(post.id, user.id, likedPosts.has(post.id)).then(() => reload())
                  }
                >
                  {likedPosts.has(post.id) ? 'Unlike' : 'Like'} · {post.like_count}
                </button>
              ) : (
                <p className="fine">{post.like_count} likes</p>
              )}
              <ReportForm targetType="post" targetId={post.id} />
              {mod ? (
                <button
                  type="button"
                  className="btn btn-text"
                  onClick={() => void moderatePost(post.id, new Date().toISOString()).then(() => reload())}
                >
                  Delete reply
                </button>
              ) : null}
            </li>
          ))}
        </ul>
        <Pagination page={page} count={count} pageSize={PAGE_SIZE} onPage={setPage} />
        {thread.locked ? (
          <p className="notice">This thread is locked.</p>
        ) : user ? (
          <form className="form" onSubmit={(event) => void submitReply(event)}>
            <label>
              Reply
              <MentionField multiline value={reply} onChange={setReply} rows={5} required maxLength={8000} />
            </label>
            <ImagePicker
              userId={user.id}
              bucket="forum"
              maxFiles={IMAGE_LIMITS.maxForumImages}
              urls={images}
              onChange={setImages}
            />
            <button className="btn btn-primary" type="submit">
              Post reply
            </button>
          </form>
        ) : (
          <p>
            <Link to="/login">Sign in</Link> to reply.
          </p>
        )}
      </Section>
    </>
  );
};
