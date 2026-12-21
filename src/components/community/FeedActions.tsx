import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  createListingComment,
  createPost,
  fetchLatestPosts,
  fetchLikedListingIds,
  fetchLikedThreadIds,
  fetchListingComments,
  fetchSavedListingIds,
  toggleListingLike,
  toggleListingSave,
  toggleThreadLike,
} from '../../lib/community/api';
import { formatRelative } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { ListingComment, Post } from '../../lib/community/types';
import { MemberChip } from './MemberChip';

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
  viewAllHref,
  locked,
  onChanged,
}) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<ListingComment[]>([]);
  const [error, setError] = useState('');
  const [localLiked, setLocalLiked] = useState(liked);
  const [localLikes, setLocalLikes] = useState(likeCount);
  const [localSaved, setLocalSaved] = useState(Boolean(saved));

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
      setPosts(await fetchLatestPosts(targetId, 2));
    } else {
      const rows = await fetchListingComments(targetId, 2);
      setComments(rows);
    }
  };

  const openComments = async () => {
    setOpen(true);
    try {
      await loadComments();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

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
              void action.then(onChanged).catch((err) => setError(errorMessage(err)));
            }}
          >
            Like{localLikes ? ` · ${localLikes}` : ''}
          </button>
        ) : (
          <span className="wall-action wall-action-static">Like{likeCount ? ` · ${likeCount}` : ''}</span>
        )}
        <button type="button" className="wall-action" onClick={() => void openComments()}>
          Comment{commentCount ? ` · ${commentCount}` : ''}
        </button>
        {kind === 'listing' && userId ? (
          <button
            type="button"
            className={localSaved ? 'wall-action wall-action-liked' : 'wall-action'}
            onClick={() => {
              const next = !localSaved;
              setLocalSaved(next);
              void toggleListingSave(targetId, userId, localSaved).catch((err) => setError(errorMessage(err)));
            }}
          >
            {localSaved ? 'Saved' : 'Save'}
          </button>
        ) : null}
      </div>
      {open ? (
        <div className="wall-comments">
          {kind === 'thread'
            ? posts.map((post) => (
                <div className="wall-comment" key={post.id}>
                  <MemberChip profile={post.author} />
                  <p className="fine">{formatRelative(post.created_at)}</p>
                  <p>{post.body}</p>
                </div>
              ))
            : comments.map((comment) => (
                <div className="wall-comment" key={comment.id}>
                  <MemberChip profile={comment.author} />
                  <p className="fine">{formatRelative(comment.created_at)}</p>
                  <p>{comment.body}</p>
                </div>
              ))}
          {commentCount > 2 ? (
            <p>
              <Link to={viewAllHref}>View all</Link>
            </p>
          ) : null}
          {locked ? (
            <p className="fine">This thread is locked.</p>
          ) : userId ? (
            <form
              className="wall-comment-form"
              onSubmit={(event) => {
                event.preventDefault();
                const body = draft.trim();
                const action =
                  kind === 'thread'
                    ? createPost({ threadId: targetId, authorId: userId, body, imageUrls: [] })
                    : createListingComment({ listingId: targetId, authorId: userId, body });
                void action
                  .then(async () => {
                    setDraft('');
                    await loadComments();
                    onChanged();
                  })
                  .catch((err) => setError(errorMessage(err, 'Could not post that comment.')));
              }}
            >
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={kind === 'listing' ? 'Ask a question' : 'Write a reply'}
                required
                maxLength={2000}
              />
              <button className="wall-comment-submit" type="submit">
                Comment
              </button>
            </form>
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
