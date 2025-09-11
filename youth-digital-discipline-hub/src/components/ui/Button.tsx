'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  // Islamic minimalism: Clean, purposeful design with meaningful interactions
  const baseClasses = 'font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg transition-all duration-300 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]';
  
  const variantClasses = {
    // Primary button with mindful interaction
    primary: 'bg-primary-green hover:bg-green-700 text-white focus:ring-primary-green shadow-md hover:shadow-lg',
    // Secondary button for less prominent actions
    secondary: 'bg-gray-700 hover:bg-gray-600 text-white focus:ring-gray-500',
    // Outline button for subtle actions
    outline: 'border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-dark-bg focus:ring-primary-green',
  };
  
  const sizeClasses = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-6 py-3',
  };
  
  const widthClass = fullWidth ? 'w-full' : '';
  
  // Islamic minimalism: Purposeful spacing and clean appearance
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`;
  
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;