import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'outline' | 'subtle';
  size?: 'sm' | 'md';
  className?: string;
  interactive?: boolean;
}

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className,
  interactive = false,
}: BadgeProps) {
  const base =
    'inline-flex items-center font-mono tracking-tight rounded-md border font-medium leading-none';

  const variants = {
    default:
      'bg-[var(--bg-surface)] border-[var(--border-color)] text-[var(--text-secondary)]',
    accent:
      'bg-[var(--accent-subtle)] border-[rgba(61,220,132,0.2)] text-[var(--accent)]',
    outline:
      'bg-transparent border-[var(--border-color)] text-[var(--text-tertiary)]',
    subtle:
      'bg-[var(--bg-surface-2)] border-transparent text-[var(--text-secondary)]',
  };

  const sizes = {
    sm: 'px-2 py-1 text-[11px]',
    md: 'px-2.5 py-1.5 text-xs',
  };

  const interactiveClass = interactive
    ? 'cursor-default transition-all duration-150 hover:bg-[var(--accent-subtle)] hover:border-[rgba(61,220,132,0.3)] hover:text-[var(--accent)]'
    : '';

  return (
    <span className={cn(base, variants[variant], sizes[size], interactiveClass, className)}>
      {children}
    </span>
  );
}
