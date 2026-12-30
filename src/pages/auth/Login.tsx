import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { consumeReturnTo, rememberReturnTo } from '../../lib/community/returnTo';
import { Seo } from '../../components/seo/Seo';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { PasswordField } from '../../components/auth/PasswordField';
import { useAuth } from '../../context/AuthContext';
import { needsOnboarding } from '../../lib/community/feed';
import { authErrorMessage, passwordProblem } from '../../lib/community/authErrors';

type AuthMode = 'signin' | 'signup';

export const Login: React.FC = () => {
  const { configured, user, profile, loading, signInWithPassword, signUpWithPassword } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const next = params.get('next');
    if (next) {
      rememberReturnTo(next);
    }
    if (params.get('mode') === 'signup') {
      setMode('signup');
    }
  }, [params]);

  useEffect(() => {
    if (!user || loading) {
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
  }, [loading, navigate, profile, user]);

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
          <h1>{profile ? 'You are signed in.' : 'Setting up your account…'}</h1>
          {profile ? (
            <p>
              <Link to={profile ? `/u/${profile.username}` : '/settings'}>View your profile</Link> or{' '}
              <Link to="/">go home</Link>.
            </p>
          ) : null}
        </div>
      </section>
    );
  }

  const submit = () => {
    setError('');
    setNotice('');
    const trimmed = email.trim();
    if (mode === 'signup') {
      const problem = passwordProblem(password);
      if (problem) {
        setError(problem);
        return;
      }
      if (password !== confirm) {
        setError('Those passwords do not match.');
        return;
      }
    }
    setBusy(true);
    const action =
      mode === 'signup'
        ? signUpWithPassword(trimmed, password).then((result) => {
            if (result.needsEmailConfirm) {
              setNotice('Check your email to finish creating your account.');
            }
          })
        : signInWithPassword(trimmed, password);
    void action
      .catch((err) =>
        setError(authErrorMessage(err, mode === 'signup' ? 'Could not create that account.' : 'Could not sign in.')),
      )
      .finally(() => setBusy(false));
  };

  return (
    <>
      <Seo
        title="Sign in — Frog Trading Post"
        description="Join the Frog Trading Post community with email and a password. Messaging is free."
        path="/login"
        robots="noindex,follow"
      />
      <section className="auth-page">
        <div className="auth-card">
          <p className="kicker">Account</p>
          <h1>{mode === 'signup' ? 'Create an account.' : 'Join the community.'}</h1>
          <p className="lede">Free accounts. Free messages. No paid inbox.</p>
          <div className="auth-tabs" role="tablist" aria-label="Account">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              className={mode === 'signin' ? 'auth-tab auth-tab-active' : 'auth-tab'}
              onClick={() => {
                setMode('signin');
                setError('');
                setNotice('');
              }}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={mode === 'signup' ? 'auth-tab auth-tab-active' : 'auth-tab'}
              onClick={() => {
                setMode('signup');
                setError('');
                setNotice('');
              }}
            >
              Create account
            </button>
          </div>
          <form
            className="form auth-form"
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
          >
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
              />
            </label>
            <PasswordField
              label="Password"
              value={password}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              onChange={setPassword}
            />
            {mode === 'signup' ? (
              <PasswordField label="Confirm password" value={confirm} autoComplete="new-password" onChange={setConfirm} />
            ) : null}
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {busy ? (mode === 'signup' ? 'Creating account…' : 'Signing in…') : mode === 'signup' ? 'Create account' : 'Sign in'}
            </button>
          </form>
          {mode === 'signin' ? (
            <>
              <p className="fine auth-forgot">
                <Link to="/forgot-password">Forgot password?</Link>
              </p>
              <p className="fine">Used an email link before? Tap Forgot password to set one.</p>
            </>
          ) : (
            <p className="fine">After you join, you will pick a username the same way as before.</p>
          )}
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
