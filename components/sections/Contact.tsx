import { profile } from '@/data/profile';
import Button from '@/components/ui/Button';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

export default function Contact() {
  return (
    <section id="contact" className="section-padding border-t border-[var(--border-color)] relative">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          {/* Status Indicator */}
          {profile.available && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-subtle)] border border-[rgba(61,220,132,0.3)] mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="font-mono text-xs text-[var(--accent)] font-medium">
                Open to Opportunities &amp; Projects
              </span>
            </div>
          )}

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-6">
            Let&apos;s build something great.
          </h2>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-10 max-w-xl mx-auto">
            I&apos;m open to discussing Android development roles, architectural consulting, mobile engineering projects, and interesting technical challenges.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Button
              href={`mailto:${profile.email}`}
              variant="primary"
              size="lg"
              aria-label="Send email to developer"
            >
              <Mail size={16} />
              Email Me
            </Button>
            <Button
              href={profile.linkedin}
              variant="secondary"
              size="lg"
              external
              aria-label="Visit LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
              LinkedIn
            </Button>
            <Button
              href={profile.github}
              variant="secondary"
              size="lg"
              external
              aria-label="Visit GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </Button>
          </div>

          {/* Email direct note */}
          <div className="inline-block p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
            <p className="text-xs font-mono text-[var(--text-tertiary)] mb-1">
              Direct Contact
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-sm text-[var(--accent)] hover:underline font-medium"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
