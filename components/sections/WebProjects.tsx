import SectionHeader from '@/components/ui/SectionHeader';
import WebProjectCard from '@/components/ui/WebProjectCard';
import { webProjects } from '@/data/web-projects';

export default function WebProjects() {
  return (
    <section className="section-padding bg-[var(--bg-surface)]/20 border-t border-[var(--border-color)]">
      <div className="container-custom">
        <SectionHeader
          label="Beyond Android"
          title="Web &amp; Software Projects"
          subtitle="While mobile is my primary specialization, I also build full-stack web applications, REST APIs, and developer tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {webProjects.map((project) => (
            <WebProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
