'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';

export interface Shot {
  src: string;
  caption?: string;
  /** phone: portrait app screen; wide: desktop or web screen */
  kind: 'phone' | 'wide';
}

/**
 * Wide screens: one large shot plus thumbnails. Phone screens: a row of phones.
 * Any shot opens large in a dialog (Escape or a click outside closes it).
 */
export default function ProjectGallery({ shots, name }: { shots: Shot[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [featured, setFeatured] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const wide = shots.filter((s) => s.kind === 'wide');
  const phones = shots.filter((s) => s.kind === 'phone');
  const current = open === null ? null : shots[open];

  useEffect(() => {
    if (open === null) return;
    const trigger = lastTrigger.current;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % shots.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + shots.length) % shots.length));
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [open, shots.length]);

  const openShot = (shot: Shot, el: HTMLElement) => {
    lastTrigger.current = el;
    setOpen(shots.indexOf(shot));
  };

  const alt = (s: Shot, i: number) => `${name}, ${s.caption ?? `screen ${i + 1}`}`;

  return (
    <>
      {wide.length > 0 && (
        <div>
          <button
            type="button"
            onClick={(e) => openShot(wide[featured], e.currentTarget)}
            aria-label={`View larger: ${alt(wide[featured], featured)}`}
            className="group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line bg-[radial-gradient(120%_90%_at_50%_0%,color-mix(in_srgb,var(--accent-2)_10%,var(--surface)),var(--bg))]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={wide[featured].src}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Image
                  src={wide[featured].src}
                  alt=""
                  fill
                  sizes="(min-width: 1216px) 1152px, 100vw"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.015] sm:p-6"
                />
              </motion.div>
            </AnimatePresence>
          </button>
          {wide[featured].caption && (
            <p className="mt-3 font-mono text-xs text-ink-3">{wide[featured].caption}</p>
          )}

          {wide.length > 1 && (
            <ul className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {wide.map((s, i) => (
                <li key={s.src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setFeatured(i)}
                    aria-label={`Show ${alt(s, i)}`}
                    aria-pressed={featured === i}
                    className={`relative block aspect-[16/9] w-36 overflow-hidden rounded-xl border bg-surface transition-[border-color,opacity] duration-200 sm:w-44 ${
                      featured === i ? 'border-accent' : 'border-line opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={s.src} alt="" fill sizes="176px" className="object-contain p-1.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {phones.length > 0 && (
        <ul className={`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 ${wide.length > 0 ? 'mt-10' : ''}`}>
          {phones.map((s, i) => (
            <motion.li
              key={s.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={(e) => openShot(s, e.currentTarget)}
                aria-label={`View larger: ${alt(s, i)}`}
                className="group relative block aspect-[9/18] w-full overflow-hidden rounded-[1.5rem] border border-line bg-surface transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent/50"
              >
                <Image
                  src={s.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 45vw"
                  className="object-contain"
                />
              </button>
              {s.caption && <p className="mt-2 font-mono text-xs text-ink-3">{s.caption}</p>}
            </motion.li>
          ))}
        </ul>
      )}

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={alt(current, open)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/90 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="relative flex max-h-full w-full max-w-6xl flex-col items-center"
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex w-full items-center justify-between gap-4">
                <p className="truncate font-mono text-xs text-ink-2">
                  {open + 1} / {shots.length}
                  {current.caption ? `  ·  ${current.caption}` : ''}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(null)}
                  className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Close
                </button>
              </div>
              <div className={`relative w-full ${current.kind === 'phone' ? 'aspect-[9/18] max-w-sm' : 'aspect-[16/9]'} max-h-[78svh]`}>
                <Image src={current.src} alt={alt(current, open)} fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-contain" />
              </div>
              {shots.length > 1 && (
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setOpen((open - 1 + shots.length) % shots.length)}
                    className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-ink-2 transition-colors hover:border-ink-3 hover:text-ink"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen((open + 1) % shots.length)}
                    className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-ink-2 transition-colors hover:border-ink-3 hover:text-ink"
                  >
                    Next
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
