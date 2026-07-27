'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'emerald';
  icon?: React.ReactNode;
}

export function ShinyButton({
  children,
  className,
  variant = 'primary',
  icon,
  ...props
}: ShinyButtonProps) {
  const variantStyles = {
    primary:
      'bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)]',
    secondary:
      'bg-slate-900/80 border border-cyan-500/30 text-cyan-400 hover:border-cyan-400 hover:bg-slate-800/80 hover:text-white',
    emerald:
      'bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 text-white shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(16,185,129,0.7)]',
  };

  return (
    <button
      className={twMerge(
        clsx(
          'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 font-medium transition-all duration-300 active:scale-95 group cursor-pointer',
          variantStyles[variant],
          className
        )
      )}
      {...props}
    >
      {/* Shimmer sweep animation */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </button>
  );
}
