import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { androidProjects, type AndroidProject } from '@/data/android-projects';
import { webProjectDetails } from '@/data/web-projects';
import ButtonLink from '@/components/ui/Button';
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
  if (p.prototypeUrl) links.push({ label: 'Figma prototype', href: p.prototypeUrl });
  if (p.githubUrl) links.push({ label: 'Source on GitHub', href: p.githubUrl });
  if (p.demoUrl && p.demoUrl !== p.prototypeUrl) links.push({ label: 'Demo', href: p.demoUrl });
  return links;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl font-medium tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function PhoneShots({ srcs, name, captions }: { srcs: string[]; name: string; captions?: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {srcs.map((src, i) => (
        <li key={src}>
          <figure>
            <div className="relative aspect-[9/18] overflow-hidden rounded-[1.25rem] bg-surface">
              <Image
                src={src}
                alt={`${name}, ${captions?.[i] ?? `screen ${i + 1}`}`}
                fill
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-2 font-mono text-xs text-ink-3">
              {indexLabel(i)} {captions?.[i] ?? ''}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

function WideShots({ srcs, name, captions }: { srcs: string[]; name: string; captions?: string[] }) {
  return (
    <ul className="space-y-8">
      {srcs.map((src, i) => (
        <li key={src}>
          <figure>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-surface">
              <Image
                src={src}
                alt={`${name}, ${captions?.[i] ?? `screen ${i + 1}`}`}
                fill
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-contain p-2 sm:p-4"
              />
            </div>
            <figcaption className="mt-2 font-mono text-xs text-ink-3">
              {indexLabel(i)} {captions?.[i] ?? ''}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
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

  return (
    <article>
      <header className="container-page pt-6 pb-10">
        <Link href="/projects" className="link-ink inline-flex min-h-11 items-center text-sm text-ink-2">
          Back to projects
        </Link>
        <p className="mt-8 font-mono text-xs leading-6 text-ink-3">
          {[project.category, project.status, project.year].join('  /  ')}
        </p>
        {project.organization && <p className="mt-1 text-ink-2">{project.organization}</p>}
        <h1 className="mt-3 max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl">
          {project.name}
        </h1>
        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((l, i) => (
              <ButtonLink key={l.href + l.label} href={l.href} external variant={i === 0 ? 'primary' : 'secondary'}>
                {l.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </header>

      <div className="container-page grid gap-10 pb-20 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-10 lg:col-span-5">
          <Block title="About the project">
            <p className="leading-relaxed text-ink-2">{project.description}</p>
          </Block>

          {project.features && project.features.length > 0 && (
            <Block title="Key capabilities">
              <ul className="space-y-3">
                {project.features.map((f) => {
                  const { lead, rest } = splitLead(f);
                  return (
                    <li key={f} className="leading-relaxed text-ink-2">
                      {lead && <strong className="font-medium text-ink">{lead}: </strong>}
                      {rest}
                    </li>
                  );
                })}
              </ul>
            </Block>
          )}

          <Block title="My role">
            <p className="font-mono text-xs text-ink-3">{project.role}</p>
            <p className="mt-2 leading-relaxed text-ink-2">{project.myRole}</p>
          </Block>

          <Block title="Technologies">
            <p className="leading-relaxed text-ink-2">{project.technologies.join(', ')}</p>
          </Block>
        </div>

        {(mobile.length > 0 || desktop.length > 0) && (
          <section aria-label="Screenshots" className="space-y-10 lg:col-span-7">
            {mobile.length > 0 && (
              <PhoneShots
                srcs={mobile}
                name={project.name}
                captions={project.previewType === 'hybrid' ? undefined : captions}
              />
            )}
            {desktop.length > 0 && <WideShots srcs={desktop} name={project.name} captions={captions} />}
          </section>
        )}
      </div>

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="border-t border-line">
          <div className="container-page py-14 md:py-20">
            <p className="font-mono text-xs text-ink-3">Next project</p>
            <Link
              href={`/projects/${next.slug}`}
              className="mt-3 inline-block text-3xl leading-tight text-ink text-balance transition-colors duration-150 hover:text-accent md:text-5xl"
            >
              {next.name}
            </Link>
          </div>
        </nav>
      )}
    </article>
  );
}
