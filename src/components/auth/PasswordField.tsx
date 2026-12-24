import React, { useState } from 'react';

type PasswordFieldProps = {
  label: string;
  value: string;
  autoComplete: string;
  onChange: (value: string) => void;
};

export const PasswordField: React.FC<PasswordFieldProps> = ({ label, value, autoComplete, onChange }) => {
  const [visible, setVisible] = useState(false);

  return (
    <label>
      {label}
      <span className="password-field">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
          minLength={8}
          autoComplete={autoComplete}
        />
        <button type="button" className="password-toggle" onClick={() => setVisible((current) => !current)}>
          {visible ? 'Hide' : 'Show'}
        </button>
      </span>
    </label>
  );
};
