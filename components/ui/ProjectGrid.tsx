'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import ProjectCard from './ProjectCard';
import type { ProjectSummary } from '@/lib/projects';

interface ProjectGridProps {
  android: ProjectSummary[];
  web: ProjectSummary[];
}

type Filter = 'all' | 'android' | 'web';

/** All projects with an All / Android / Web filter; cards re-flow with a layout animation. */
export default function ProjectGrid({ android, web }: ProjectGridProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const items = filter === 'all' ? [...android, ...web] : filter === 'android' ? android : web;

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: android.length + web.length },
    { id: 'android', label: 'Android', count: android.length },
    { id: 'web', label: 'Web', count: web.length },
  ];

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(t.id)}
              className={`relative inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-200 ${
                active ? 'text-accent-ink' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              {!active && <span className="absolute inset-0 rounded-full border border-line" />}
              <span className="relative">{t.label}</span>
              <span className={`relative font-mono text-xs ${active ? 'text-accent-ink/70' : 'text-ink-3'}`}>{t.count}</span>
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <p className="text-ink-2">No projects in this group yet.</p>
      ) : (
        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
