import type { Metadata } from 'next';
import PageHead from '@/components/ui/PageHead';
import ProjectGrid from '@/components/ui/ProjectGrid';
import Reveal from '@/components/motion/Reveal';
import { androidSummaries, webSummaries } from '@/lib/projects';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <>
      <PageHead
        title="Projects"
        intro={<p>Android apps and web platforms, from production banking to internal tools. Open one for the details.</p>}
      />
      <Reveal className="container-page pb-24">
        <ProjectGrid android={androidSummaries} web={webSummaries} />
      </Reveal>
    </>
  );
}
