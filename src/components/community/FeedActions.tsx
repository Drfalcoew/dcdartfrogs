import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  createListingComment,
  createPost,
  deleteListingComment,
  fetchLikedListingIds,
  fetchLikedThreadIds,
  fetchListingComments,
  fetchPosts,
  fetchSavedListingIds,
  moderatePost,
  toggleListingLike,
  toggleListingSave,
  toggleThreadLike,
} from '../../lib/community/api';
import { isModeratorRole } from '../../lib/community/username';
import { errorMessage } from '../../lib/community/errors';
import { ListingComment, Post } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';
import { CommentBubble, CommentComposer } from './CommentBubble';
import { loginHref } from '../../lib/community/returnTo';
import { showToast } from './Toast';

type FeedActionsProps = {
  kind: 'thread' | 'listing';
  targetId: string;
  userId?: string;
  likeCount: number;
  commentCount: number;
  liked: boolean;
  saved?: boolean;
  viewAllHref: string;
  locked?: boolean;
  defaultOpen?: boolean;
  onChanged: () => void;
};

export const FeedActions: React.FC<FeedActionsProps> = ({
  kind,
  targetId,
  userId,
  likeCount,
  commentCount,
  liked,
  saved,
  locked,
  defaultOpen,
  onChanged,
}: FeedActionsProps) => {
  const { profile, user } = useAuth();
  const mod = isModeratorRole(profile?.role);
  const navigate = useNavigate();
  const goSignIn = () => navigate(loginHref());
  const [open, setOpen] = useState(Boolean(defaultOpen));
  const [showAll, setShowAll] = useState(false);
  const [draft, setDraft] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<ListingComment[]>([]);
  const [error, setError] = useState('');
  const [localLiked, setLocalLiked] = useState(liked);
  const [localLikes, setLocalLikes] = useState(likeCount);
  const [localSaved, setLocalSaved] = useState(Boolean(saved));
  const [localComments, setLocalComments] = useState(commentCount);
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    setLocalComments(commentCount);
  }, [commentCount]);

  useEffect(() => {
    if (!defaultOpen) {
      return;
    }
    void loadComments().catch((err) => {
      const message = errorMessage(err);
      setError(message);
      showToast(message);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultOpen, targetId]);

  useEffect(() => {
    if (!userId) {
      return;
    }
    if (kind === 'thread') {
      void fetchLikedThreadIds(userId, [targetId]).then((ids) => setLocalLiked(ids.has(targetId)));
      return;
    }
    void fetchLikedListingIds(userId, [targetId]).then((ids) => setLocalLiked(ids.has(targetId)));
    void fetchSavedListingIds(userId, [targetId]).then((ids) => setLocalSaved(ids.has(targetId)));
  }, [kind, targetId, userId]);

  const loadComments = async () => {
    if (kind === 'thread') {
      const result = await fetchPosts(targetId, 1);
      setPosts(result.posts);
    } else {
      setComments([...(await fetchListingComments(targetId, 50))].reverse());
    }
  };

  const toggleComments = async () => {
    if (!userId) {
      goSignIn();
      return;
    }
    if (open) {
      setOpen(false);
      return;
    }
    setOpen(true);
    try {
      await loadComments();
    } catch (err) {
      const message = errorMessage(err);
      setError(message);
      showToast(message);
    }
  };

  const visiblePosts = showAll ? posts : posts.slice(-2);
  const visibleComments = showAll ? comments : comments.slice(-2);
  const hiddenCount = kind === 'thread' ? Math.max(0, posts.length - 2) : Math.max(0, comments.length - 2);

  return (
    <div className="feed-actions-block">
      {likeCount > 0 || localComments > 0 ? (
        <p className="wall-summary">
          {localLikes > 0 ? <span>{localLikes} {localLikes === 1 ? 'like' : 'likes'}</span> : null}
          {localComments > 0 ? (
            <span>
              {localComments} {localComments === 1 ? 'comment' : 'comments'}
            </span>
          ) : null}
        </p>
      ) : null}
      <div className="wall-actions">
        {userId ? (
          <button
            type="button"
            className={localLiked ? 'wall-action wall-action-liked' : 'wall-action'}
            onClick={() => {
              const next = !localLiked;
              setLocalLiked(next);
              setLocalLikes((count) => Math.max(0, count + (next ? 1 : -1)));
              const action =
                kind === 'thread'
                  ? toggleThreadLike(targetId, userId, localLiked)
                  : toggleListingLike(targetId, userId, localLiked);
              void action.then(onChanged).catch((err) => {
                const message = errorMessage(err, 'Could not update that like.');
                setError(message);
                showToast(message);
              });
            }}
          >
            <ThumbIcon />
            <span className="wall-action-word">Like</span>
            {localLikes ? <span className="wall-action-count">{localLikes}</span> : null}
          </button>
        ) : (
          <button type="button" className="wall-action" onClick={goSignIn}>
            <ThumbIcon />
            <span className="wall-action-word">Like</span>
            {likeCount ? <span className="wall-action-count">{likeCount}</span> : null}
          </button>
        )}
        <button type="button" className="wall-action" onClick={() => void toggleComments()}>
          <CommentIcon />
          <span className="wall-action-word">Comment</span>
          {localComments ? <span className="wall-action-count">{localComments}</span> : null}
        </button>
        {kind === 'listing' ? (
          <button
            type="button"
            className={localSaved ? 'wall-action wall-action-liked' : 'wall-action'}
            onClick={() => {
              if (!userId) {
                goSignIn();
                return;
              }
              const next = !localSaved;
              setLocalSaved(next);
              void toggleListingSave(targetId, userId, localSaved).catch((err) => {
                const message = errorMessage(err, 'Could not update that save.');
                setError(message);
                showToast(message);
              });
            }}
          >
            <span className="wall-action-word">{localSaved ? 'Saved' : 'Save'}</span>
          </button>
        ) : null}
      </div>
      {open ? (
        <div className="wall-comments">
          {!showAll && hiddenCount > 0 ? (
            <button type="button" className="comment-more" onClick={() => setShowAll(true)}>
              View {hiddenCount} more comments
            </button>
          ) : null}
          {kind === 'thread'
            ? visiblePosts.map((post) => (
                <CommentBubble
                  key={post.id}
                  author={post.author}
                  body={post.body}
                  createdAt={post.created_at}
                  reportType={userId ? 'post' : undefined}
                  reportId={post.id}
                  canManage={Boolean(user && (user.id === post.author_id || mod))}
                  onDelete={() => {
                    void moderatePost(post.id, new Date().toISOString())
                      .then(async () => {
                        const result = await fetchPosts(targetId, 1);
                        setPosts(result.posts);
                        setLocalComments(result.posts.length);
                        onChanged();
                      })
                      .catch((err) => {
                        const message = errorMessage(err, 'Could not delete that reply.');
                        setError(message);
                        showToast(message);
                      });
                  }}
                  onReply={() => setDraft(post.author ? `@${post.author.display_name} ` : '')}
                />
              ))
            : visibleComments.map((comment) => (
                <CommentBubble
                  key={comment.id}
                  author={comment.author}
                  body={comment.body}
                  createdAt={comment.created_at}
                  reportType={userId ? 'listing_comment' : undefined}
                  reportId={comment.id}
                  canManage={Boolean(user && (user.id === comment.author_id || mod))}
                  onDelete={() => {
                    void deleteListingComment(comment.id)
                      .then(async () => {
                        const next = [...(await fetchListingComments(targetId, 50))].reverse();
                        setComments(next);
                        setLocalComments(next.length);
                        onChanged();
                      })
                      .catch((err) => {
                        const message = errorMessage(err, 'Could not delete that comment.');
                        setError(message);
                        showToast(message);
                      });
                  }}
                  onReply={() => setDraft(comment.author ? `@${comment.author.display_name} ` : '')}
                />
              ))}
          <button type="button" className="comment-more" onClick={() => setOpen(false)}>
            Hide comments
          </button>
          {locked ? (
            <p className="fine">This thread is locked.</p>
          ) : userId ? (
            <CommentComposer
              avatarUrl={profile?.avatar_url}
              name={profile?.display_name}
              value={draft}
              placeholder={kind === 'listing' ? 'Ask a question' : 'Write a reply'}
              busy={posting}
              onChange={setDraft}
              onSubmit={() => {
                const body = draft.trim();
                if (!body || posting) {
                  return;
                }
                setPosting(true);
                setError('');
                const action =
                  kind === 'thread'
                    ? createPost({ threadId: targetId, authorId: userId, body, imageUrls: [] }).then((post) => {
                        setPosts((current) => [...current, { ...post, author: profile }]);
                      })
                    : createListingComment({ listingId: targetId, authorId: userId, body }).then((comment) => {
                        setComments((current) => [...current, comment]);
                      });
                void action
                  .then(async () => {
                    setDraft('');
                    setShowAll(true);
                    await loadComments();
                    onChanged();
                  })
                  .catch((err) => {
                    const message = errorMessage(err, 'Could not post that comment.');
                    setError(message);
                    showToast(message);
                  })
                  .finally(() => setPosting(false));
              }}
            />
          ) : (
            <p className="fine">
              <Link to="/login">Sign in</Link> to comment.
            </p>
          )}
          {error ? <p className="form-error">{error}</p> : null}
        </div>
      ) : null}
    </div>
  );
};

const ThumbIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      fill="currentColor"
      d="M2 21h4V9H2v12zm20-11.2c0-1-.8-1.8-1.8-1.8h-5.3l.8-3.8.1-.6c0-.4-.2-.8-.4-1.1L14.2 2 8.6 7.6C8.2 8 8 8.5 8 9v10c0 1.1.9 2 2 2h7.5c.8 0 1.5-.5 1.8-1.2l2.5-5.9c.1-.2.2-.5.2-.7v-1.4z"
    />
  </svg>
);

const CommentIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z" />
  </svg>
);
