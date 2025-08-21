
import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  href,
  type = 'button',
  fullWidth = false,
  disabled = false,
}) => {
  const baseClasses = `inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg transition-transform transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`;
  
  const variantClasses = {
    primary: 'bg-accent text-white hover:bg-red-700 focus:ring-accent',
    secondary: 'bg-transparent text-accent border border-accent hover:bg-accent hover:text-white',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  const className = `${baseClasses} ${variantClasses[variant]} ${widthClass}`;

  if (href) {
    return (
      <Link to={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
