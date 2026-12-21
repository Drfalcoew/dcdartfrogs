import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export type ChipItem = {
  key: string;
  label: string;
  to: string;
  active?: boolean;
};

export const ChipBar: React.FC<{ items: ChipItem[]; label: string }> = ({ items, label }) => {
  const scroller = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState({ left: false, right: false });

  const update = () => {
    const node = scroller.current;
    if (!node) {
      return;
    }
    setOverflow({
      left: node.scrollLeft > 4,
      right: node.scrollLeft + node.clientWidth < node.scrollWidth - 4,
    });
  };

  useEffect(() => {
    update();
    const node = scroller.current;
    if (!node) {
      return;
    }
    node.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return;
      }
      dragging = true;
      startX = event.clientX;
      startScroll = node.scrollLeft;
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) {
        return;
      }
      node.scrollLeft = startScroll - (event.clientX - startX);
    };
    const onUp = () => {
      dragging = false;
    };
    node.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    return () => {
      node.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      node.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [items.length]);

  const scrollBy = (direction: number) => {
    scroller.current?.scrollBy({ left: direction * 180, behavior: 'smooth' });
  };

  return (
    <div className={`chip-shell${overflow.left ? ' chip-shell-left' : ''}${overflow.right ? ' chip-shell-right' : ''}`}>
      {overflow.left ? (
        <button type="button" className="chip-arrow chip-arrow-left" aria-label="Scroll filters left" onClick={() => scrollBy(-1)}>
          ‹
        </button>
      ) : null}
      <div className="chip-bar" ref={scroller} role="tablist" aria-label={label}>
        {items.map((item) => (
          <Link key={item.key} className={item.active ? 'chip chip-active' : 'chip'} to={item.to}>
            {item.label}
          </Link>
        ))}
      </div>
      {overflow.right ? (
        <button type="button" className="chip-arrow chip-arrow-right" aria-label="Scroll filters right" onClick={() => scrollBy(1)}>
          ›
        </button>
      ) : null}
    </div>
  );
};
