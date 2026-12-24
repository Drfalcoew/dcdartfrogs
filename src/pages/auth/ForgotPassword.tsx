import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { useAuth } from '../../context/AuthContext';
import { authErrorMessage } from '../../lib/community/authErrors';

export const ForgotPassword: React.FC = () => {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  return (
    <>
      <Seo
        title="Forgot password — Frog Trading Post"
        description="Set or reset your Frog Trading Post password."
        path="/forgot-password"
        robots="noindex,follow"
      />
      <section className="auth-page">
        <div className="auth-card">
          <p className="kicker">Account</p>
          <h1>Forgot password?</h1>
          <p className="lede">We will email a link so you can set a new password. This also works if you used an email link before and never chose a password.</p>
          <form
            className="form auth-form"
            onSubmit={(event) => {
              event.preventDefault();
              setBusy(true);
              setError('');
              setNotice('');
              void requestPasswordReset(email.trim())
                .then(() => setNotice('Check your email for a password link.'))
                .catch((err) => setError(authErrorMessage(err, 'Could not send that reset email.')))
                .finally(() => setBusy(false));
            }}
          >
            <label>
              Email
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
            </label>
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {busy ? 'Sending…' : 'Email me a reset link'}
            </button>
          </form>
          {notice ? <p className="fine">{notice}</p> : null}
          {error ? <p className="form-error">{error}</p> : null}
          <p className="fine auth-terms">
            <Link to="/login">Back to sign in</Link>
          </p>
        </div>
      </section>
    </>
  );
};
