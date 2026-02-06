import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div className={`bg-white p-6 rounded-trm shadow-trm-card border border-trm-border/20 ${className || ''}`}>
      {children}
    </div>
  );
};