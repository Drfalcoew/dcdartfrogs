import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FeedCard } from './FeedCard';
import { Lightbox } from './Lightbox';
import { showToast } from './Toast';
import {
  createWallComment,
  deleteWallComment,
  deleteWallPost,
  fetchLikedWallPostIds,
  fetchThreadsByAuthor,
  fetchWallComments,
  fetchWallPostsByAuthor,
  toggleWallLike,
} from '../../lib/community/api';
import { mergeFeed } from '../../lib/community/feed';
import { errorMessage } from '../../lib/community/errors';
import { isModeratorRole } from '../../lib/community/username';
import { loginHref } from '../../lib/community/returnTo';
import { FeedItem, Thread, WallComment, WallPost } from '../../lib/community/types';
import { EmptyState } from '../ui/EmptyState';
import { useAuth } from '../../context/AuthContext';

type ProfileFeedProps = {
  authorId: string;
};

export const ProfileFeed: React.FC<ProfileFeedProps> = ({ authorId }) => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<WallPost[]>([]);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [openComments, setOpenComments] = useState<Record<string, WallComment[]>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightbox, setLightbox] = useState<{ photos: string[]; index: number } | null>(null);
  const mod = isModeratorRole(profile?.role);

  const load = async () => {
    const [wallPosts, authorThreads] = await Promise.all([
      fetchWallPostsByAuthor(authorId).catch(() => [] as WallPost[]),
      fetchThreadsByAuthor(authorId).catch(() => [] as Thread[]),
    ]);
    setPosts(wallPosts);
    setThreads(authorThreads);
    if (user) {
      setLiked(
        await fetchLikedWallPostIds(
          user.id,
          wallPosts.map((post) => post.id),
        ).catch(() => new Set<string>()),
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    setLoading(true);
    void load().catch((err) => {
      setError(errorMessage(err));
      setLoading(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authorId, user?.id]);

  const feed: FeedItem[] = mergeFeed(posts, threads, []);

  const loadComments = async (postId: string) => {
    const comments = await fetchWallComments(postId);
    setOpenComments((current) => ({ ...current, [postId]: comments }));
    setPosts((current) =>
      current.map((post) => (post.id === postId ? { ...post, comment_count: comments.length } : post)),
    );
  };

  if (loading) {
    return <p className="empty-state">Loading posts…</p>;
  }
  if (error) {
    return <p className="form-error">{error}</p>;
  }
  if (!feed.length) {
    return <EmptyState title="No posts yet" body="Wall posts from this keeper will land here." />;
  }

  return (
    <div className="wall-feed">
      {feed.map((item) => (
        <FeedCard
          key={item.id}
          item={item}
          userId={user?.id}
          liked={item.kind === 'wall' ? liked.has(item.post.id) : false}
          comments={item.kind === 'wall' ? openComments[item.post.id] : undefined}
          draft={item.kind === 'wall' ? commentDrafts[item.post.id] ?? '' : ''}
          canModerate={mod}
          onLike={
            item.kind === 'wall'
              ? () => {
                  if (!user) {
                    navigate(loginHref());
                    return;
                  }
                  const already = liked.has(item.post.id);
                  setLiked((current) => {
                    const next = new Set(current);
                    if (already) {
                      next.delete(item.post.id);
                    } else {
                      next.add(item.post.id);
                    }
                    return next;
                  });
                  setPosts((current) =>
                    current.map((post) =>
                      post.id === item.post.id
                        ? { ...post, like_count: Math.max(0, post.like_count + (already ? -1 : 1)) }
                        : post,
                    ),
                  );
                  void toggleWallLike(item.post.id, user.id, already).catch((err) => {
                    showToast(errorMessage(err, 'Could not update that like.'));
                    void load();
                  });
                }
              : undefined
          }
          onOpenPhoto={(photos, index) => setLightbox({ photos, index })}
          viewerName={profile?.display_name}
          viewerAvatar={profile?.avatar_url}
          onOpenComments={
            item.kind === 'wall'
              ? () => {
                  if (!user) {
                    navigate(loginHref());
                    return;
                  }
                  if (openComments[item.post.id]) {
                    setOpenComments((current) => {
                      const next = { ...current };
                      delete next[item.post.id];
                      return next;
                    });
                    return;
                  }
                  void loadComments(item.post.id).catch((err) => showToast(errorMessage(err)));
                }
              : undefined
          }
          onDraft={
            item.kind === 'wall'
              ? (value) => setCommentDrafts((current) => ({ ...current, [item.post.id]: value }))
              : undefined
          }
          onComment={
            item.kind === 'wall' && user
              ? () =>
                  void createWallComment({
                    postId: item.post.id,
                    authorId: user.id,
                    body: (commentDrafts[item.post.id] ?? '').trim(),
                  })
                    .then(async (comment) => {
                      setCommentDrafts((current) => ({ ...current, [item.post.id]: '' }));
                      setOpenComments((current) => ({
                        ...current,
                        [item.post.id]: [...(current[item.post.id] ?? []), comment],
                      }));
                      await loadComments(item.post.id);
                      await load();
                    })
                    .catch((err) => {
                      showToast(errorMessage(err, 'Could not post that comment.'));
                    })
              : undefined
          }
          onDeletePost={
            item.kind === 'wall' && user && (user.id === item.post.author_id || mod)
              ? () => void deleteWallPost(item.post.id).then(() => load())
              : undefined
          }
          onDeleteComment={
            item.kind === 'wall'
              ? (comment) =>
                  user && (user.id === comment.author_id || mod)
                    ? void deleteWallComment(comment.id)
                        .then(() => loadComments(item.post.id))
                        .catch((err) => showToast(errorMessage(err, 'Could not delete that comment.')))
                    : undefined
              : undefined
          }
        />
      ))}
      <Lightbox
        photos={lightbox?.photos}
        index={lightbox?.index ?? 0}
        onIndex={(index) => setLightbox((current) => (current ? { ...current, index } : current))}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
};
