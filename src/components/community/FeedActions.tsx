import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  createListingComment,
  createPost,
  fetchLikedListingIds,
  fetchLikedThreadIds,
  fetchListingComments,
  fetchPosts,
  fetchSavedListingIds,
  toggleListingLike,
  toggleListingSave,
  toggleThreadLike,
} from '../../lib/community/api';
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
  onChanged,
}: FeedActionsProps) => {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const goSignIn = () => navigate(loginHref());
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [draft, setDraft] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<ListingComment[]>([]);
  const [error, setError] = useState('');
  const [localLiked, setLocalLiked] = useState(liked);
  const [localLikes, setLocalLikes] = useState(likeCount);
  const [localSaved, setLocalSaved] = useState(Boolean(saved));
  const [posting, setPosting] = useState(false);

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
      {likeCount > 0 || commentCount > 0 ? (
        <p className="wall-summary">
          {localLikes > 0 ? <span>{localLikes} {localLikes === 1 ? 'like' : 'likes'}</span> : null}
          {commentCount > 0 ? (
            <span>
              {commentCount} {commentCount === 1 ? 'comment' : 'comments'}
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
            Like{localLikes ? ` · ${localLikes}` : ''}
          </button>
        ) : (
          <button type="button" className="wall-action" onClick={goSignIn}>
            Like{likeCount ? ` · ${likeCount}` : ''}
          </button>
        )}
        <button type="button" className="wall-action" onClick={() => void toggleComments()}>
          Comment{commentCount ? ` · ${commentCount}` : ''}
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
            {localSaved ? 'Saved' : 'Save'}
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
