'use client';

import { profile } from '@/data/profile';
import Button from '@/components/ui/Button';
import { FileText, ArrowDown, Cpu, Database, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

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
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-xl">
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

          {/* Right Column: Architectural Engineering Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xl backdrop-blur-sm">
              {/* Header bar of the schematic */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--border-color)]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="font-mono text-[11px] text-[var(--text-tertiary)] ml-2">
                    app_architecture.kt
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-wider bg-[var(--accent-subtle)] px-2 py-0.5 rounded border border-[rgba(61,220,132,0.2)]">
                  Clean Arch + MVVM
                </span>
              </div>

              {/* Stack Layers */}
              <div className="space-y-2.5">
                {/* Presentation Layer */}
                <div className="p-3.5 rounded-xl border border-[rgba(61,220,132,0.3)] bg-[rgba(61,220,132,0.04)] transition-all hover:bg-[rgba(61,220,132,0.08)]">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Smartphone size={14} className="text-[var(--accent)]" />
                      <span className="font-semibold text-xs text-[var(--text-primary)]">
                        Presentation Layer
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--accent)]">UI &amp; State</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface-2)] text-[var(--text-secondary)]">
                      Jetpack Compose
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface-2)] text-[var(--text-secondary)]">
                      ViewModel
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface-2)] text-[var(--text-secondary)]">
                      StateFlow
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center text-[var(--text-tertiary)] py-0.5">
                  <span className="font-mono text-[10px] text-[var(--accent)]">↓ Flow / Intent</span>
                </div>

                {/* Domain Layer */}
                <div className="p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface-2)] transition-all hover:border-[rgba(61,220,132,0.25)]">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Cpu size={14} className="text-[var(--text-secondary)]" />
                      <span className="font-semibold text-xs text-[var(--text-primary)]">
                        Domain Layer
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-tertiary)]">Business Logic</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                      Use Cases
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                      Domain Models
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                      Repository Interfaces
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center text-[var(--text-tertiary)] py-0.5">
                  <span className="font-mono text-[10px] text-[var(--accent)]">↓ Inversion of Control</span>
                </div>

                {/* Data Layer */}
                <div className="p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface-2)] transition-all hover:border-[rgba(61,220,132,0.25)]">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Database size={14} className="text-[var(--text-secondary)]" />
                      <span className="font-semibold text-xs text-[var(--text-primary)]">
                        Data Layer
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-tertiary)]">Data Sources</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                      Retrofit / OkHttp
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                      Room DB
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                      DataStore
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom engineering tags */}
              <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center justify-between font-mono text-[10px] text-[var(--text-tertiary)]">
                <span>DI: Hilt / Koin</span>
                <span>Async: Coroutines</span>
                <span>Language: Kotlin</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
