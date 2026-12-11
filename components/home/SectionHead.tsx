import { ReactNode } from 'react';
import Reveal from '@/components/motion/Reveal';
import WordReveal from '@/components/motion/WordReveal';

interface SectionHeadProps {
  id: string;
  index: string;
  label: string;
  title: string;
  /** Right-hand slot on wide screens, e.g. a "see all" button */
  aside?: ReactNode;
  className?: string;
}

/** Home section opener: numbered label, animated title, optional action. */
export default function SectionHead({ id, index, label, title, aside, className = '' }: SectionHeadProps) {
  return (
    <div className={`flex flex-col justify-between gap-6 md:flex-row md:items-end ${className}`}>
      <div>
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-2">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            {label}
          </p>
        </Reveal>
        <WordReveal
          id={`${id}-title`}
          text={title}
          className="mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-balance sm:text-6xl"
        />
      </div>
      {aside && <Reveal delay={0.15}>{aside}</Reveal>}
    </div>
  );
}
