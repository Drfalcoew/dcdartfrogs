import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MemberChip } from './MemberChip';
import { ReportForm } from './ReportForm';
import { CardMenu } from './CardMenu';
import { PhotoGrid } from './PhotoGrid';
import { FeedActions } from './FeedActions';
import { CommentBubble, CommentComposer } from './CommentBubble';
import { MentionText } from './MentionText';
import { formatPrice, formatRelative, listingCategoryLabel } from '../../lib/community/format';
import { FeedItem, WallComment } from '../../lib/community/types';
import { CategoryChip } from './CategoryChip';

export type FeedCardProps = {
  item: FeedItem;
  userId?: string;
  liked: boolean;
  comments?: WallComment[];
  draft: string;
  canModerate: boolean;
  onLike?: () => void;
  onOpenComments?: () => void;
  onDraft?: (value: string) => void;
  onComment?: () => void;
  onDeletePost?: () => void;
  onDeleteComment?: (comment: WallComment) => void;
  crowned?: boolean;
  onOpenPhoto?: (photos: string[], index: number) => void;
  viewerName?: string;
  viewerAvatar?: string | null;
};

export const FeedCard: React.FC<FeedCardProps> = ({
  item,
  userId,
  liked,
  comments,
  draft,
  canModerate,
  onLike,
  onOpenComments,
  onDraft,
  onComment,
  onDeletePost,
  onDeleteComment,
  crowned,
  onOpenPhoto,
  viewerName,
  viewerAvatar,
}) => {
  if (item.kind === 'thread') {
    const thread = item.thread;
    return (
      <article className="wall-card">
        <div className="wall-card-head">
          <MemberChip profile={thread.author} meta={formatRelative(thread.created_at)} />
          {thread.category?.name ? <CategoryChip label={thread.category.name} tone={thread.category.slug} /> : null}
        </div>
        <h2>
          <Link to={`/forum/t/${thread.id}`}>{thread.title}</Link>
        </h2>
        <p className="wall-body">
          <MentionText text={thread.body} />
        </p>
        <PhotoGrid photos={thread.image_urls} onOpen={(index) => onOpenPhoto?.(thread.image_urls, index)} />
        <FeedActions
          kind="thread"
          targetId={thread.id}
          userId={userId}
          likeCount={thread.like_count}
          commentCount={thread.reply_count}
          liked={false}
          viewAllHref={`/forum/t/${thread.id}`}
          locked={thread.locked}
          onChanged={() => undefined}
        />
      </article>
    );
  }

  if (item.kind === 'listing') {
    const listing = item.listing;
    return (
      <article className="wall-card">
        <div className="wall-card-head">
          <MemberChip
            profile={listing.seller}
            meta={[formatRelative(listing.created_at), [listing.city, listing.state].filter(Boolean).join(', ')]
              .filter(Boolean)
              .join(' · ')}
          />
          <CategoryChip label={listingCategoryLabel(listing.category)} tone={listing.category} />
        </div>
        <h2>
          <Link to={`/marketplace/${listing.id}`}>{listing.title}</Link>
        </h2>
        <PhotoGrid photos={listing.photo_urls} onOpen={(index) => onOpenPhoto?.(listing.photo_urls, index)} />
        <div className="listing-meta">
          <p className="price-sm">{formatPrice(listing.price_cents)}</p>
          <p className="fine">
            {listing.city ? `${listing.city}, ` : ''}
            {listing.state}
          </p>
        </div>
        <p className="wall-body">
          <MentionText text={listing.description} />
        </p>
        <FeedActions
          kind="listing"
          targetId={listing.id}
          userId={userId}
          likeCount={listing.like_count ?? 0}
          commentCount={listing.comment_count ?? 0}
          liked={false}
          viewAllHref={`/marketplace/${listing.id}`}
          onChanged={() => undefined}
        />
      </article>
    );
  }

  const post = item.post;
  const showSummary = post.like_count > 0 || post.comment_count > 0;
  const canManagePost = Boolean(onDeletePost || userId);

  return (
    <article className="wall-card">
      <div className="wall-card-head">
        <div>
          <MemberChip
            profile={post.author}
            meta={formatRelative(post.created_at)}
            badge={crowned ? <span className="crown-badge">Frog of the Week</span> : null}
          />
          {post.category?.name ? <CategoryChip label={post.category.name} tone={post.category.slug} /> : null}
        </div>
        {canManagePost ? (
          <CardMenu>
            {onDeletePost ? (
              <button type="button" className="card-menu-item" onClick={onDeletePost}>
                Delete
              </button>
            ) : null}
            <ReportForm targetType="wall_post" targetId={post.id} trigger="menu" />
          </CardMenu>
        ) : null}
      </div>
      <p className="wall-body">
        <MentionText text={post.body} />
      </p>
      <PhotoGrid photos={post.image_urls} onOpen={(index) => onOpenPhoto?.(post.image_urls, index)} />
      {showSummary ? (
        <p className="wall-summary">
          {post.like_count > 0 ? <span>{post.like_count} {post.like_count === 1 ? 'like' : 'likes'}</span> : null}
          {post.comment_count > 0 ? (
            <span>
              {post.comment_count} {post.comment_count === 1 ? 'comment' : 'comments'}
            </span>
          ) : null}
        </p>
      ) : null}
      <div className="wall-actions">
        {onLike ? (
          <button type="button" className={liked ? 'wall-action wall-action-liked' : 'wall-action'} onClick={onLike}>
            <ThumbIcon />
            <span className="wall-action-word">Like</span>
            {post.like_count ? <span className="wall-action-count">{post.like_count}</span> : null}
          </button>
        ) : (
          <span className="wall-action wall-action-static">
            <ThumbIcon />
            <span className="wall-action-word">Like</span>
            {post.like_count ? <span className="wall-action-count">{post.like_count}</span> : null}
          </span>
        )}
        <button type="button" className="wall-action" onClick={onOpenComments}>
          <CommentIcon />
          <span className="wall-action-word">Comment</span>
          {post.comment_count ? <span className="wall-action-count">{post.comment_count}</span> : null}
        </button>
      </div>
      {comments ? (
        <WallCommentList
          comments={comments}
          userId={userId}
          canModerate={canModerate}
          draft={draft}
          viewerName={viewerName}
          viewerAvatar={viewerAvatar}
          onDeleteComment={onDeleteComment}
          onDraft={onDraft}
          onComment={onComment}
          onHide={onOpenComments}
        />
      ) : null}
    </article>
  );
};

