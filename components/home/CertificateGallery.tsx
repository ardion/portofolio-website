'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import type { Certificate } from '@/data/certificates';

/** Certificate images as the main content; clicking one opens it large in a dialog. */
export default function CertificateGallery({ items }: { items: Certificate[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = items.find((c) => c.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;
    const trigger = triggers.current[openId];
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [openId]);

  return (
    <>
      <ul className="grid gap-8 md:grid-cols-2">
        {items.map((c, i) => (
          <motion.li
            key={c.id}
            initial={{ opacity: 0, y: 32, rotate: i % 2 ? 1.5 : -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={(el) => {
                triggers.current[c.id] = el;
              }}
              type="button"
              onClick={() => setOpenId(c.id)}
              aria-label={`View ${c.title} certificate`}
              className="group relative block w-full overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_60px_-24px_var(--glow)]"
            >
              <Image
                src={c.image}
                alt=""
                width={1600}
                height={1131}
                sizes="(min-width: 768px) 560px, 100vw"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div>
                <h3 className="text-lg font-medium tracking-tight">{c.title}</h3>
                <p className="text-sm text-ink-2">
                  {[c.issuer.replace(/\s*\(.*\)$/, ''), c.issued].filter(Boolean).join(', ')}
                </p>
              </div>
              {c.verifyUrl && (
                <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="link-ink text-sm text-ink-2">
                  Verify
                  <span className="sr-only"> {c.title} on the issuer site (opens in a new tab)</span>
                </a>
              )}
            </div>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${open.title} certificate`}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/90 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenId(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={open.image}
                alt={`${open.title} certificate from ${open.issuer}`}
                width={1600}
                height={1131}
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="h-auto max-h-[80svh] w-full rounded-xl object-contain"
              />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpenId(null)}
                className="absolute -top-14 right-0 inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
