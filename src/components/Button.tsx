import type { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
}

export const Button = ({ children, variant = 'primary', className, onClick }: ButtonProps) => {
  const baseStyles = "px-6 py-3 rounded-trm font-semibold trm-transition transform active:scale-95 text-sm md:text-base inline-flex items-center justify-center";
  
  const variants = {
    primary: "bg-trm-primary text-white hover:bg-trm-accent hover:scale-[1.02]",
    secondary: "bg-trm-secondary text-white hover:opacity-90",
    outline: "border border-trm-primary text-trm-primary hover:bg-trm-primary hover:text-white"
  };

  return (
    <button 
      onClick={onClick}
      className={cn(baseStyles, variants[variant], className)}
    >
      {children}
    </button>
  );
};