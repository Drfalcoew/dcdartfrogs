import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { consumeReturnTo, rememberReturnTo } from '../../lib/community/returnTo';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { BrandMark } from '../../components/layout/BrandMark';
import { useAuth } from '../../context/AuthContext';
import { errorMessage } from '../../lib/community/errors';

export const Login: React.FC = () => {
  const { configured, user, signInWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const next = params.get('next');
    if (next) {
      rememberReturnTo(next);
    }
    if (user) {
      navigate(consumeReturnTo('/'), { replace: true });
    }
  }, [navigate, params, user]);

  if (!configured) {
    return (
      <Section className="page-intro">
        <Seo title="Sign in — Frog Trading Post" description="Sign in to the Frog Trading Post community." path="/login" robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (user) {
    return (
      <Section className="page-intro">
        <Seo title="Signed in — Frog Trading Post" description="You are signed in." path="/login" robots="noindex,follow" />
        <h1>You are signed in.</h1>
        <p>
          <Link to="/settings">Edit your profile</Link> or <Link to="/">go home</Link>.
        </p>
      </Section>
    );
  }

  return (
    <>
      <Seo
        title="Sign in — Frog Trading Post"
        description="Join the Frog Trading Post community with a magic link or Google. Messaging is free."
        path="/login"
        robots="noindex,follow"
      />
      <Section className="page-intro">
        <p className="kicker">Account</p>
        <p className="login-brand">
          <BrandMark />
        </p>
        <h1>Join the community.</h1>
        <p className="lede">Free accounts. Free messages. No paid inbox.</p>
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault();
            setBusy(true);
            setError('');
            void signInWithEmail(email.trim())
              .then(() => setNotice('Check your email for a sign-in link.'))
              .catch((err) => setError(errorMessage(err, 'Could not send that link.')))
              .finally(() => setBusy(false));
          }}
        >
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
          </label>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            Email me a sign-in link
          </button>
        </form>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setError('');
              void signInWithGoogle().catch((err) => setError(errorMessage(err, 'Google sign-in failed.')));
            }}
          >
            Continue with Google
          </button>
        </div>
        {notice ? <p className="fine">{notice}</p> : null}
        {error ? <p className="form-error">{error}</p> : null}
        <p className="fine">
          By joining you agree to the <Link to="/terms">terms</Link> and{' '}
          <Link to="/guidelines">community guidelines</Link>.
        </p>
      </Section>
    </>
  );
};
