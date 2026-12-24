import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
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
import { SpeciesIndex } from '../pages/species/SpeciesIndex';
import { SpeciesPage } from '../pages/species/SpeciesPage';
import { Community } from '../pages/community/Community';
import { Privacy } from '../pages/privacy/Privacy';
import { ThreadPage } from '../pages/forum/ThreadPage';
import { NewListing } from '../pages/marketplace/NewListing';
import { ListingPage } from '../pages/marketplace/ListingPage';
import { Marketplace } from '../pages/marketplace/Marketplace';
import { Login } from '../pages/auth/Login';
import { AuthCallback } from '../pages/auth/AuthCallback';
import { ForgotPassword } from '../pages/auth/ForgotPassword';
import { ResetPassword } from '../pages/auth/ResetPassword';
import { Settings } from '../pages/profile/Settings';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { Inbox } from '../pages/messages/Inbox';
import { ConversationPage } from '../pages/messages/ConversationPage';
import { ModQueue } from '../pages/mod/ModQueue';
import { Guidelines } from '../pages/legal/Guidelines';
import { MarketplaceRules } from '../pages/legal/MarketplaceRules';
import { Terms } from '../pages/legal/Terms';
import { useScrollToTop } from '../hooks/useScrollToTop';
import Analytics from '../components/Analytics';
import { getKit } from '../data/site';
import { kitPath, shopListingPath } from '../data/paths';

const ForumCategoryRedirect: React.FC = () => {
  const { slug = '' } = useParams();
  return <Navigate to={slug ? `/?c=${slug}` : '/'} replace />;
};

const AppRoutes: React.FC = () => {
  useScrollToTop();

  return (
    <Layout>
      <Analytics />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/forum" element={<Navigate to="/" replace />} />
        <Route path="/forum/new" element={<Navigate to="/" replace />} />
        <Route path="/forum/c/:slug" element={<ForumCategoryRedirect />} />
        <Route path="/forum/t/:threadId" element={<ThreadPage />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/marketplace/new" element={<NewListing />} />
        <Route path="/marketplace/:listingId" element={<ListingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/messages" element={<Inbox />} />
        <Route path="/messages/:conversationId" element={<ConversationPage />} />
        <Route path="/u/:username" element={<ProfilePage />} />
        <Route path="/mod" element={<ModQueue />} />
        <Route path="/guidelines" element={<Guidelines />} />
        <Route path="/marketplace-rules" element={<MarketplaceRules />} />
        <Route path="/terms" element={<Terms />} />
        <Route path={shopListingPath} element={<Shop />} />
        <Route path={kitPath('10-gallon')} element={<KitPage kit={getKit('10')} />} />
        <Route path={kitPath('20-gallon')} element={<KitPage kit={getKit('20')} />} />
        <Route path="/10-gallon" element={<Navigate to={kitPath('10-gallon')} replace />} />
        <Route path="/20-gallon" element={<Navigate to={kitPath('20-gallon')} replace />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<GuidePage />} />
        <Route path="/species" element={<SpeciesIndex />} />
        <Route path="/species/:slug" element={<SpeciesPage />} />
        <Route path="/community" element={<Community />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/conversion-kits" element={<Navigate to={kitPath('10-gallon')} replace />} />
        <Route path="/shop/conversion-kits" element={<Navigate to={kitPath('10-gallon')} replace />} />
        <Route path="/fruit-fly-tools" element={<Navigate to={shopListingPath} replace />} />
        <Route path="/shop/fruit-fly-tools" element={<Navigate to={shopListingPath} replace />} />
        <Route path="/vivarium-accessories" element={<Navigate to={shopListingPath} replace />} />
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
