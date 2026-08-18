import SectionHeader from '@/components/ui/SectionHeader';
import TimelineItem from '@/components/ui/TimelineItem';
import { experiences } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-[var(--bg-surface)]/30 border-t border-[var(--border-color)]">
      <div className="container-custom">
        <SectionHeader
          label="Career & Work History"
          title="Professional Experience"
          subtitle="A track record of engineering impact, architectural leadership, and delivering mobile solutions."
        />

        <div className="max-w-3xl">
          {experiences.map((exp, index) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
