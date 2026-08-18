import { WebProject } from '@/data/web-projects';
import Badge from './Badge';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

interface WebProjectCardProps {
  project: WebProject;
}

export default function WebProjectCard({ project }: WebProjectCardProps) {
  const categoryColors: Record<string, string> = {
    Web: 'text-blue-400',
    Backend: 'text-purple-400',
    'Full-Stack': 'text-yellow-400',
    Tool: 'text-orange-400',
  };

  return (
    <div className="group rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 transition-all duration-300 hover:border-[rgba(61,220,132,0.2)] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
      {/* Category */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`font-mono text-[10px] tracking-widest uppercase font-medium ${categoryColors[project.category] ?? 'text-[var(--text-tertiary)]'}`}
        >
          {project.category}
        </span>
        <span className="font-mono text-[10px] text-[var(--text-tertiary)]">{project.year}</span>
      </div>

      {/* Name */}
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2 leading-snug group-hover:text-[var(--accent)] transition-colors duration-200">
        {project.name}
      </h3>

      {/* Description */}
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 line-clamp-2">
        {project.shortDescription}
      </p>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.technologies.map((tech) => (
          <Badge key={tech} variant="subtle" size="sm">
            {tech}
          </Badge>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3 pt-3 border-t border-[var(--border-color)]">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            Code
          </a>
        ) : (
          <span className="text-xs text-[var(--text-tertiary)] opacity-40 cursor-not-allowed inline-flex items-center gap-1.5">
            <GithubIcon className="w-3.5 h-3.5" />
            Code
          </span>
        )}
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors"
          >
            <ExternalLink size={13} />
            Live
          </a>
        ) : (
          <span className="text-xs text-[var(--text-tertiary)] opacity-40 cursor-not-allowed inline-flex items-center gap-1.5">
            <ExternalLink size={13} />
            Live
          </span>
        )}
      </div>
    </div>
  );
}
