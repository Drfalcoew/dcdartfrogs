import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BottomNav } from './BottomNav';
import { ToastHost } from '../community/Toast';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="app">
      <Navbar />
      <main id="main" className="app-main">
        {children}
      </main>
      <Footer />
      <BottomNav />
      <ToastHost />
    </div>
  );
};
