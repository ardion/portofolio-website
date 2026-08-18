export interface WebProject {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: 'Web' | 'Backend' | 'Full-Stack' | 'Tool';
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  status: 'Live' | 'In Development' | 'Archived' | 'Personal';
  year: string;
}

export const webProjects: WebProject[] = [
  {
    id: 'web-1',
    slug: 'web-project-one',
    name: '[Web Project 1]',
    shortDescription: '[Brief description of this web application or website]',
    description: '[More detailed description of the project and your contributions]',
    category: 'Full-Stack',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    githubUrl: undefined,
    liveUrl: undefined,
    status: 'Live',
    year: '[Year]',
  },
  {
    id: 'web-2',
    slug: 'web-project-two',
    name: '[Backend / API Project]',
    shortDescription: '[Brief description of this backend or API project]',
    description: '[Description]',
    category: 'Backend',
    technologies: ['Node.js', 'Express', 'MySQL', 'REST API'],
    githubUrl: undefined,
    liveUrl: undefined,
    status: 'Personal',
    year: '[Year]',
  },
  {
    id: 'web-3',
    slug: 'web-project-three',
    name: '[Web Project 3]',
    shortDescription: '[Brief description]',
    description: '[Description]',
    category: 'Web',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: undefined,
    liveUrl: undefined,
    status: 'Personal',
    year: '[Year]',
  },
];
