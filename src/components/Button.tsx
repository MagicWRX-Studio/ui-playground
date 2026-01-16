'use client';

import React from 'react';

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
};

export function Button({ variant = 'primary', size = 'md', children, ...rest }: ButtonProps) {
  const base = 'inline-flex items-center gap-2 font-medium rounded-md transition transform';
  let sizeClass = 'px-4 py-2';
  if (size === 'sm') sizeClass = 'px-3 py-1 text-sm';
  if (size === 'lg') sizeClass = 'px-6 py-3 text-lg';
  const variantClass = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:from-blue-700 hover:to-purple-700',
    outline: 'border border-gray-300 text-gray-800 bg-white hover:bg-gray-50',
    ghost: 'bg-transparent text-gray-800 hover:bg-gray-100',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
  }[variant];

  return (
    <button className={`${base} ${sizeClass} ${variantClass}`} {...rest}>
      <span>{children}</span>
    </button>
  );
}
