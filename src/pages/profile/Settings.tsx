import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { ImagePicker } from '../../components/community/ImagePicker';
import { showToast } from '../../components/community/Toast';
import { usStates } from '../../data/community';
import { updateOwnProfile } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { errorMessage } from '../../lib/community/errors';
import { needsOnboarding } from '../../lib/community/feed';
import { BIO_MAX, DISPLAY_NAME_MAX, profileFormHasErrors, validateProfileForm } from '../../lib/community/profileForm';
import { ownProfilePath } from '../../lib/community/profilePath';
import { consumeReturnTo } from '../../lib/community/returnTo';
import { normalizeUsername } from '../../lib/community/username';
import { useAuth } from '../../context/AuthContext';

export const Settings: React.FC = () => {
  const { user, profile, refreshProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const firstSetup = needsOnboarding(profile);
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [region, setRegion] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState<string[]>([]);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<ReturnType<typeof validateProfileForm>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!profile) {
      return;
    }
    setUsername(profile.username);
    setDisplayName(profile.display_name);
    setRegion(profile.region ?? '');
    setBio(profile.bio ?? '');
    setAvatar(profile.avatar_url ? [profile.avatar_url] : []);
    setEmailNotifications(profile.email_notifications !== false);
  }, [profile]);

  const publicPath = useMemo(() => ownProfilePath(profile), [profile]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro settings-page">
        <Seo title="Settings — Frog Trading Post" description="Edit your community profile." path="/settings" robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!user) {
    return (
      <Section className="page-intro settings-page">
        <Seo title="Settings — Frog Trading Post" description="Edit your community profile." path="/settings" robots="noindex,follow" />
        <h1>Sign in to edit your profile.</h1>
        <Link to="/login">Sign in</Link>
      </Section>
    );
  }

  const cancel = () => {
    navigate(publicPath);
  };

  const save = () => {
    const nextErrors = validateProfileForm({ username, displayName, bio });
    setFieldErrors(nextErrors);
    if (profileFormHasErrors(nextErrors)) {
      setError('');
      return;
    }
    setError('');
    setBusy(true);
    const completingSetup = needsOnboarding(profile);
    void updateOwnProfile(user.id, {
      username: normalizeUsername(username),
      display_name: displayName.trim(),
      region: region || null,
      bio: bio.trim() || null,
      avatar_url: avatar[0] ?? null,
      email_notifications: emailNotifications,
      ...(completingSetup ? { onboarded_at: new Date().toISOString() } : {}),
    })
      .then(() => refreshProfile())
      .then(() => {
        showToast('Profile saved.');
        if (completingSetup) {
          navigate(consumeReturnTo('/'));
          return;
        }
        navigate(ownProfilePath({ username: normalizeUsername(username) }));
      })
      .catch((err) => setError(errorMessage(err, 'Could not save that profile.')))
      .finally(() => setBusy(false));
  };

  return (
    <>
      <Seo title="Edit profile — Frog Trading Post" description="Edit your community profile." path="/settings" robots="noindex,follow" />
      <div className="profile-page settings-page">
        <div
          className="profile-cover"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(3, 7, 24, 0.08), rgba(3, 7, 24, 0.42)), url('/images/gallery_0.webp')",
          }}
        />
        <div className="profile-identity settings-identity">
          <p className="kicker">Profile</p>
          <h1 id="keeper-profile-title">{firstSetup ? 'Finish your keeper profile.' : 'Edit profile'}</h1>
          {firstSetup ? <p className="lede">Save this once and you will land on the community wall.</p> : null}
          {profile ? (
            <p className="profile-handle">
              Public page: <Link to={publicPath}>/u/{profile.username}</Link>
            </p>
          ) : (
            <p>Your profile is still being created. Refresh in a moment.</p>
          )}
        </div>

        <form
          className="form settings-form"
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <section className="settings-section" aria-labelledby="settings-about">
            <h2 id="settings-about">About</h2>
            <ImagePicker userId={user.id} bucket="avatars" maxFiles={1} urls={avatar} onChange={setAvatar} />
            <label>
              Username
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                aria-invalid={Boolean(fieldErrors.username)}
                aria-describedby={fieldErrors.username ? 'username-error' : undefined}
              />
              {fieldErrors.username ? (
                <span className="field-error" id="username-error">
                  {fieldErrors.username}
                </span>
              ) : null}
            </label>
            <label>
              Display name
              <input
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                maxLength={DISPLAY_NAME_MAX}
                aria-invalid={Boolean(fieldErrors.displayName)}
                aria-describedby={fieldErrors.displayName ? 'display-name-error' : undefined}
              />
              {fieldErrors.displayName ? (
                <span className="field-error" id="display-name-error">
                  {fieldErrors.displayName}
                </span>
              ) : null}
            </label>
            <label>
              Bio
              <textarea
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                rows={4}
                maxLength={BIO_MAX}
                aria-invalid={Boolean(fieldErrors.bio)}
                aria-describedby={fieldErrors.bio ? 'bio-error' : undefined}
              />
              {fieldErrors.bio ? (
                <span className="field-error" id="bio-error">
                  {fieldErrors.bio}
                </span>
              ) : null}
            </label>
          </section>

          <section className="settings-section" aria-labelledby="settings-location">
            <h2 id="settings-location">Location</h2>
            <label>
              State / region
              <select value={region} onChange={(event) => setRegion(event.target.value)}>
                <option value="">Not listed</option>
                {usStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </label>
          </section>

          <section className="settings-section" aria-labelledby="settings-notifications">
            <h2 id="settings-notifications">Notifications</h2>
            <label className="settings-toggle">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(event) => setEmailNotifications(event.target.checked)}
              />
              <span>
                Email me about replies and new messages
                <span className="fine">
                  Reply emails go out at most once every 3 hours. Message emails go out at most once per hour for each
                  conversation. Welcome mail is sent once when you join.
                </span>
              </span>
            </label>
          </section>

          {error ? <p className="form-error">{error}</p> : null}

          <div className="settings-save-bar">
            <button className="btn btn-secondary" type="button" onClick={cancel} disabled={busy}>
              Cancel
            </button>
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {busy ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>

        <div className="hero-actions settings-signout">
          <button type="button" className="btn btn-secondary" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </div>
    </>
  );
};
