
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  const isClickable = !!onClick;
  const cardClasses = `bg-card border border-stroke rounded-lg p-6 transition-all duration-300 ${
    isClickable ? 'cursor-pointer hover:border-accent hover:-translate-y-1' : ''
  } ${className}`;

  return (
    <div className={cardClasses} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
