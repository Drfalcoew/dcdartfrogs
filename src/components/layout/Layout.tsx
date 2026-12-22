import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BottomNav } from './BottomNav';
import { ToastHost } from '../community/Toast';
import { FeedPagingProvider, useFeedPagingState } from '../../context/FeedPagingContext';

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutFrame: React.FC<LayoutProps> = ({ children }) => {
  const paging = useFeedPagingState();
  return (
    <div className="app">
      <Navbar />
      <main id="main" className="app-main">
        {children}
      </main>
      {paging ? null : <Footer />}
      <BottomNav />
      <ToastHost />
    </div>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <FeedPagingProvider>
      <LayoutFrame>{children}</LayoutFrame>
    </FeedPagingProvider>
  );
};
