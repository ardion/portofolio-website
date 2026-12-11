'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { profile } from '@/data/profile';
import ThemeToggle from '@/components/ui/ThemeToggle';

const MENU = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Certificates', href: '/#certificates' },
  { label: 'Contact', href: '/#contact' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    // Frosted bar while closed. The blur is dropped when the menu opens: backdrop-filter
    // would make the fixed full-screen menu a child of the header box.
    <header
      className={`sticky top-0 z-50 border-b border-line/60 ${open ? 'bg-bg' : 'bg-bg/70 backdrop-blur-xl'}`}
    >
      {/* Full-screen menu sits under the bar (z-10 below) so logo and toggle stay clickable */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Main"
            className="fixed inset-0 z-0 flex flex-col justify-center bg-bg px-5 text-ink md:px-8"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="mx-auto w-full max-w-[76rem]">
              {MENU.map((item, i) => (
                <li key={item.label} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0, transition: { delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
                    exit={{ y: '100%', transition: { duration: 0.2 } }}
                  >
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-2 text-5xl font-medium tracking-tight transition-opacity duration-200 hover:text-accent sm:text-7xl"
                    >
                      <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="container-page relative z-10 flex h-16 items-center justify-between text-ink">
        <Link href="/" className="text-lg font-medium tracking-tight" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>

        {/* Desktop: the main sections stay one click away; the menu button is for phones */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            {MENU.filter((m) => m.href !== '/').map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-ink-2 transition-colors duration-200 hover:bg-surface hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 hover:bg-surface lg:hidden"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <motion.path animate={open ? { d: 'M6 6L18 18' } : { d: 'M4 8H20' }} transition={{ duration: 0.3 }} />
              <motion.path animate={open ? { d: 'M18 6L6 18' } : { d: 'M4 16H20' }} transition={{ duration: 0.3 }} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
