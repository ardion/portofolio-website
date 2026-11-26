import type { Metadata } from 'next';
import { experiences } from '@/data/experience';
import PageHead from '@/components/ui/PageHead';
import Reveal from '@/components/motion/Reveal';

export const metadata: Metadata = { title: 'Experience' };

export default function ExperiencePage() {
  return (
    <>
      <PageHead title="Experience" />

      <ol className="container-page pb-24">
        {experiences.map((exp) => (
          <li key={exp.id} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-3">
              <p className="font-mono text-sm text-ink-2">{exp.period}</p>
              {exp.current && <p className="mt-2 text-sm font-medium text-accent">Current role</p>}
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-9">
              <h2 className="text-3xl font-medium tracking-tight">{exp.position}</h2>
              <p className="mt-1 text-ink-2">
                {exp.companyUrl ? (
                  <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="link-ink">
                    {exp.company}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  exp.company
                )}
              </p>
              <p className="mt-5 max-w-3xl leading-relaxed text-ink-2">{exp.description}</p>
              <ul className="mt-6 max-w-3xl space-y-2.5">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="grid grid-cols-[1.25rem_1fr] leading-relaxed text-ink-2">
                    <span aria-hidden="true" className="text-ink-3">–</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-4 font-mono text-xs leading-6 text-ink-3">
                {exp.technologies.join(', ')}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  );
}
