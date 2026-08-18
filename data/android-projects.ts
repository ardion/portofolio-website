export interface AndroidProject {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: 'Android' | 'Mobile' | 'SDK' | 'Library';
  featured: boolean;

  // Detail page
  role: string;
  myRole: string;
  technicalChallenges: string[];
  architectureDescription: string;
  architectureLayers: { name: string; description: string }[];
  keyDecisions: { title: string; description: string }[];

  // Tech
  technologies: string[];
  primaryLanguage: 'Kotlin' | 'Java' | 'Kotlin + Java';

  // Links — leave undefined if not available
  githubUrl?: string;
  playStoreUrl?: string;
  demoUrl?: string;

  // Screenshots — place images in /public/projects/[slug]/
  // Leave as empty array if no screenshots yet
  screenshots: string[];
  coverImage?: string;

  // Status
  status: 'Production' | 'In Development' | 'Open Source' | 'Personal';
  year: string;
}

export const androidProjects: AndroidProject[] = [
  {
    id: 'android-1',
    slug: 'project-one',
    name: '[Android Project 1]',
    shortDescription:
      '[A brief one-line description of this Android application — what it does and who it is for]',
    description:
      '[A more detailed description of the application. Explain its purpose, the problem it solves, its target audience, and its scale. 2–3 sentences.]',
    category: 'Android',
    featured: true,

    role: 'Lead Android Developer',
    myRole:
      '[Describe your specific role and contributions on this project. Were you the sole developer? Did you lead a team? What were your key contributions?]',
    technicalChallenges: [
      '[Technical challenge 1 — e.g., Implementing efficient offline sync with conflict resolution]',
      '[Technical challenge 2 — e.g., Optimizing RecyclerView performance for large data sets]',
      '[Technical challenge 3 — e.g., Managing complex UI state with multiple data sources]',
    ],
    architectureDescription:
      'This project follows Clean Architecture principles with a clear separation between Presentation, Domain, and Data layers. The ViewModel manages UI state using StateFlow, Use Cases encapsulate business logic, and the Repository pattern provides a single source of truth for data.',
    architectureLayers: [
      { name: 'Presentation', description: 'Jetpack Compose UI, ViewModels, UI State' },
      { name: 'Domain', description: 'Use Cases, Domain Models, Repository Interfaces' },
      { name: 'Data', description: 'Repository Impl, Remote (Retrofit), Local (Room)' },
    ],
    keyDecisions: [
      {
        title: '[Key Decision 1 Title]',
        description:
          '[Explain why you chose a particular technology or pattern — e.g., Chose Koin over Hilt for faster build times in this specific project context]',
      },
      {
        title: '[Key Decision 2 Title]',
        description: '[Explanation]',
      },
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Clean Architecture',
      'MVVM',
      'Coroutines',
      'Flow',
      'Retrofit',
      'Room',
      'Koin',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    playStoreUrl: undefined,
    screenshots: [],
    status: 'Production',
    year: '[Year]',
  },
  {
    id: 'android-2',
    slug: 'project-two',
    name: '[Android Project 2]',
    shortDescription: '[Brief description of project 2]',
    description: '[Full description of project 2]',
    category: 'Android',
    featured: true,

    role: 'Android Developer',
    myRole: '[Your role description]',
    technicalChallenges: [
      '[Challenge 1]',
      '[Challenge 2]',
    ],
    architectureDescription:
      '[Describe the architecture used in this project]',
    architectureLayers: [
      { name: 'Presentation', description: 'XML Views, ViewModels, LiveData' },
      { name: 'Domain', description: 'Use Cases, Business Logic' },
      { name: 'Data', description: 'Repositories, API, Local Database' },
    ],
    keyDecisions: [
      {
        title: '[Key Decision]',
        description: '[Explanation]',
      },
    ],
    technologies: [
      'Kotlin',
      'XML',
      'MVVM',
      'LiveData',
      'Retrofit',
      'Room',
      'Hilt',
      'RxJava',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    playStoreUrl: undefined,
    screenshots: [],
    status: 'Production',
    year: '[Year]',
  },
  {
    id: 'android-3',
    slug: 'project-three',
    name: '[Android Project 3]',
    shortDescription: '[Brief description of project 3]',
    description: '[Full description of project 3]',
    category: 'Android',
    featured: true,

    role: 'Android Developer',
    myRole: '[Your role description]',
    technicalChallenges: [
      '[Challenge 1]',
      '[Challenge 2]',
    ],
    architectureDescription: '[Architecture description]',
    architectureLayers: [
      { name: 'Presentation', description: 'Compose, ViewModels' },
      { name: 'Domain', description: 'Use Cases' },
      { name: 'Data', description: 'Repository, Network, Cache' },
    ],
    keyDecisions: [
      {
        title: '[Key Decision]',
        description: '[Explanation]',
      },
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Coroutines',
      'Flow',
      'Retrofit',
      'Koin',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    playStoreUrl: undefined,
    screenshots: [],
    status: 'Production',
    year: '[Year]',
  },
  {
    id: 'android-4',
    slug: 'project-four',
    name: '[Android Project 4]',
    shortDescription: '[Brief description]',
    description: '[Full description]',
    category: 'Android',
    featured: false,

    role: 'Android Developer',
    myRole: '[Your role]',
    technicalChallenges: ['[Challenge 1]'],
    architectureDescription: '[Architecture]',
    architectureLayers: [
      { name: 'Presentation', description: 'XML, ViewModel' },
      { name: 'Data', description: 'Repository, Network' },
    ],
    keyDecisions: [],
    technologies: ['Kotlin', 'XML', 'MVVM', 'Retrofit', 'Room'],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    playStoreUrl: undefined,
    screenshots: [],
    status: 'Production',
    year: '[Year]',
  },
  {
    id: 'android-5',
    slug: 'project-five',
    name: '[Android Project 5]',
    shortDescription: '[Brief description]',
    description: '[Full description]',
    category: 'Android',
    featured: false,

    role: 'Android Developer',
    myRole: '[Your role]',
    technicalChallenges: ['[Challenge 1]'],
    architectureDescription: '[Architecture]',
    architectureLayers: [
      { name: 'Presentation', description: 'Compose, ViewModel' },
      { name: 'Domain', description: 'Use Cases' },
      { name: 'Data', description: 'Repository' },
    ],
    keyDecisions: [],
    technologies: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Koin'],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    playStoreUrl: undefined,
    screenshots: [],
    status: 'Personal',
    year: '[Year]',
  },
];

export const featuredAndroidProjects = androidProjects.filter((p) => p.featured);
