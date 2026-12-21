import React, { useEffect, useRef, useState } from 'react';

type CardMenuProps = {
  children: React.ReactNode;
};

export const CardMenu: React.FC<CardMenuProps> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointer = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  return (
    <div className="card-menu" ref={root}>
      <button
        type="button"
        className="card-menu-toggle"
        aria-label="Post options"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        ···
      </button>
      {open ? <div className="card-menu-panel">{children}</div> : null}
    </div>
  );
};
