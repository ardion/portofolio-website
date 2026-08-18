import ProjectCard from '@/components/ui/ProjectCard';
import { androidProjects } from '@/data/android-projects';
import { Sparkles } from 'lucide-react';

export default function AndroidProjects() {
  const featuredProjects = androidProjects.filter((p) => p.featured);
  const otherProjects = androidProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding relative border-t border-[var(--border-color)]">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 lg:mb-16">
          <div>
            <p className="mb-3 font-mono text-xs tracking-widest uppercase text-[var(--accent)] font-medium flex items-center gap-1.5">
              <Sparkles size={14} />
              Android Showcase
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
              Selected Android Projects
            </h2>
            <p className="mt-3 text-[var(--text-secondary)] leading-relaxed text-base max-w-2xl">
              Production mobile applications, architecture implementations, and engineering solutions built with modern Kotlin and Android Jetpack.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-tertiary)] bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-[var(--border-color)]">
            <span>{androidProjects.length} Projects Configured</span>
          </div>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featured={true} />
          ))}
        </div>

        {/* Other Projects if any */}
        {otherProjects.length > 0 && (
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-6">
              Additional Android Work
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
