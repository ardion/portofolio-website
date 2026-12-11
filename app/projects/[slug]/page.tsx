import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { androidProjects, type AndroidProject } from '@/data/android-projects';
import { webProjectDetails } from '@/data/web-projects';
import ButtonLink from '@/components/ui/Button';
import { TechChip } from '@/components/ui/TechIcon';
import ProjectGallery, { type Shot } from '@/components/ui/ProjectGallery';
import Reveal from '@/components/motion/Reveal';
import { indexLabel } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const allProjects = [...androidProjects, ...webProjectDetails];

// Captions for screenshots, in the same order as the data arrays.
const CAPTIONS: Record<string, string[]> = {
  'figma-to-android-generator': ['Figma design (input)', 'Generated Android layout (output)'],
  astio: ['Crew attendance check-in with distance verification', 'Admin attendance report with GPS map'],
  monita: ['Performance analytics and SLA dashboard', 'Inbox WISH and nationwide ticket dispatching'],
  'booking-meeting-multiplatform': ['Login', 'Booking calendar', 'Submissions grid'],
  'legion-design-system': ['Legion documentation website'],
};

export async function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project not found' };
  return { title: project.name, description: project.shortDescription };
}

/** "Title: description" strings in the data become a bold lead-in plus text. */
function splitLead(text: string) {
  const i = text.indexOf(':');
  if (i === -1 || i > 80) return { lead: null, rest: text };
  return { lead: text.slice(0, i), rest: text.slice(i + 1).trim() };
}

function projectLinks(p: AndroidProject) {
  if (p.customLinks?.length) return p.customLinks.map((l) => ({ label: l.title, href: l.url }));
  const links: { label: string; href: string }[] = [];
  if (p.liveUrl) links.push({ label: `Open ${p.liveUrl.replace(/^https?:\/\//, '')}`, href: p.liveUrl });
  if (p.docsUrl) links.push({ label: 'Documentation', href: p.docsUrl });
  if (p.playStoreUrl) links.push({ label: 'Google Play', href: p.playStoreUrl });
  if (p.apkUrl) links.push({ label: 'Download APK', href: p.apkUrl });
  if (p.githubUrl) links.push({ label: 'Source on GitHub', href: p.githubUrl });
  if (p.demoUrl && p.demoUrl !== p.apkUrl) links.push({ label: 'Demo', href: p.demoUrl });
  return links;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 text-2xl font-medium tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = allProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = allProjects[index];
  const next = allProjects[(index + 1) % allProjects.length];
  const links = projectLinks(project);
  const captions = CAPTIONS[project.slug];

  const mobile =
    project.previewType === 'hybrid'
      ? project.mobileScreenshots ?? project.screenshots.filter((s) => s.includes('mobile'))
      : project.previewType === 'desktop'
        ? []
        : project.screenshots;
  const desktop =
    project.previewType === 'hybrid'
      ? project.desktopScreenshots ?? project.screenshots.filter((s) => s.includes('desktop'))
      : project.previewType === 'desktop'
        ? project.screenshots
        : [];

  const shots: Shot[] = [
    ...desktop.map((src, i) => ({ src, caption: captions?.[i], kind: 'wide' as const })),
    ...mobile.map((src, i) => ({
      src,
      caption: project.previewType === 'hybrid' ? undefined : captions?.[i],
      kind: 'phone' as const,
    })),
  ];

  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Period', value: project.year },
    { label: 'Status', value: project.status },
    { label: 'Platform', value: project.category },
  ];

  return (
    <article>
      <header className="container-page pt-6 pb-12">
        <Link href="/projects" className="link-ink inline-flex min-h-11 items-center text-sm text-ink-2">
          Back to projects
        </Link>
        <Reveal>
          {project.organization && <p className="mt-8 font-mono text-sm text-accent">{project.organization}</p>}
          <h1 className="mt-3 max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl">
            {project.name}
          </h1>
        </Reveal>
        {links.length > 0 && (
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            {links.map((l, i) => (
              <ButtonLink key={l.href + l.label} href={l.href} external variant={i === 0 ? 'primary' : 'secondary'}>
                {l.label}
              </ButtonLink>
            ))}
          </Reveal>
        )}

        {/* Fact strip: the four answers a recruiter scans for first */}
        <dl className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={0.15 + i * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-4 sm:p-5">
                <dt className="font-mono text-xs text-ink-3">{f.label}</dt>
                <dd className="mt-1.5 font-medium leading-snug">{f.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </header>

      {shots.length > 0 && (
        <section aria-label="Screenshots" className="container-page pb-16">
          <Reveal>
            <ProjectGallery shots={shots} name={project.name} />
          </Reveal>
        </section>
      )}

      <div className="container-page space-y-16 pb-20">
        <Reveal className="max-w-3xl">
          <Block title="About the project">
            <p className="text-lg leading-relaxed text-ink-2">{project.description}</p>
          </Block>
        </Reveal>

        {project.features && project.features.length > 0 && (
          <Block title="Key capabilities">
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f, i) => {
                const { lead, rest } = splitLead(f);
                return (
                  <li key={f}>
                    <Reveal delay={(i % 3) * 0.08} className="h-full">
                      <div className="group h-full rounded-2xl border border-line bg-surface/60 p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50">
                        <p className="font-mono text-sm text-accent">{indexLabel(i)}</p>
                        {lead && <h3 className="mt-3 text-lg font-medium leading-snug">{lead}</h3>}
                        <p className="mt-2 leading-relaxed text-ink-2">{rest}</p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </Block>
        )}

        {/* My role: the part that is about the person, so it is set apart */}
        <Reveal>
          <section
            aria-labelledby="my-role-title"
            className="rounded-3xl border border-accent/30 bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_60%)] p-6 sm:p-10"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="my-role-title" className="text-2xl font-medium tracking-tight">
                My role
              </h2>
              <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm text-accent">
                {project.role}
              </span>
            </div>
            <p className="mt-5 max-w-4xl text-lg leading-relaxed text-ink-2">{project.myRole}</p>
          </section>
        </Reveal>

        <Reveal>
          <Block title="Technologies">
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t}>
                  <TechChip name={t} />
                </li>
              ))}
            </ul>
          </Block>
        </Reveal>
      </div>

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="border-t border-line/60">
          <div className="container-page py-10 md:py-16">
            <Link
              href={`/projects/${next.slug}`}
              className="group grid grid-cols-[5.5rem_1fr] items-center gap-4 overflow-hidden rounded-3xl border border-line bg-surface/60 p-3 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50 sm:grid-cols-[12rem_1fr_auto] sm:gap-6 sm:p-4"
            >
              <span className="relative block aspect-square overflow-hidden rounded-2xl bg-bg sm:aspect-[16/10]">
                {next.coverImage && (
                  <Image
                    src={next.coverImage}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 192px, 88px"
                    className="object-contain p-1.5 sm:p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </span>
              <span>
                <span className="block font-mono text-xs text-ink-3">Next project</span>
                <span className="mt-1 line-clamp-2 block text-base font-medium leading-snug tracking-tight transition-colors group-hover:text-accent sm:mt-2 sm:text-2xl md:text-3xl">
                  {next.name}
                </span>
                {next.organization && <span className="mt-1 block truncate text-sm text-ink-2 sm:text-base">{next.organization}</span>}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-12 w-12 items-center justify-center rounded-full border border-line text-xl transition-[transform,border-color,color] duration-300 group-hover:translate-x-1 group-hover:border-accent group-hover:text-accent sm:inline-flex"
              >
                →
              </span>
            </Link>
          </div>
        </nav>
      )}
    </article>
  );
}
