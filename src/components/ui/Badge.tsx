import type { ReactNode } from 'react';

type BadgeVariant = 'green' | 'yellow' | 'dark' | 'neutral' | 'demo';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, string> = {
  green: 'bg-brand-green-light text-brand-green border border-brand-green/15',
  yellow: 'bg-brand-yellow/25 text-brand-dark border border-brand-yellow/50',
  dark: 'bg-brand-dark text-white border border-brand-dark',
  neutral: 'bg-white text-brand-text border border-brand-border',
  demo: 'bg-amber-50 text-amber-900 border border-amber-200',
};

export function Badge({ children, variant = 'green', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${badgeStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
