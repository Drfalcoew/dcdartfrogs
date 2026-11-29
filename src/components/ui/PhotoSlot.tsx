import React from 'react';

type PhotoSlotProps = {
  label: string;
  detail: string;
};

export const PhotoSlot: React.FC<PhotoSlotProps> = ({ label, detail }) => {
  return (
    <div className="photo-slot" role="img" aria-label={`${label}. ${detail}`}>
      <p className="photo-slot-kicker">Photo needed</p>
      <strong>{label}</strong>
      <p>{detail}</p>
    </div>
  );
};
