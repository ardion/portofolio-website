import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-[var(--border-color)]">
      <div className="container-custom">
        <SectionHeader
          label="Technical Proficiency"
          title="Skills &amp; Capabilities"
          subtitle="A comprehensive overview of platforms, frameworks, architectures, and development tools I work with daily."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const isPrimary = category.priority === 'primary';
            return (
              <div
                key={category.id}
                className={`rounded-xl border p-6 transition-all duration-200 ${
                  isPrimary
                    ? 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[rgba(61,220,132,0.3)] shadow-sm'
                    : 'border-[var(--border-color)]/60 bg-[var(--bg-surface)]/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  {isPrimary && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                  )}
                </div>

                {category.description && (
                  <p className="text-xs text-[var(--text-tertiary)] mb-4">
                    {category.description}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant={isPrimary ? 'default' : 'subtle'}
                      size="sm"
                      interactive
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
