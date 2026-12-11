import Link from 'next/link';
import Image from 'next/image';
import type { ProjectSummary } from '@/lib/projects';

/** Summary card: picture on top at a fixed ratio so every card in a row lines up. */
export default function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_18px_50px_-20px_var(--glow)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,color-mix(in_srgb,var(--accent-2)_10%,var(--surface)),var(--bg))]">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
            className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <p className="absolute inset-0 flex items-center justify-center text-sm text-ink-3">
            Screenshot not added yet
          </p>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-3">
          <span className="rounded-full border border-line px-2.5 py-0.5 text-ink-2">{project.category}</span>
          {project.status}
        </p>
        <h3 className="mt-2 text-xl font-medium leading-snug tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-150 after:absolute after:inset-0 group-hover:text-accent"
          >
            {project.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
          <span className="truncate font-mono text-xs text-ink-2">{project.organization ?? 'Personal project'}</span>
          <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1.5 font-medium transition-colors duration-300 group-hover:text-accent">
            View details
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </article>
  );
}
