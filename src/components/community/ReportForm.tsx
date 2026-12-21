import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { createReport } from '../../lib/community/api';
import { errorMessage } from '../../lib/community/errors';
import { Report } from '../../lib/community/types';

type ReportFormProps = {
  targetType: Report['target_type'];
  targetId: string;
  trigger?: 'button' | 'menu';
};

export const ReportForm: React.FC<ReportFormProps> = ({ targetType, targetId, trigger = 'button' }) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('Spam');
  const [details, setDetails] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  if (!user) {
    return (
      <p className="fine">
        <Link to="/login">Sign in</Link> to report this.
      </p>
    );
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      await createReport({
        reporterId: user.id,
        targetType,
        targetId,
        reason,
        details,
      });
      setNotice('Report sent to the moderators.');
      setOpen(false);
    } catch (err) {
      setError(errorMessage(err, 'Could not send that report.'));
    }
  };

  return (
    <div className="report-form">
      {notice ? <p className="fine">{notice}</p> : null}
      {!open ? (
        <button
          type="button"
          className={trigger === 'menu' ? 'card-menu-item' : 'btn btn-text'}
          onClick={() => setOpen(true)}
        >
          Report
        </button>
      ) : (
        <form className="form" onSubmit={(event) => void submit(event)}>
          <label>
            Reason
            <select value={reason} onChange={(event) => setReason(event.target.value)}>
              <option>Spam</option>
              <option>Scam or unsafe sale</option>
              <option>Wild-caught or illegal animal</option>
              <option>Harassment</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Details
            <textarea value={details} onChange={(event) => setDetails(event.target.value)} rows={3} maxLength={1000} />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <div className="hero-actions">
            <button className="btn btn-primary" type="submit">
              Send report
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => setOpen(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
