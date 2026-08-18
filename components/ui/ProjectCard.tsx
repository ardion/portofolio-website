import { AndroidProject } from '@/data/android-projects';
import Badge from './Badge';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import Link from 'next/link';

interface ProjectCardProps {
  project: AndroidProject;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:border-[rgba(61,220,132,0.25)] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${featured ? 'lg:p-8' : ''}`}
    >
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
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5 line-clamp-2">
        {project.shortDescription}
      </p>

      {/* Screenshot placeholder / cover */}
      {project.screenshots.length === 0 && (
        <div className="mb-5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-2)] h-32 flex items-center justify-center">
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

      {/* Tech badges */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.slice(0, featured ? 8 : 5).map((tech) => (
          <Badge key={tech} variant="default" size="sm">
            {tech}
          </Badge>
        ))}
        {project.technologies.length > (featured ? 8 : 5) && (
          <Badge variant="outline" size="sm">
            +{project.technologies.length - (featured ? 8 : 5)}
          </Badge>
        )}
      </div>

      {/* Footer links */}
      <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)]">
        <span className="font-mono text-[10px] tracking-wider text-[var(--text-tertiary)] uppercase">
          {project.primaryLanguage} · {project.year}
        </span>
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors"
              aria-label={`View ${project.name} on GitHub`}
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
          )}
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors"
              aria-label={`View ${project.name} on Play Store`}
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </Link>
  );
}
