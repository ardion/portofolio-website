import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import { androidStack } from '@/data/skills';
import { Code2 } from 'lucide-react';

export default function AndroidStack() {
  return (
    <section className="section-padding bg-[var(--bg-surface)]/40 border-t border-[var(--border-color)]">
      <div className="container-custom">
        <SectionHeader
          label="Technology Stack"
          title="Android Engineering Stack"
          subtitle="Core tools, libraries, and frameworks leveraged for building production Android applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {androidStack.map((group, index) => (
            <div
              key={index}
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 hover:border-[rgba(61,220,132,0.3)] transition-all duration-200"
            >
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[var(--border-color)]">
                <Code2 size={15} className="text-[var(--accent)]" />
                <h3 className="font-semibold text-xs text-[var(--text-primary)] font-mono uppercase tracking-wider">
                  {group.group}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <Badge key={tech} variant="default" size="sm" interactive>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
