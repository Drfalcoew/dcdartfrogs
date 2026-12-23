import React from 'react';

const toneFor = (value: string): string => {
  const key = value.toLowerCase();
  if (key.includes('reptile')) return 'cat-reptiles';
  if (key.includes('invert')) return 'cat-inverts';
  if (key.includes('amphib')) return 'cat-amphibians';
  if (key.includes('suppl') || key.includes('plant') || key.includes('feeder')) return 'cat-supplies';
  if (key.includes('species') || key.includes('morph')) return 'cat-species';
  if (key.includes('vivarium') || key.includes('build')) return 'cat-vivarium';
  if (key.includes('health')) return 'cat-health';
  if (key.includes('show')) return 'cat-show';
  if (key.includes('event')) return 'cat-events';
  if (key.includes('sale') || key.includes('frog')) return 'cat-frogs';
  if (key.includes('general')) return 'cat-general';
  return 'cat-other';
};

export const CategoryChip: React.FC<{ label: string; tone?: string }> = ({ label, tone }) => (
  <span className={`cat-chip ${toneFor(tone ?? label)}`}>{label}</span>
);
