import Link from 'next/link';
import { experiences } from '@/data/experience';
import { allSummaries } from '@/lib/projects';
import ButtonLink from '@/components/ui/Button';
import TechIcon from '@/components/ui/TechIcon';
import Reveal from '@/components/motion/Reveal';
import HomeSection from './HomeSection';
import SectionHead from './SectionHead';

// Short product names for the links: "ASTIO: Enterprise HR..." -> "ASTIO",
// "Booking Meeting Infrastructure (BUMI): ..." -> "BUMI" (an all-caps acronym wins)
const shortName = (name: string) => {
  const head = name.split(':')[0];
  const acronym = head.match(/\(([A-Z]{2,})\)/)?.[1];
  return acronym ?? head.replace(/\s*\(.*\)$/, '');
};

export default function HomeExperience() {
  return (
    <HomeSection id="experience" className="border-t border-line/60">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SectionHead id="experience" index="01" label="Experience" title="Where I have worked" />
            <Reveal delay={0.2} className="mt-8">
              <ButtonLink href="/experience" variant="secondary">
                Full experience
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        {/* Timeline: a rail on the left, one dot per role; the current role's dot is filled */}
        <ol className="relative md:col-span-8 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-line">
          {experiences.map((exp, i) => {
            const projects = exp.projects
              .map((slug) => allSummaries.find((p) => p.slug === slug))
              .filter((p) => p !== undefined);
            return (
              <li key={exp.id} className="relative pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute top-8 left-0 h-[15px] w-[15px] rounded-full border-2 ${
                    exp.current ? 'border-accent bg-accent shadow-[0_0_0_5px_var(--glow)]' : 'border-line bg-bg'
                  }`}
                />
                <Reveal delay={i * 0.1}>
                  <div className="rounded-2xl p-5 transition-colors duration-300 hover:bg-surface/70 sm:p-6">
                    <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-2">
                      {exp.period}
                      {exp.current && (
                        <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-accent">
                          Current
                        </span>
                      )}
                    </p>
                    <h3 className="mt-3 text-2xl font-medium tracking-tight">{exp.position}</h3>
                    <p className="mt-1 text-ink-2">{exp.company}</p>

                    {exp.stack.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Main technologies">
                        {exp.stack.map((key) => (
                          <TechIcon key={key} name={key} size={20} chip />
                        ))}
                      </div>
                    )}

                    {projects.length > 0 && (
                      <p className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                        <span className="mr-1 text-ink-3">Built</span>
                        {projects.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/projects/${p.slug}`}
                            className="inline-flex min-h-9 items-center rounded-full border border-line px-3.5 text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                          >
                            {shortName(p.name)}
                          </Link>
                        ))}
                      </p>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </HomeSection>
  );
}
