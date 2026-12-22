import React from 'react';
import { MessengerShell } from '../../components/messages/MessengerShell';

export const Inbox: React.FC = () => {
  return (
    <MessengerShell>
      <div className="messenger-placeholder">
        <h2>Your messages</h2>
        <p>Pick a conversation, or message someone from their profile.</p>
      </div>
    </MessengerShell>
  );
};
