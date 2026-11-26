import Link from 'next/link';
import { experiences } from '@/data/experience';
import { allSummaries } from '@/lib/projects';
import ButtonLink from '@/components/ui/Button';
import TechIcon from '@/components/ui/TechIcon';
import Reveal from '@/components/motion/Reveal';
import WordReveal from '@/components/motion/WordReveal';
import HomeSection from './HomeSection';

// Short product names for the links: "ASTIO: Enterprise HR..." -> "ASTIO",
// "Booking Meeting Infrastructure (BUMI): ..." -> "BUMI" (an all-caps acronym wins)
const shortName = (name: string) => {
  const head = name.split(':')[0];
  const acronym = head.match(/\(([A-Z]{2,})\)/)?.[1];
  return acronym ?? head.replace(/\s*\(.*\)$/, '');
};

export default function HomeExperience() {
  return (
    <HomeSection id="experience" className="border-t border-line">
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="font-mono text-xs text-ink-3">Experience</p>
          </Reveal>
          <WordReveal
            id="experience-title"
            text="Where I have worked"
            className="mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-balance sm:text-5xl"
          />
          <Reveal delay={0.2} className="mt-8">
            <ButtonLink href="/experience" variant="secondary">
              Full experience
            </ButtonLink>
          </Reveal>
        </div>

        <ol className="md:col-span-8">
          {experiences.map((exp, i) => {
            const projects = exp.projects
              .map((slug) => allSummaries.find((p) => p.slug === slug))
              .filter((p) => p !== undefined);
            return (
              <li key={exp.id} className="border-t border-line first:border-t-0 md:first:border-t">
                <Reveal delay={i * 0.1}>
                  <div className="grid gap-1 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <p className="font-mono text-sm text-ink-3">
                      {exp.period}
                      {exp.current && <span className="ml-2 text-accent">Current</span>}
                    </p>
                    <div>
                      <h3 className="text-2xl font-medium tracking-tight">{exp.position}</h3>
                      <p className="mt-1 text-ink-2">{exp.company}</p>

                      {exp.stack.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-4" aria-label="Main technologies">
                          {exp.stack.map((key) => (
                            <TechIcon key={key} name={key} />
                          ))}
                        </div>
                      )}

                      {projects.length > 0 && (
                        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                          <span className="text-ink-3">Built</span>
                          {projects.map((p) => (
                            <Link key={p.slug} href={`/projects/${p.slug}`} className="link-ink text-ink">
                              {shortName(p.name)}
                            </Link>
                          ))}
                        </p>
                      )}
                    </div>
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
