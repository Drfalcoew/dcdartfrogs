import React from 'react';

type PhotoGridProps = {
  photos: string[];
  onOpen: (index: number) => void;
};

export const PhotoGrid: React.FC<PhotoGridProps> = ({ photos, onOpen }) => {
  if (!photos.length) {
    return null;
  }

  const visible = photos.slice(0, photos.length > 4 ? 4 : photos.length);
  const extra = photos.length > 4 ? photos.length - 4 : 0;
  const layout = photos.length === 1 ? 'one' : photos.length === 2 ? 'two' : photos.length === 3 ? 'three' : 'many';

  return (
    <div className={`photo-mosaic photo-mosaic-${layout}`}>
      {visible.map((url, index) => (
        <button type="button" className="photo-mosaic-tile" key={`${url}-${index}`} onClick={() => onOpen(index)}>
          <img src={url} alt="" loading="lazy" />
          {extra > 0 && index === 3 ? <span className="photo-mosaic-more">+{extra}</span> : null}
        </button>
      ))}
    </div>
  );
};
