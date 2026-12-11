'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { profile } from '@/data/profile';
import ButtonLink from '@/components/ui/Button';
import WordReveal from '@/components/motion/WordReveal';
import HomeSection from './HomeSection';

// Photo edges fade into the page so the black studio backdrop has no hard border
const FADE_DESKTOP =
  'linear-gradient(to right, transparent 0%, black 35%), linear-gradient(to top, transparent 0%, black 30%)';
const FADE_MOBILE = 'linear-gradient(to bottom, transparent 0%, black 22%, black 55%, transparent 100%)';

export default function HomeHero() {
  // Photo drifts and zooms a touch as the page scrolls: depth without a loop
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 700], [0, 80]);
  const photoScale = useTransform(scrollY, [0, 700], [1, 1.08]);

  const photo = (
    <Image
      src={profile.heroImage}
      alt={`Portrait of ${profile.name}`}
      fill
      loading="eager"
      fetchPriority="high"
      sizes="(min-width: 1024px) 60vw, 100vw"
      className="object-cover object-[70%_30%]"
    />
  );

  return (
    <HomeSection id="home" className="relative overflow-hidden pt-0 lg:py-0">
      {/* Desktop: large photo on the right half */}
      <motion.div
        className="absolute inset-y-0 right-0 hidden w-[62%] lg:block"
        style={{ y: photoY, scale: photoScale, maskImage: FADE_DESKTOP, WebkitMaskImage: FADE_DESKTOP, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {photo}
      </motion.div>

      <div className="relative grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:items-center">
        {/* Mobile and tablet: photo on top, fading into the text below */}
        <motion.div
          className="relative -mx-5 mb-2 aspect-[4/3] md:-mx-8 lg:hidden"
          style={{ maskImage: FADE_MOBILE, WebkitMaskImage: FADE_MOBILE }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {photo}
        </motion.div>

        <div className="lg:col-span-6">
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <p className="font-mono text-sm text-accent">{profile.name}</p>
            {profile.available && (
              // The dot marks a real state (open to work), driven by profile.available
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs text-ink-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Open to Android roles
              </p>
            )}
          </motion.div>

          <h1 id="home-title" className="sr-only">
            {profile.name}, {profile.title}
          </h1>
          <WordReveal
            as="p"
            text={profile.title}
            delay={0.3}
            className="mt-3 text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-balance sm:text-7xl"
          />

          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            {profile.bio}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
          >
            <ButtonLink href="#projects">See projects</ButtonLink>
            <ButtonLink href="/about" variant="secondary">
              About me
            </ButtonLink>
            {profile.resumeUrl ? (
              <ButtonLink href={profile.resumeUrl} variant="secondary" external>
                Download CV
              </ButtonLink>
            ) : (
              <ButtonLink href="#contact" variant="secondary">
                Contact me
              </ButtonLink>
            )}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#experience"
        aria-label="Scroll to Experience"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-ink-3 transition-colors hover:text-ink lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        Scroll
        <span aria-hidden="true" className="h-8 w-px bg-current" />
      </motion.a>
    </HomeSection>
  );
}
