import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import PageHead from '@/components/ui/PageHead';
import Reveal from '@/components/motion/Reveal';

export const metadata: Metadata = { title: 'About' };

const PRIORITY = { primary: 0, secondary: 1, tertiary: 2 } as const;

export default function AboutPage() {
  const categories = [...skillCategories].sort((a, b) => PRIORITY[a.priority] - PRIORITY[b.priority]);

  return (
    <>
      <PageHead title="About me" />

      <div className="container-page pb-24">
        <div className="max-w-3xl space-y-6">
          {profile.story.map((para, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-ink-2">{para}</p>
            </Reveal>
          ))}
          <Reveal delay={profile.story.length * 0.08}>
            <p className="text-lg leading-relaxed text-ink">{profile.bioExtended}</p>
          </Reveal>
        </div>

        <section aria-labelledby="skills-title" className="mt-20">
          <Reveal>
            <h2 id="skills-title" className="text-3xl font-medium tracking-tight sm:text-4xl">
              Skills
            </h2>
          </Reveal>
          <dl className="mt-8 border-b border-line">
            {categories.map((cat, i) => (
              <Reveal key={cat.id} delay={Math.min(i, 4) * 0.04}>
                <div className="grid gap-1 border-t border-line py-5 md:grid-cols-12 md:gap-10">
                  <dt className="font-medium md:col-span-4">
                    {cat.title}
                    {cat.description && <span className="block text-sm font-normal text-ink-3">{cat.description}</span>}
                  </dt>
                  <dd className="leading-relaxed text-ink-2 md:col-span-8">{cat.skills.join(', ')}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
