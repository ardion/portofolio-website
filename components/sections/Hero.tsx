'use client';

import { profile } from '@/data/profile';
import Button from '@/components/ui/Button';
import { FileText, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[var(--accent)] opacity-[0.04] blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Experience Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(61,220,132,0.3)] bg-[var(--accent-subtle)] mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="font-mono text-xs font-semibold text-[var(--accent)] tracking-wider uppercase">
                ANDROID DEVELOPER • {profile.yearsOfExperience} YEARS EXPERIENCE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1] mb-6">
              Building <span className="text-[var(--accent)]">reliable Android</span> experiences with modern architecture.
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-2xl">
              {profile.bio}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Button href="#projects" variant="primary" size="lg">
                View Android Projects
                <ArrowDown size={16} />
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                Let&apos;s Work Together
              </Button>
            </div>

            {/* Resume Link */}
            <div className="flex items-center gap-2 text-sm text-[var(--text-tertiary)]">
              <FileText size={14} className="text-[var(--accent)]" />
              <a
                href={profile.resumeUrl}
                download
                className="link-hover text-[var(--text-secondary)] hover:text-[var(--accent)] font-medium transition-colors"
              >
                Download Resume (PDF)
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-square rounded-2xl border border-[var(--border-color)] overflow-hidden bg-[var(--bg-surface-2)]">
              <Image
                src={profile.avatar || '/profile.jpg'}
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
