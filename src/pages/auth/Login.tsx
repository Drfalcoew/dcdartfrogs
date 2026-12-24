import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { consumeReturnTo, rememberReturnTo } from '../../lib/community/returnTo';
import { Seo } from '../../components/seo/Seo';
import { OpeningSoon } from '../../components/community/OpeningSoon';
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
      <section className="auth-page">
        <div className="auth-card">
          <Seo title="Sign in — Frog Trading Post" description="Sign in to the Frog Trading Post community." path="/login" robots="noindex,follow" />
          <OpeningSoon />
        </div>
      </section>
    );
  }

  if (user) {
    return (
      <section className="auth-page">
        <div className="auth-card">
          <Seo title="Signed in — Frog Trading Post" description="You are signed in." path="/login" robots="noindex,follow" />
          <p className="kicker">Account</p>
          <h1>You are signed in.</h1>
          <p>
            <Link to="/settings">Edit your profile</Link> or <Link to="/">go home</Link>.
          </p>
        </div>
      </section>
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
      <section className="auth-page">
        <div className="auth-card">
          <p className="kicker">Account</p>
          <h1>Join the community.</h1>
          <p className="lede">Free accounts. Free messages. No paid inbox.</p>
          <form
            className="form auth-form"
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
          <p className="auth-or">
            <span>or</span>
          </p>
          <button
            type="button"
            className="btn btn-secondary auth-google"
            onClick={() => {
              setError('');
              void signInWithGoogle().catch((err) => setError(errorMessage(err, 'Google sign-in failed.')));
            }}
          >
            Continue with Google
          </button>
          {notice ? <p className="fine">{notice}</p> : null}
          {error ? <p className="form-error">{error}</p> : null}
          <p className="fine auth-terms">
            By joining you agree to the <Link to="/terms">terms</Link> and{' '}
            <Link to="/guidelines">community guidelines</Link>.
          </p>
        </div>
      </section>
    </>
  );
};
