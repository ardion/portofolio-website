import Link from 'next/link';
import { profile } from '@/data/profile';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-surface)] py-12">
      <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left branding */}
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <Link
            href="/"
            className="text-base font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
          >
            {profile.name}
          </Link>
          <p className="text-xs text-[var(--text-tertiary)]">
            {profile.title} • {profile.subtitle}
          </p>
        </div>

        {/* Center / Copyright */}
        <div className="text-xs text-[var(--text-tertiary)] text-center">
          <p>© {currentYear} {profile.name}. All rights reserved.</p>
          <p className="mt-1 font-mono text-[11px] opacity-75">
            Built with Next.js, React &amp; Tailwind CSS
          </p>
        </div>

        {/* Right Social Links */}
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-8 h-8 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-2)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-8 h-8 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-2)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send Email"
            className="w-8 h-8 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-2)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
