import { androidProjects } from '@/data/android-projects';
import { webProjects } from '@/data/web-projects';

export interface ProjectSummary {
  slug: string;
  name: string;
  organization?: string;
  year: string;
  category: string;
  status: string;
  shortDescription: string;
  coverImage?: string;
  technologies: string[];
}

// Current production work first, personal projects last.
const ORDER = [
  'bale-by-btn',
  'mytens-care',
  'legion-design-system',
  'figma-to-android-generator',
  'booking-meeting-multiplatform',
  'angkasa-app',
];

const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

export const androidSummaries: ProjectSummary[] = [...androidProjects].sort(
  (a, b) => rank(a.slug) - rank(b.slug)
);

export const webSummaries: ProjectSummary[] = webProjects;

export const allSummaries: ProjectSummary[] = [...androidSummaries, ...webSummaries];
