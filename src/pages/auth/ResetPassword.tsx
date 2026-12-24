import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { PasswordField } from '../../components/auth/PasswordField';
import { useAuth } from '../../context/AuthContext';
import { needsOnboarding } from '../../lib/community/feed';
import { consumeReturnTo } from '../../lib/community/returnTo';
import { authErrorMessage, passwordProblem } from '../../lib/community/authErrors';
import { supabase } from '../../lib/supabase';

export const ResetPassword: React.FC = () => {
  const { user, profile, loading, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!supabase) {
      return;
    }
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setReady(true);
      }
    });
    void supabase.auth.getSession().then(({ data: sessionData }) => {
      if (sessionData.session) {
        setReady(true);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!saved || !user || !profile) {
      return;
    }
    const next = consumeReturnTo('/');
    if (needsOnboarding(profile)) {
      navigate('/settings', { replace: true });
      return;
    }
    navigate(next === '/enter-frog' ? `/u/${profile.username}#frog-room` : next, { replace: true });
  }, [navigate, profile, saved, user]);

  return (
    <>
      <Seo
        title="Reset password — Frog Trading Post"
        description="Choose a new Frog Trading Post password."
        path="/reset-password"
        robots="noindex,follow"
      />
      <section className="auth-page">
        <div className="auth-card">
          <p className="kicker">Account</p>
          <h1>Set a new password.</h1>
          {!ready && !loading ? (
            <p>
              That reset link did not open a session. <Link to="/forgot-password">Request a new link</Link>.
            </p>
          ) : (
            <form
              className="form auth-form"
              onSubmit={(event) => {
                event.preventDefault();
                const problem = passwordProblem(password);
                if (problem) {
                  setError(problem);
                  return;
                }
                if (password !== confirm) {
                  setError('Those passwords do not match.');
                  return;
                }
                setBusy(true);
                setError('');
                void updatePassword(password)
                  .then(() => setSaved(true))
                  .catch((err) => setError(authErrorMessage(err, 'Could not save that password.')))
                  .finally(() => setBusy(false));
              }}
            >
              <PasswordField label="New password" value={password} autoComplete="new-password" onChange={setPassword} />
              <PasswordField label="Confirm password" value={confirm} autoComplete="new-password" onChange={setConfirm} />
              <button className="btn btn-primary" type="submit" disabled={busy || !ready}>
                {busy ? 'Saving…' : 'Save password'}
              </button>
            </form>
          )}
          {error ? <p className="form-error">{error}</p> : null}
        </div>
      </section>
    </>
  );
};
