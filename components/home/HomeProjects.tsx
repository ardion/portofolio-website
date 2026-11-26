import ProjectGrid from '@/components/ui/ProjectGrid';
import Reveal from '@/components/motion/Reveal';
import WordReveal from '@/components/motion/WordReveal';
import { androidSummaries, webSummaries } from '@/lib/projects';
import HomeSection from './HomeSection';

export default function HomeProjects() {
  return (
    <HomeSection id="projects" className="border-t border-line">
      <div className="mb-8 md:mb-10">
        <Reveal>
          <p className="font-mono text-xs text-ink-3">Projects</p>
        </Reveal>
        <WordReveal
          id="projects-title"
          text="Selected work"
          className="mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.025em] sm:text-6xl"
        />
      </div>
      <Reveal delay={0.1}>
        <ProjectGrid android={androidSummaries} web={webSummaries} />
      </Reveal>
    </HomeSection>
  );
}
