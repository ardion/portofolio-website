import SectionHeader from '@/components/ui/SectionHeader';
import ArchitectureDiagram from '@/components/ui/ArchitectureDiagram';
import { Layers, CheckCircle2, Shield, RefreshCw } from 'lucide-react';

const ARCH_LAYERS = [
  {
    name: 'Presentation Layer (UI & ViewModels)',
    description: 'Jetpack Compose / XML Layouts • StateFlow / LiveData • UI State Models',
    color: 'accent' as const,
  },
  {
    name: 'Domain Layer (Pure Kotlin Business Logic)',
    description: 'Use Cases / Interactors • Domain Entities • Repository Interfaces',
    color: 'dim' as const,
  },
  {
    name: 'Data Layer (Single Source of Truth)',
    description: 'Repository Implementations • Data Mappers • Offline Sync Strategy',
    color: 'muted' as const,
  },
  {
    name: 'Data Sources (Remote API & Local Storage)',
    description: 'Retrofit / OkHttp (REST API) • Room Database (SQLite) • DataStore',
    color: 'muted' as const,
  },
];

const PRINCIPLES = [
  {
    icon: Layers,
    title: 'Separation of Concerns',
    description:
      'UI is purely declarative and reactive. Business logic resides in pure Kotlin Use Cases independent of the Android framework.',
  },
  {
    icon: CheckCircle2,
    title: 'High Testability',
    description:
      'Domain and Data layers run as fast pure JVM unit tests with MockK / JUnit without requiring slow Android emulators.',
  },
  {
    icon: Shield,
    title: 'Single Source of Truth',
    description:
      'The repository coordinates network and cache, exposing continuous reactive Streams (Kotlin Flow) to the presentation layer.',
  },
  {
    icon: RefreshCw,
    title: 'Unidirectional Data Flow',
    description:
      'User events trigger actions down into ViewModels/UseCases; immutable UI State flows back up to render the UI deterministically.',
  },
];

export default function ArchitectureShowcase() {
  return (
    <section id="architecture" className="section-padding relative border-t border-[var(--border-color)]">
      <div className="container-custom">
        <SectionHeader
          label="Software Architecture"
          title="How I Build Android Applications"
          subtitle="A production-tested blueprint emphasizing modularity, testability, and resilience at scale."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
          {/* Left: Architecture Diagram */}
          <div className="lg:col-span-6 bg-[var(--bg-surface)] p-6 md:p-8 rounded-2xl border border-[var(--border-color)]">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--border-color)]">
              <span className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                Unidirectional Data Flow
              </span>
              <span className="font-mono text-[11px] text-[var(--accent)]">
                Clean Architecture
              </span>
            </div>
            <ArchitectureDiagram layers={ARCH_LAYERS} />
          </div>

          {/* Right: Architectural Principles */}
          <div className="lg:col-span-6 space-y-6">
            {PRINCIPLES.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[rgba(61,220,132,0.25)] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--bg-surface-2)] flex items-center justify-center flex-shrink-0 text-[var(--accent)] mt-0.5">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[var(--text-primary)] mb-1">
                      {principle.title}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
