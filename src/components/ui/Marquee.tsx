'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  speed?: 'normal' | 'fast' | 'slow';
}

export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  speed = 'normal',
}: MarqueeProps) {
  const speedClasses = {
    slow: 'duration-[60s]',
    normal: 'duration-[40s]',
    fast: 'duration-[25s]',
  };

  return (
    <div
      className={twMerge(
        clsx(
          'group flex overflow-hidden p-2 [--gap:1.5rem] [gap:var(--gap)] select-none',
          className
        )
      )}
    >
      <div
        className={clsx(
          'flex shrink-0 justify-around [gap:var(--gap)] animate-marquee',
          speedClasses[speed],
          reverse && '[animation-direction:reverse]',
          pauseOnHover && 'group-hover:[animation-play-state:paused]'
        )}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={clsx(
          'flex shrink-0 justify-around [gap:var(--gap)] animate-marquee',
          speedClasses[speed],
          reverse && '[animation-direction:reverse]',
          pauseOnHover && 'group-hover:[animation-play-state:paused]'
        )}
      >
        {children}
      </div>
    </div>
  );
}
