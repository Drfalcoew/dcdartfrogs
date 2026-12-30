import React from 'react';
import { formatRelative } from '../../lib/community/format';
import { COMMENT_MAX_LENGTH } from '../../lib/community/limits';
import { Profile } from '../../lib/community/types';
import { CardMenu } from './CardMenu';
import { MemberChip } from './MemberChip';
import { ReportForm } from './ReportForm';
import { MentionField } from './MentionField';
import { MentionText } from './MentionText';
import { StaffBadge } from './StaffBadge';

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
          <strong>
            {author?.display_name ?? 'Member'}
            <StaffBadge profile={author} />
          </strong>
          <p>
            <MentionText text={body} />
          </p>
          {reportType && reportId ? (
            <div className="comment-menu">
              <CardMenu>
                {canManage && onDelete ? (
                  <button
                    type="button"
                    className="card-menu-item"
                    onClick={() => {
                      if (window.confirm('Delete this comment?')) {
                        onDelete();
                      }
                    }}
                  >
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
  busy?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}> = ({ avatarUrl, name = 'You', value, placeholder, busy, onChange, onSubmit }) => {
  const canSend = Boolean(value.trim()) && value.length <= COMMENT_MAX_LENGTH && !busy;
  return (
    <form
      className="comment-composer"
      onSubmit={(event) => {
        event.preventDefault();
        if (canSend) {
          onSubmit();
        }
      }}
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt="" width={32} height={32} />
      ) : (
        <span className="member-avatar-fallback" aria-hidden="true">
          {name.slice(0, 1).toUpperCase()}
        </span>
      )}
      <div className="comment-composer-main">
        <div className="comment-pill">
          <MentionField
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            maxLength={COMMENT_MAX_LENGTH}
            enterKeyHint="send"
          />
          <button type="submit" className="comment-send" aria-label="Send comment" disabled={!canSend}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d="M3.4 20.6 21 12 3.4 3.4l.1 6.7L15 12 3.5 13.9z" />
            </svg>
          </button>
        </div>
        <span className="char-count" aria-live="polite">
          {value.length}/{COMMENT_MAX_LENGTH}
        </span>
      </div>
    </form>
  );
};
