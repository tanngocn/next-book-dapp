import type { ReactNode } from 'react';

interface ShowProps {
  children: ReactNode;
  on?: 'mobile' | 'tablet' | 'desktop';
}

const showClasses = {
  mobile: 'block md:hidden',
  tablet: 'hidden md:block lg:hidden',
  desktop: 'hidden lg:block',
} as const;

export function Show({ children, on = 'desktop' }: ShowProps) {
  return <div className={showClasses[on]}>{children}</div>;
}

export function HideOn({ children, on = 'mobile' }: ShowProps) {
  const hideClasses = {
    mobile: 'hidden md:block',
    tablet: 'block md:hidden lg:block',
    desktop: 'block lg:hidden',
  } as const;

  return <div className={hideClasses[on]}>{children}</div>;
}
