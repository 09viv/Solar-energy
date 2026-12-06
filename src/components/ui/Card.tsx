import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({
  children,
  className = '',
  hoverable = false,
  ...props
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border border-brand-border/80 shadow-card ${
        hoverable
          ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated hover:border-brand-green/30'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
