import { Experience } from '@/data/experience';
import Badge from './Badge';

interface TimelineItemProps {
  experience: Experience;
  isLast?: boolean;
}

export default function TimelineItem({ experience, isLast = false }: TimelineItemProps) {
  return (
    <div className="relative pl-8 pb-12">
      {/* Vertical line */}
      {!isLast && (
        <div
          className="absolute left-[11px] top-3 bottom-0 w-px"
          style={{
            background: 'linear-gradient(to bottom, var(--accent), var(--border-color) 60%, transparent)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Dot */}
      <div
        className="absolute left-0 top-1.5 w-[22px] h-[22px] rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)] flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
      </div>

      {/* Content */}
      <div className="group rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:border-[rgba(61,220,132,0.2)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="text-base font-semibold text-[var(--text-primary)] leading-snug">
              {experience.position}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              {experience.companyUrl ? (
                <a
                  href={experience.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] text-sm font-medium hover:underline"
                >
                  {experience.company}
                </a>
              ) : (
                <span className="text-[var(--accent)] text-sm font-medium">
                  {experience.company}
                </span>
              )}
              {experience.current && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--accent-subtle)] border border-[rgba(61,220,132,0.2)] text-[var(--accent)] text-[10px] font-mono tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                  Current
                </span>
              )}
            </div>
          </div>
          <span className="font-mono text-xs text-[var(--text-tertiary)] whitespace-nowrap sm:mt-0.5">
            {experience.period}
          </span>
        </div>

        {/* Description */}
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
          {experience.description}
        </p>

        {/* Responsibilities */}
        {experience.responsibilities.length > 0 && (
          <ul className="space-y-1.5 mb-4">
            {experience.responsibilities.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[var(--accent)] mt-1.5 flex-shrink-0" aria-hidden="true">
                  ›
                </span>
                {item}
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-color)]">
          {experience.technologies.map((tech) => (
            <Badge key={tech} variant="default" size="sm">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
