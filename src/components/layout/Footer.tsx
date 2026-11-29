// src/components/layout/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {year} DCDartFrogs. All rights reserved.</p>
        <div className="footer-links">
          <Link to="/care">Care Guide</Link>
          <Link to="/business">Start Breeding</Link>
        </div>
      </div>
    </footer>
  );
};
