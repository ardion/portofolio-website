import { certificates } from '@/data/certificates';
import { achievements, scopusProfileUrl } from '@/data/achievements';
import Reveal from '@/components/motion/Reveal';
import WordReveal from '@/components/motion/WordReveal';
import CertificateGallery from './CertificateGallery';
import HomeSection from './HomeSection';

export default function HomeCertificates() {
  if (certificates.length === 0 && achievements.length === 0) return null;

  return (
    <HomeSection id="certificates" className="border-t border-line">
      <div className="mb-10 md:mb-12">
        <Reveal>
          <p className="font-mono text-xs text-ink-3">Certificates and achievements</p>
        </Reveal>
        <WordReveal
          id="certificates-title"
          text="Certifications"
          className="mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.025em] sm:text-6xl"
        />
      </div>

      {certificates.length > 0 && <CertificateGallery items={certificates} />}

      {achievements.length > 0 && (
        <section aria-labelledby="achievements-title" className="mt-16 md:mt-20">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 id="achievements-title" className="text-2xl font-medium tracking-tight sm:text-3xl">
              Achievements and publications
            </h3>
            <a href={scopusProfileUrl} target="_blank" rel="noopener noreferrer" className="link-ink text-sm text-ink-2">
              Scopus author profile
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
          <ul className="mt-6 border-b border-line">
            {achievements.map((a, i) => (
              <li key={a.id}>
                <Reveal delay={i * 0.08}>
                  <div className="grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-1 border-t border-line py-6 sm:grid-cols-[6rem_1fr]">
                    <span className="font-mono text-sm leading-7 text-accent">{a.year}</span>
                    <div>
                      <p className="text-lg font-medium leading-7">{a.title}</p>
                      <p className="text-sm text-ink-3">{a.organizer}</p>
                      {a.paper && <p className="mt-3 max-w-3xl leading-relaxed text-ink-2">&ldquo;{a.paper}&rdquo;</p>}
                      {a.links && a.links.length > 0 && (
                        <p className="mt-3 flex flex-wrap gap-4 text-sm">
                          {a.links.map((l) => (
                            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link-ink font-medium text-ink">
                              {l.label}
                              <span className="sr-only"> for {a.paper ?? a.title} (opens in a new tab)</span>
                            </a>
                          ))}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}
    </HomeSection>
  );
}
