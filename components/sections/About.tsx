import SectionHeader from '@/components/ui/SectionHeader';
import { profile } from '@/data/profile';
import { ShieldCheck, Cpu, Smartphone, Zap, GitFork, Sparkles } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Smartphone,
    title: 'Modern Android UI',
    description: 'Expertise with Jetpack Compose, Material 3, custom canvas drawings, dynamic animations, and legacy XML layout migrations.',
  },
  {
    icon: Cpu,
    title: 'Clean Architecture & MVVM',
    description: 'Separation of concerns with strict domain boundaries, unidirectional data flow (UDF), and isolated repository layers.',
  },
  {
    icon: Zap,
    title: 'Async & Concurrency',
    description: 'Deep knowledge of Kotlin Coroutines, StateFlow, SharedFlow, reactive programming with RxJava, and thread safety.',
  },
  {
    icon: GitFork,
    title: 'Modularization & DI',
    description: 'Structuring large-scale multi-module codebases for faster build times, testability, and clean dependency graphs via Hilt & Koin.',
  },
  {
    icon: ShieldCheck,
    title: 'Performance & Quality',
    description: 'Memory leak prevention, frame drop reduction, battery efficiency, offline caching with Room, and automated unit/UI tests.',
  },
  {
    icon: Sparkles,
    title: 'Full Lifecycle Experience',
    description: 'From architectural design, REST API contract alignment, CI/CD pipeline setup to Play Store release management.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="About Me"
          title="Engineering with a focus on Android"
          subtitle="Building resilient mobile systems that balance user experience with long-term codebase health."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Main Bio Text */}
          <div className="lg:col-span-7 space-y-5 text-[var(--text-secondary)] text-base leading-relaxed">
            <p>
              I am a <strong className="text-[var(--text-primary)] font-semibold">Senior Android Developer</strong> with over {profile.yearsOfExperience} years of dedicated experience crafting production-grade Android applications. My engineering philosophy revolves around building software that stands the test of time — scalable, testable, and maintainable.
            </p>
            <p>
              Throughout my journey, I have worked across the entire Android stack: from developing responsive, accessible interfaces with <span className="text-[var(--text-primary)]">Jetpack Compose</span> to architecting robust data synchronization layers using <span className="text-[var(--text-primary)]">Coroutines, Flow, and Room</span>.
            </p>
            <p>
              Beyond the platform-specific frameworks, I place a high value on clean software design principles (SOLID, Clean Architecture, Dependency Injection) and cross-functional collaboration with backend, product, and design teams to deliver exceptional end-user products.
            </p>
          </div>

          {/* Quick Info Box */}
          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 space-y-4">
            <h3 className="font-semibold text-sm text-[var(--text-primary)] uppercase tracking-wider font-mono">
              Core Competencies
            </h3>
            <ul className="space-y-2.5 text-xs font-mono text-[var(--text-secondary)]">
              <li className="flex items-center justify-between py-1 border-b border-[var(--border-color)]">
                <span>Specialization</span>
                <span className="text-[var(--accent)] font-semibold">Android (Native)</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-[var(--border-color)]">
                <span>Primary Language</span>
                <span className="text-[var(--text-primary)]">Kotlin (100% Kotlin-first)</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-[var(--border-color)]">
                <span>UI Framework</span>
                <span className="text-[var(--text-primary)]">Jetpack Compose &amp; XML</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-[var(--border-color)]">
                <span>Architecture</span>
                <span className="text-[var(--text-primary)]">Clean Arch + MVVM / MVI</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-[var(--border-color)]">
                <span>Dependency Injection</span>
                <span className="text-[var(--text-primary)]">Hilt &amp; Koin</span>
              </li>
              <li className="flex items-center justify-between py-1">
                <span>Other Capabilities</span>
                <span className="text-[var(--text-primary)]">Web (React/Next) &amp; REST APIs</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Engineering Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 hover:border-[rgba(61,220,132,0.3)] transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-surface-2)] border border-[var(--border-color)] group-hover:border-[var(--accent)] flex items-center justify-center mb-4 transition-colors">
                  <Icon size={18} className="text-[var(--accent)]" />
                </div>
                <h4 className="font-semibold text-base text-[var(--text-primary)] mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
