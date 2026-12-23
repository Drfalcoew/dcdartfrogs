import React from 'react';
import { FrogMark } from '../layout/BrandMark';

type EmptyStateProps = {
  title: string;
  body?: string;
  children?: React.ReactNode;
};

export const EmptyState: React.FC<EmptyStateProps> = ({ title, body, children }) => (
  <div className="empty-state empty-state-rich">
    <span className="empty-art" aria-hidden="true">
      <FrogMark size={42} />
    </span>
    <p className="empty-title">{title}</p>
    {body ? <p className="empty-copy">{body}</p> : null}
    {children}
  </div>
);
