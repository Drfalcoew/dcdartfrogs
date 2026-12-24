import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { needsOnboarding } from '../../lib/community/feed';
import { consumeReturnTo } from '../../lib/community/returnTo';
import { useAuth } from '../../context/AuthContext';

export const AuthCallback: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading || !user) {
      return;
    }
    if (!profile) {
      return;
    }
    const next = consumeReturnTo('/');
    if (needsOnboarding(profile)) {
      navigate('/settings', { replace: true });
      return;
    }
    navigate(next === '/enter-frog' ? `/u/${profile.username}#frog-room` : next, { replace: true });
  }, [loading, user, profile, navigate]);

  return (
    <section className="auth-page">
      <div className="auth-card">
        <Seo title="Signing in — Frog Trading Post" description="Finishing sign-in." path="/auth/callback" robots="noindex,follow" />
        <p className="kicker">Account</p>
        <h1>Finishing sign-in…</h1>
        {!loading && !user ? (
          <p>
            That sign-in link did not complete. <Link to="/login">Try again</Link>.
          </p>
        ) : null}
      </div>
    </section>
  );
};
