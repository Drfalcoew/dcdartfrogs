import React from 'react';
import { formatRelative } from '../../lib/community/format';
import { Profile } from '../../lib/community/types';
import { CardMenu } from './CardMenu';
import { MemberChip } from './MemberChip';
import { ReportForm } from './ReportForm';

type CommentBubbleProps = {
  author?: Profile | null;
  body: string;
  createdAt: string;
  reportType?: 'wall_comment' | 'listing_comment' | 'post';
  reportId?: string;
  canManage?: boolean;
  onDelete?: () => void;
  onReply?: () => void;
};

export const CommentBubble: React.FC<CommentBubbleProps> = ({
  author,
  body,
  createdAt,
  reportType,
  reportId,
  canManage,
  onDelete,
  onReply,
}) => {
  return (
    <div className="comment-row">
      <MemberChip profile={author} size="sm" avatarOnly />
      <div className="comment-main">
        <div className="comment-bubble">
          <strong>{author?.display_name ?? 'Member'}</strong>
          <p>{body}</p>
          {reportType && reportId ? (
            <div className="comment-menu">
              <CardMenu>
                {canManage && onDelete ? (
                  <button type="button" className="card-menu-item" onClick={onDelete}>
                    Delete
                  </button>
                ) : null}
                <ReportForm targetType={reportType} targetId={reportId} trigger="menu" />
              </CardMenu>
            </div>
          ) : null}
        </div>
        <div className="comment-meta">
          <span>{formatRelative(createdAt)}</span>
          {onReply ? (
            <button type="button" className="comment-meta-btn" onClick={onReply}>
              Reply
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export const CommentComposer: React.FC<{
  avatarUrl?: string | null;
  name?: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}> = ({ avatarUrl, name = 'You', value, placeholder, onChange, onSubmit }) => {
  return (
    <form
      className="comment-composer"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt="" width={32} height={32} />
      ) : (
        <span className="member-avatar-fallback" aria-hidden="true">
          {name.slice(0, 1).toUpperCase()}
        </span>
      )}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={2000}
        required
      />
    </form>
  );
};
