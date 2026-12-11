import ProjectGrid from '@/components/ui/ProjectGrid';
import ButtonLink from '@/components/ui/Button';
import Reveal from '@/components/motion/Reveal';
import { androidSummaries, webSummaries } from '@/lib/projects';
import HomeSection from './HomeSection';
import SectionHead from './SectionHead';

export default function HomeProjects() {
  return (
    <HomeSection id="projects" className="border-t border-line/60">
      <SectionHead
        id="projects"
        index="02"
        label="Projects"
        title="Selected work"
        className="mb-10 md:mb-12"
        aside={
          <ButtonLink href="/projects" variant="secondary">
            Projects page
          </ButtonLink>
        }
      />
      <Reveal delay={0.1}>
        <ProjectGrid android={androidSummaries} web={webSummaries} />
      </Reveal>
    </HomeSection>
  );
}
