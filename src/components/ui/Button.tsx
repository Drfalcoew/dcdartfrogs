import React from 'react';
import { Link } from 'react-router-dom';

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'text';
  to?: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  to,
  href,
  children,
  className = '',
  type = 'button',
  onClick,
}) => {
  const cls = `btn btn-${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
};
