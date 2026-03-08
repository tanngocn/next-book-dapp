'use client';

import type { ReactNode } from 'react';

interface StackProps {
  children: ReactNode;
  direction?: 'row' | 'col';
  gap?: string;
  align?: string;
  justify?: string;
  wrap?: boolean;
  className?: string;
}

export function Stack({
  children,
  direction = 'col',
  gap = 'gap-4',
  align = '',
  justify = '',
  wrap = false,
  className = '',
}: StackProps) {
  const dir = direction === 'row' ? 'flex-row' : 'flex-col';
  const wrapCls = wrap ? 'flex-wrap' : '';

  return (
    <div className={`flex ${dir} ${gap} ${align} ${justify} ${wrapCls} ${className}`}>
      {children}
    </div>
  );
}
