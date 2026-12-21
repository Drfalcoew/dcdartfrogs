import React, { useEffect, useRef } from 'react';

type LightboxProps = {
  src?: string | null;
  photos?: string[];
  index?: number;
  alt?: string;
  onClose: () => void;
  onIndex?: (index: number) => void;
};

export const Lightbox: React.FC<LightboxProps> = ({
  src = null,
  photos,
  index = 0,
  alt = '',
  onClose,
  onIndex,
}) => {
  const gallery = photos?.length ? photos : src ? [src] : [];
  const current = gallery[index] ?? gallery[0];
  const startX = useRef<number | null>(null);

  useEffect(() => {
    if (!current) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
      if (event.key === 'ArrowRight' && gallery.length > 1) {
        onIndex?.((index + 1) % gallery.length);
      }
      if (event.key === 'ArrowLeft' && gallery.length > 1) {
        onIndex?.((index - 1 + gallery.length) % gallery.length);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [current, gallery.length, index, onClose, onIndex]);

  if (!current) {
    return null;
  }

  const go = (next: number) => onIndex?.((next + gallery.length) % gallery.length);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo"
      onClick={onClose}
      onTouchStart={(event) => {
        startX.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (startX.current === null || gallery.length < 2) {
          return;
        }
        const delta = event.changedTouches[0].clientX - startX.current;
        startX.current = null;
        if (delta < -40) {
          go(index + 1);
        } else if (delta > 40) {
          go(index - 1);
        }
      }}
    >
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close photo">
        ×
      </button>
      {gallery.length > 1 ? (
        <p className="lightbox-count">
          {index + 1}/{gallery.length}
        </p>
      ) : null}
      {gallery.length > 1 ? (
        <button
          type="button"
          className="lightbox-nav lightbox-prev"
          aria-label="Previous photo"
          onClick={(event) => {
            event.stopPropagation();
            go(index - 1);
          }}
        >
          ‹
        </button>
      ) : null}
      <img src={current} alt={alt} onClick={(event) => event.stopPropagation()} />
      {gallery.length > 1 ? (
        <button
          type="button"
          className="lightbox-nav lightbox-next"
          aria-label="Next photo"
          onClick={(event) => {
            event.stopPropagation();
            go(index + 1);
          }}
        >
          ›
        </button>
      ) : null}
    </div>
  );
};
