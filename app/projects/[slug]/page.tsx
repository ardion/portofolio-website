import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { androidProjects } from '@/data/android-projects';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ArchitectureDiagram from '@/components/ui/ArchitectureDiagram';
import PhoneFrame from '@/components/ui/PhoneFrame';
import { ArrowLeft, ExternalLink, AlertCircle, Sparkles, Cpu, Layers } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return androidProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = androidProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.name} — Android Project Details`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = androidProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-28 pb-24">
      <div className="container-custom">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Projects
          </Link>
        </div>

        {/* Project Header */}
        <div className="border-b border-[var(--border-color)] pb-10 mb-12">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="font-mono text-xs text-[var(--accent)] uppercase font-semibold tracking-wider bg-[var(--accent-subtle)] px-2.5 py-0.5 rounded border border-[rgba(61,220,132,0.2)]">
              {project.category}
            </span>
            <span className="text-[var(--text-tertiary)]">·</span>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              Status: {project.status}
            </span>
            <span className="text-[var(--text-tertiary)]">·</span>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              Year: {project.year}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
            {project.name}
          </h1>

          <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-4">
            {project.playStoreUrl && (
              <Button href={project.playStoreUrl} external variant="primary" size="md">
                <ExternalLink size={15} />
                View on Play Store
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} external variant="secondary" size="md">
                <GithubIcon className="w-4 h-4" />
                Source Code
              </Button>
            )}
            {project.demoUrl && (
              <Button href={project.demoUrl} external variant="secondary" size="md">
                <ExternalLink size={15} />
                Live Demo
              </Button>
            )}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details (Role, Challenges, Decisions, Architecture) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* 1. My Role & Contribution */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-4">
                <Sparkles size={18} className="text-[var(--accent)]" />
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  My Role &amp; Contributions
                </h2>
              </div>
              <div className="text-xs font-mono text-[var(--accent)] mb-3">
                Role: {project.role}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.myRole}
              </p>
            </section>

            {/* 2. Technical Challenges */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-4">
                <AlertCircle size={18} className="text-[var(--accent)]" />
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  Technical Challenges Encountered
                </h2>
              </div>
              <ul className="space-y-3">
                {project.technicalChallenges.map((challenge, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. System Architecture */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-4">
                <Layers size={18} className="text-[var(--accent)]" />
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  Application Architecture
                </h2>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                {project.architectureDescription}
              </p>
              
              {project.architectureLayers.length > 0 && (
                <div className="mt-6 pt-6 border-t border-[var(--border-color)]">
                  <ArchitectureDiagram layers={project.architectureLayers} />
                </div>
              )}
            </section>

            {/* 4. Key Engineering Decisions */}
            {project.keyDecisions.length > 0 && (
              <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-4">
                  <Cpu size={18} className="text-[var(--accent)]" />
                  <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                    Key Engineering Decisions
                  </h2>
                </div>
                <div className="space-y-4">
                  {project.keyDecisions.map((decision, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border-color)]">
                      <h3 className="font-semibold text-sm text-[var(--text-primary)] mb-1">
                        {decision.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {decision.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* Right Column: Stack & Device Mockup Showcase */}
          <div className="lg:col-span-4 space-y-8 sticky top-24">
            
            {/* Tech Stack Box */}
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-4">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="default" size="sm" interactive>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Device Mockup */}
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 text-center">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-6">
                UI &amp; Screenshots
              </h2>
              <PhoneFrame placeholder={project.screenshots.length === 0} />
              <p className="text-[11px] font-mono text-[var(--text-tertiary)] mt-6">
                {project.screenshots.length > 0
                  ? `${project.screenshots.length} Screenshots available`
                  : 'Place images in /public/projects/[slug]/'}
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
