import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { useAuth } from '../../context/AuthContext';

export const AuthCallback: React.FC = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/settings', { replace: true });
    }
  }, [loading, user, navigate]);

  return (
    <Section className="page-intro">
      <Seo title="Signing in — DC Dart Frogs" description="Finishing sign-in." path="/auth/callback" robots="noindex,follow" />
      <h1>Finishing sign-in…</h1>
      {!loading && !user ? (
        <p>
          That sign-in link did not complete. <Link to="/login">Try again</Link>.
        </p>
      ) : null}
    </Section>
  );
};
