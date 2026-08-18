import { profile } from '@/data/profile';
import Button from '@/components/ui/Button';
import { FileDown, ArrowRight } from 'lucide-react';

export default function ResumeCTA() {
  return (
    <section className="section-padding bg-[var(--bg-surface)] border-t border-[var(--border-color)] relative">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto rounded-2xl border border-[rgba(61,220,132,0.3)] bg-gradient-to-b from-[rgba(61,220,132,0.05)] to-transparent p-8 md:p-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-3">
            Career Overview
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
            Want to know more about my experience?
          </h2>
          <p className="text-base text-[var(--text-secondary)] max-w-xl mx-auto mb-8 leading-relaxed">
            Download my comprehensive resume for a detailed breakdown of my technical projects, architectural achievements, and work history.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href={profile.resumeUrl} variant="primary" size="lg">
              <FileDown size={16} />
              Download Resume
            </Button>
            <Button href="#experience" variant="secondary" size="lg">
              View Work Timeline
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
