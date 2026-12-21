import React, { useEffect } from 'react';

type LightboxProps = {
  src: string | null;
  alt?: string;
  onClose: () => void;
};

export const Lightbox: React.FC<LightboxProps> = ({ src, alt = '', onClose }) => {
  useEffect(() => {
    if (!src) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [src, onClose]);

  if (!src) {
    return null;
  }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo" onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close photo">
        ×
      </button>
      <img src={src} alt={alt} onClick={(event) => event.stopPropagation()} />
    </div>
  );
};
