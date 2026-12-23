import React from 'react';
import { Link } from 'react-router-dom';
import { FrogMark } from './BrandMark';

export const HomeHero: React.FC = () => (
  <section className="home-hero" aria-labelledby="home-hero-title">
    <svg className="home-hero-art" viewBox="0 0 640 220" aria-hidden="true">
      <path d="M18 188c42-78 118-118 196-92-28 62-104 108-196 92z" fill="#1f7a4d" opacity="0.45" />
      <path d="M430 36c58 18 96 78 78 132-62-8-118-52-78-132z" fill="#2f9a62" opacity="0.38" />
      <path d="M250 210c36-70 118-96 176-54-22 48-92 78-176 54z" fill="#146b45" opacity="0.5" />
      <circle cx="512" cy="58" r="18" fill="#f0b429" opacity="0.28" />
      <circle cx="86" cy="42" r="10" fill="#3ee0a0" opacity="0.35" />
    </svg>
    <div className="home-hero-inner wrap">
      <FrogMark className="home-hero-mark" size={72} />
      <div>
        <p className="kicker">Frog Trading Post</p>
        <h1 id="home-hero-title">Trade frogs, reptiles and supplies.</h1>
        <p className="home-hero-sub">A free keeper community and marketplace, open to amphibians, inverts, and gear.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/login">
            Join free
          </Link>
          <Link className="btn btn-ghost" to="/marketplace">
            Browse marketplace
          </Link>
        </div>
      </div>
    </div>
  </section>
);
