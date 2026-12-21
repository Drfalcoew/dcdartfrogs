import React, { useEffect, useState } from 'react';

type Listener = (message: string) => void;

let listener: Listener | null = null;

export const showToast = (message: string): void => {
  listener?.(message);
};

export const ToastHost: React.FC = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    listener = (next) => {
      setMessage(next);
      window.setTimeout(() => setMessage(''), 4200);
    };
    return () => {
      listener = null;
    };
  }, []);

  if (!message) {
    return null;
  }

  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
};
