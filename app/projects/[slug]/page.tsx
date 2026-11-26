import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { androidProjects } from '@/data/android-projects';
import { webProjectDetails } from '@/data/web-projects';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import PhoneFrame from '@/components/ui/PhoneFrame';
import WindowFrame from '@/components/ui/WindowFrame';
import { ArrowLeft, ExternalLink, Sparkles, Cpu, BookOpen, Play, Globe, Layers } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import Image from 'next/image';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const allProjects = [...androidProjects, ...webProjectDetails];

export async function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.name} — Project Details`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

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

          {project.organization && (
            <div className="text-xs font-mono text-[var(--accent)] font-medium mb-2 tracking-wide">
              {project.organization}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-6">
            {project.name}
          </h1>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-4">
            {project.customLinks ? (
              project.customLinks.map((link, idx) => (
                <Button
                  key={idx}
                  href={link.url}
                  external
                  variant={link.variant || (idx === 0 ? 'primary' : 'secondary')}
                  size="md"
                >
                  <Play size={14} className="fill-current" />
                  {link.title}
                </Button>
              ))
            ) : (
              <>
                {project.liveUrl && (
                  <Button href={project.liveUrl} external variant="primary" size="md">
                    <Globe size={15} />
                    Live Portal ({project.liveUrl.replace('https://', '')})
                  </Button>
                )}
                {project.docsUrl && (
                  <Button href={project.docsUrl} external variant="primary" size="md">
                    <BookOpen size={15} />
                    Live Documentation
                  </Button>
                )}
                {project.playStoreUrl && (
                  <Button href={project.playStoreUrl} external variant="primary" size="md">
                    <ExternalLink size={15} />
                    View on Play Store
                  </Button>
                )}
                {project.prototypeUrl && (
                  <Button href={project.prototypeUrl} external variant="secondary" size="md">
                    <ExternalLink size={15} />
                    Figma Prototype
                  </Button>
                )}
                {project.githubUrl && (
                  <Button href={project.githubUrl} external variant="secondary" size="md">
                    <GithubIcon className="w-4 h-4" />
                    Source Code
                  </Button>
                )}
                {!project.prototypeUrl && project.demoUrl && (
                  <Button href={project.demoUrl} external variant="secondary" size="md">
                    <ExternalLink size={15} />
                    Live Demo
                  </Button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Overview, Role, Technologies */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 1. About the Project */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <h2 className="text-base font-semibold text-[var(--text-primary)]">
                  About the Project
                </h2>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.description}
              </p>
            </section>

            {/* Key Capabilities & Modules if present */}
            {project.features && project.features.length > 0 && (
              <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-7">
                <div className="flex items-center gap-2 mb-4">
                  <Layers size={16} className="text-[var(--accent)]" />
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    Key Capabilities &amp; Modules
                  </h2>
                </div>
                <ul className="space-y-3.5">
                  {project.features.map((feature, idx) => {
                    const colonIdx = feature.indexOf(':');
                    const title = colonIdx !== -1 ? feature.substring(0, colonIdx) : feature;
                    const desc = colonIdx !== -1 ? feature.substring(colonIdx + 1) : '';

                    return (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                        <span className="w-5 h-5 rounded-md bg-[var(--accent-subtle)] text-[var(--accent)] font-mono text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5 border border-[rgba(61,220,132,0.25)]">
                          {idx + 1}
                        </span>
                        <div>
                          <strong className="text-[var(--text-primary)] font-medium">{title}</strong>
                          {desc ? `: ${desc}` : ''}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {/* 2. My Role & Contribution */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-[var(--accent)]" />
                <h2 className="text-base font-semibold text-[var(--text-primary)]">
                  My Role &amp; Contribution
                </h2>
              </div>
              <div className="text-xs font-mono text-[var(--accent)] mb-2 font-medium">
                {project.role}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.myRole}
              </p>
            </section>

            {/* 3. Tech Stack Box */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4">
                <Cpu size={16} className="text-[var(--accent)]" />
                <h2 className="text-base font-semibold text-[var(--text-primary)]">
                  Technologies Used
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="default" size="sm" interactive>
                    {tech}
                  </Badge>
                ))}
              </div>
            </section>

          </div>

          {/* Right Column: Device Mockup Showcase */}
          <div className="lg:col-span-7 space-y-6">
            {project.previewType === 'hybrid' ? (
              <div className="space-y-8">
                {/* Mobile Previews Section */}
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 text-center">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-6">
                    Mobile App (Android / iOS)
                  </h2>
                  <div className="space-y-6">
                    {(project.mobileScreenshots || project.screenshots.filter(s => s.includes('mobile'))).map((src, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <PhoneFrame>
                          <Image
                            src={src}
                            alt={`${project.name} Mobile Screen ${index + 1}`}
                            fill
                            sizes="200px"
                            className="object-cover object-top"
                          />
                        </PhoneFrame>
                        <span className="font-mono text-[10px] text-[var(--text-tertiary)] mt-2">
                          Mobile View {index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Desktop/Web Previews Section */}
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-6">
                    Web &amp; Desktop App
                  </h2>
                  <div className="space-y-6">
                    {(project.desktopScreenshots || project.screenshots.filter(s => s.includes('desktop'))).map((src, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <span className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-wider mb-2">
                          {index === 0 ? 'Login Screen' : index === 1 ? 'Booking Calendar' : 'Submissions Grid'}
                        </span>
                        <WindowFrame title="app.chatbot-brizle.online — BMI App" className="w-full">
                          <Image
                            src={src}
                            alt={`${project.name} Desktop Screen ${index + 1}`}
                            width={1920}
                            height={1080}
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="w-full h-auto object-contain"
                          />
                        </WindowFrame>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : project.previewType === 'desktop' ? (
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-6">
                  {project.slug === 'figma-to-android-generator'
                    ? 'Before & After'
                    : project.slug === 'astio'
                    ? 'ASTIO Interface & Modules'
                    : project.slug === 'monita'
                    ? 'MONITA Interface & Analytics'
                    : 'UI & Screenshots'}
                </h2>
                {project.screenshots.length === 0 ? (
                  <p className="text-sm text-[var(--text-tertiary)]">No screenshots available yet.</p>
                ) : (
                  <div className="space-y-6">
                    {project.screenshots.map((src, index) => {
                      let label = `Preview ${index + 1}`;
                      let windowTitle = `${project.name} — Preview`;

                      if (project.slug === 'figma-to-android-generator') {
                        const labels = ['Figma Design (Before)', 'Generated Android Code (After)'];
                        const titles = ['figma.com — Design Canvas', 'Android Studio — Generated Layout'];
                        label = labels[index] || label;
                        windowTitle = titles[index] || windowTitle;
                      } else if (project.slug === 'astio') {
                        const labels = [
                          'Crew Attendance Check-In & Distance Verification',
                          'Admin Attendance Report & GPS Geolocation Map',
                        ];
                        const titles = [
                          'astio.telkom.co.id/crew/absensi — Attendance Check-In',
                          'astio.telkom.co.id/admin/absensi — Attendance Report',
                        ];
                        label = labels[index] || label;
                        windowTitle = titles[index] || windowTitle;
                      } else if (project.slug === 'monita') {
                        const labels = [
                          'Executive Performance Analytics & SLA Dashboard',
                          'Inbox WISH & Nationwide Ticket Dispatching',
                        ];
                        const titles = [
                          'monita.telkom.co.id/dashboard — Analytics Dashboard',
                          'monita.telkom.co.id/inbox_iptv — Inbox WISH',
                        ];
                        label = labels[index] || label;
                        windowTitle = titles[index] || windowTitle;
                      }

                      return (
                        <div key={index} className="flex flex-col items-center">
                          <span className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-wider mb-2 text-center">
                            {label}
                          </span>
                          <WindowFrame title={windowTitle} className="w-full">
                            <Image
                              src={src}
                              alt={`${project.name} — ${label}`}
                              width={1920}
                              height={1080}
                              sizes="(max-width: 768px) 100vw, 400px"
                              className="w-full h-auto object-contain"
                            />
                          </WindowFrame>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 text-center">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-6">
                  UI &amp; Screenshots
                </h2>
                {project.screenshots.length === 0 ? (
                  <PhoneFrame placeholder={true} />
                ) : (
                  <div className="flex flex-wrap justify-center gap-8">
                    {project.screenshots.map((src, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <PhoneFrame>
                          <Image
                            src={src}
                            alt={`${project.name} Screen ${index + 1}`}
                            fill
                            sizes="200px"
                            className="object-cover object-top"
                          />
                        </PhoneFrame>
                        <span className="font-mono text-[10px] text-[var(--text-tertiary)] mt-2">
                          Preview {index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
