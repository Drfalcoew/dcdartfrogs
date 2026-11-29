// src/components/layout/Layout.tsx
import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="app">
      <Navbar />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  );
};
