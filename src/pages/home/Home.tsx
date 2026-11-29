// src/pages/Home/Home.tsx
import React from 'react';
import { Hero } from '../../components/home/Hero';
import { Featured } from '../../components/home/Featured';
import { FunnelStrip } from '../../components/home/FunnelStrip';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Featured />
      <FunnelStrip />
    </>
  );
};
