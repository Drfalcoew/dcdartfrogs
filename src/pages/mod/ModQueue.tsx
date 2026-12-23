import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { fetchOpenReports, resolveReport } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { isModeratorRole } from '../../lib/community/username';
import { Report } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

const targetHref = (report: Report): string => {
  switch (report.target_type) {
    case 'thread':
      return `/forum/t/${report.target_id}`;
    case 'listing':
      return `/marketplace/${report.target_id}`;
    case 'wall_post':
    case 'wall_comment':
    case 'frog':
    case 'vivarium':
    case 'fotw_entry':
      return '/';
    case 'user':
      return `/mod`;
    default:
      return '/mod';
  }
};

export const ModQueue: React.FC = () => {
  const { user, profile } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [error, setError] = useState('');

  const reload = () =>
    fetchOpenReports()
      .then(setReports)
      .catch((err) => setError(errorMessage(err)));

  useEffect(() => {
    if (!isCommunityConfigured || !isModeratorRole(profile?.role)) {
      return;
    }
    void reload();
  }, [profile?.role]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="Moderation — Frog Trading Post" description="Moderator queue." path="/mod" robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!user || !isModeratorRole(profile?.role)) {
    return (
      <Section className="page-intro">
        <Seo title="Moderation — Frog Trading Post" description="Moderator queue." path="/mod" robots="noindex,follow" />
        <h1>Moderator tools are for staff.</h1>
        <Link to="/">Home</Link>
      </Section>
    );
  }

  return (
    <>
      <Seo title="Moderation — Frog Trading Post" description="Moderator queue." path="/mod" robots="noindex,follow" />
      <Section className="page-intro">
        <p className="kicker">Staff</p>
        <h1>Open reports.</h1>
        {error ? <p className="form-error">{error}</p> : null}
        {reports.length === 0 ? <p>No open reports.</p> : null}
        <ul className="stack-list">
          {reports.map((report) => (
            <li key={report.id}>
              <p>
                <strong>{report.target_type}</strong> · {report.reason}
              </p>
              {report.details ? <p>{report.details}</p> : null}
              <p className="fine">{formatWhen(report.created_at)}</p>
              <p>
                <Link to={targetHref(report)}>Open target</Link>
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => void resolveReport(report.id, 'resolved', user.id).then(() => reload())}
                >
                  Resolve
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => void resolveReport(report.id, 'dismissed', user.id).then(() => reload())}
                >
                  Dismiss
                </button>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};
