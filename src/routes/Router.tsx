import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Home } from '../pages/home/Home';
import { Guides } from '../pages/guides/Guides';
import { GuidePage } from '../pages/guides/GuidePage';
import { Shop } from '../pages/shop/Shop';
import { KitPage } from '../pages/shop/KitPage';
import { Gallery } from '../pages/media/Gallery';
import { About } from '../pages/about/About';
import { Contact } from '../pages/contact/Contact';
import { ThankYou } from '../pages/ThankYou';
import { NotFound } from '../pages/NotFound';
import { useScrollToTop } from '../hooks/useScrollToTop';
import Analytics from '../components/Analytics';
import { getKit } from '../data/site';

const AppRoutes: React.FC = () => {
  useScrollToTop();

  return (
    <Layout>
      <Analytics />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/10-gallon" element={<KitPage kit={getKit('10')} />} />
        <Route path="/20-gallon" element={<KitPage kit={getKit('20')} />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/fruit-fly-cultures" element={<Navigate to="/guides" replace />} />
        <Route path="/guides/:slug" element={<GuidePage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/conversion-kits" element={<Navigate to="/10-gallon" replace />} />
        <Route path="/shop/conversion-kits" element={<Navigate to="/10-gallon" replace />} />
        <Route path="/fruit-fly-tools" element={<Navigate to="/" replace />} />
        <Route path="/shop/fruit-fly-tools" element={<Navigate to="/" replace />} />
        <Route path="/vivarium-accessories" element={<Navigate to="/" replace />} />
        <Route path="/builds" element={<Navigate to="/" replace />} />
        <Route path="/care" element={<Navigate to="/guides" replace />} />
        <Route path="/business" element={<Navigate to="/about" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

export const Router: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};