const WallCommentList: React.FC<{
  comments: WallComment[];
  userId?: string;
  canModerate: boolean;
  draft: string;
  viewerName?: string;
  viewerAvatar?: string | null;
  onDeleteComment?: (comment: WallComment) => void;
  onDraft?: (value: string) => void;
  onComment?: () => void;
  onHide?: () => void;
}> = ({ comments, userId, canModerate, draft, viewerName, viewerAvatar, onDeleteComment, onDraft, onComment, onHide }) => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? comments : comments.slice(-2);
  const hidden = Math.max(0, comments.length - 2);

  return (
    <div className="wall-comments">
      {!showAll && hidden > 0 ? (
        <button type="button" className="comment-more" onClick={() => setShowAll(true)}>
          View {hidden} more comments
        </button>
      ) : null}
      {visible.map((comment) => (
        <CommentBubble
          key={comment.id}
          author={comment.author}
          body={comment.body}
          createdAt={comment.created_at}
          reportType={userId ? 'wall_comment' : undefined}
          reportId={comment.id}
          canManage={Boolean(userId && (userId === comment.author_id || canModerate))}
          onDelete={onDeleteComment ? () => onDeleteComment(comment) : undefined}
          onReply={() => onDraft?.(comment.author ? `@${comment.author.display_name} ` : '')}
        />
      ))}
      <button type="button" className="comment-more" onClick={onHide}>
        Hide comments
      </button>
      {userId ? (
        <CommentComposer
          avatarUrl={viewerAvatar}
          name={viewerName}
          value={draft}
          placeholder="Write a comment"
          onChange={(value) => onDraft?.(value)}
          onSubmit={() => onComment?.()}
        />
      ) : (
        <p className="fine">
          <Link to="/login">Sign in</Link> to comment.
        </p>
      )}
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
    <path
      fill="currentColor"
      d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z"
    />
  </svg>
);
