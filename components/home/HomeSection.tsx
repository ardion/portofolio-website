import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HomeSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

/** One snap point on the home page: roughly one screen tall. */
export default function HomeSection({ id, children, className }: HomeSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('snap-start flex min-h-[calc(100svh-4rem)] items-center py-16 md:py-20', className)}
    >
      <div className="container-page w-full">{children}</div>
    </section>
  );
}
