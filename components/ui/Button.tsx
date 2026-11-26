import Link from 'next/link';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  className?: string;
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-base font-medium transition-all duration-200 select-none active:scale-[0.98]';

const variants = {
  // The one glowing element per screen
  primary: 'bg-accent text-accent-ink hover:shadow-[0_0_28px_var(--glow)]',
  secondary: 'border border-line text-ink hover:border-accent hover:text-accent',
};

export default function ButtonLink({
  href,
  children,
  variant = 'primary',
  external = false,
  className,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], className);

  if (external || href.startsWith('mailto:')) {
    return (
      <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
