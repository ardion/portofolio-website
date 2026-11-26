'use client';

import { AndroidProject } from '@/data/android-projects';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface ProjectCardProps {
  project: AndroidProject;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const thumbnail = project.coverImage || (project.screenshots.length > 0 ? project.screenshots[0] : null);

  const getFooterLabel = () => {
    return project.organization || 'Personal Project';
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:border-[rgba(61,220,132,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex flex-col justify-between block ${featured ? 'lg:p-8' : ''}`}
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            {/* Status + Category */}
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
                <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--accent)] font-medium">
                  {project.category}
                </span>
              </span>
              <span className="text-[var(--border-color)]">·</span>
              <span className="font-mono text-[10px] tracking-wider text-[var(--text-tertiary)] uppercase">
                {project.status}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-200 leading-snug">
              {project.name}
            </h3>
          </div>

          {/* Arrow icon */}
          <ArrowRight
            size={18}
            className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-all duration-200 group-hover:translate-x-1 flex-shrink-0 mt-1"
          />
        </div>

        {/* Description */}
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
          {project.shortDescription}
        </p>

        {/* Screenshot preview or placeholder */}
        {thumbnail ? (
          <div className="mb-6 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-2)] overflow-hidden group-hover:border-[rgba(61,220,132,0.3)] transition-colors h-56 sm:h-64 relative flex items-center justify-center p-2">
            <Image
              src={thumbnail}
              alt={`${project.name} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="mb-6 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-2)] h-32 flex items-center justify-center">
            <div className="text-center">
              <div className="w-8 h-8 rounded-md bg-[var(--accent-subtle)] border border-[rgba(61,220,132,0.2)] flex items-center justify-center mx-auto mb-2">
                <span className="text-[var(--accent)] text-xs font-mono font-bold">A</span>
              </div>
              <p className="text-[10px] font-mono text-[var(--text-tertiary)] tracking-wider">
                ADD SCREENSHOT
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)] mt-auto font-mono text-xs gap-3">
        <span className="text-[var(--text-secondary)] font-medium truncate flex-1">
          {getFooterLabel()}
        </span>
        <span className="flex items-center gap-1.5 text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors font-medium flex-shrink-0">
          View Details
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
