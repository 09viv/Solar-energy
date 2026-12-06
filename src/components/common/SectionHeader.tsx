import type { ReactNode } from 'react';
import { Badge } from '../ui/Badge';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
  extra?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  extra,
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'} mb-12`}
    >
      <div className={`flex flex-wrap items-center gap-2 mb-3 ${isCentered ? 'justify-center' : 'justify-start'}`}>
        <Badge variant={isDark ? 'yellow' : 'green'}>{eyebrow}</Badge>
        {extra}
      </div>
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight leading-tight ${
          isDark ? 'text-white' : 'text-brand-dark'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-white/80' : 'text-brand-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
