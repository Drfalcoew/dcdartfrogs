// src/routes/Router.tsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Home } from '../pages/home/Home';
import { Guides } from '../pages/guides/Guides';
import { GuidePage } from '../pages/guides/GuidePage';
// import { Shop } from '../pages/shop/Shop';
import { ConversionKits } from '../pages/shop/ConversionKits';
import { Builds } from '../pages/shop/Builds';
import { FruitFlyTools } from '../pages/shop/FruitFlyTools';
import { VivariumAccessories } from '../pages/shop/VivariumAccessories';
import { Gallery } from '../pages/media/Gallery';
import { About } from '../pages/about/About';
import { Contact } from '../pages/contact/Contact';
import { useScrollToTop } from '../hooks/useScrollToTop';
import Analytics from '../components/Analytics';


const AppRoutes: React.FC = () => {
  // now this is INSIDE the router context
  useScrollToTop();

  return (
    <Layout>
      <Analytics />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<GuidePage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/conversion-kits" element={<ConversionKits />} />
        <Route path="/fruit-fly-tools" element={<FruitFlyTools />} />
        <Route path="/vivarium-accessories" element={<VivariumAccessories />} />
        <Route path="/builds" element={<Builds />} />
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
