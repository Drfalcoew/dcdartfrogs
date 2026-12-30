import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { ImagePicker } from '../../components/community/ImagePicker';
import { usStates } from '../../data/community';
import { updateOwnProfile } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { errorMessage } from '../../lib/community/errors';
import { needsOnboarding } from '../../lib/community/feed';
import { consumeReturnTo } from '../../lib/community/returnTo';
import { normalizeUsername, usernameError } from '../../lib/community/username';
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
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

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

  return (
    <>
      <Seo title="Settings — Frog Trading Post" description="Edit your community profile." path="/settings" robots="noindex,follow" />
      <Section className="page-intro settings-page">
        <p className="kicker">Profile</p>
        <h1 id="keeper-profile-title">{firstSetup ? 'Finish your keeper profile.' : 'Your keeper profile.'}</h1>
        {firstSetup ? <p className="lede">Save this once and you will land on the community wall.</p> : null}
        {profile ? (
          <p>
            Public page: <Link to={`/u/${profile.username}`}>/u/{profile.username}</Link>
          </p>
        ) : (
          <p>Your profile is still being created. Refresh in a moment.</p>
        )}
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault();
            const problem = usernameError(username);
            if (problem) {
              setError(problem);
              return;
            }
            setError('');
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
                if (completingSetup) {
                  navigate(consumeReturnTo('/'));
                  return;
                }
                setNotice('Profile saved.');
              })
              .catch((err) => setError(errorMessage(err, 'Could not save that profile.')));
          }}
        >
          <label>
            Username
            <input value={username} onChange={(event) => setUsername(event.target.value)} required />
          </label>
          <label>
            Display name
            <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} required maxLength={60} />
          </label>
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
          <label>
            Bio
            <textarea value={bio} onChange={(event) => setBio(event.target.value)} rows={4} maxLength={600} />
          </label>
          <ImagePicker userId={user.id} bucket="avatars" maxFiles={1} urls={avatar} onChange={setAvatar} />
          <label className="settings-toggle">
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(event) => setEmailNotifications(event.target.checked)}
            />
            <span>
              Email me when someone replies to my posts
              <span className="fine">At most one reply email every 3 hours. Welcome mail is sent once when you join.</span>
            </span>
          </label>
          {notice ? <p className="fine">{notice}</p> : null}
          {error ? <p className="form-error">{error}</p> : null}
          <button className="btn btn-primary" type="submit">
            Save profile
          </button>
        </form>
        <div className="hero-actions">
          <button type="button" className="btn btn-secondary" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </Section>
    </>
  );
};
