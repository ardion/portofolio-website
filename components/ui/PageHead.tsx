import Link from 'next/link';
import { ReactNode } from 'react';
import WordReveal from '@/components/motion/WordReveal';
import Reveal from '@/components/motion/Reveal';

/** Top of every inner page: back link, animated title, optional intro. */
export default function PageHead({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <header className="container-page pt-6 pb-12 md:pb-16">
      <Link href="/" className="link-ink inline-flex min-h-11 items-center text-sm text-ink-2">
        Back to home
      </Link>
      <WordReveal
        as="h1"
        text={title}
        className="mt-8 text-5xl font-medium leading-[1.03] tracking-[-0.03em] text-balance sm:text-7xl"
      />
      {intro && (
        <Reveal delay={0.25}>
          <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">{intro}</div>
        </Reveal>
      )}
    </header>
  );
}
