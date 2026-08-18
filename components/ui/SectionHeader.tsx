import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface SectionHeaderProps {
  label?: string;
  title: string | ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = 'left',
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-12 lg:mb-16',
        align === 'center' && 'text-center',
        className
      )}
    >
      {label && (
        <p className="mb-3 font-mono text-xs tracking-widest uppercase text-[var(--accent)] font-medium">
          {label}
        </p>
      )}
      <h2
        className={cn(
          'text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight',
          titleClassName
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-[var(--text-secondary)] leading-relaxed text-base lg:text-lg',
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
