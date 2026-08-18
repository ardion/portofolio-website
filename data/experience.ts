export interface Experience {
  id: string;
  position: string;
  company: string;
  companyUrl?: string;
  period: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    position: 'Senior Android Developer',
    company: '[Company Name]',
    companyUrl: undefined, // Add company URL if available
    period: '[Year] — Present',
    current: true,
    description:
      '[Describe your overall role and impact here. What kind of applications did you build? What was the scale? What were the main engineering challenges you solved?]',
    responsibilities: [
      '[Add key responsibility or achievement — e.g., Led architecture refactoring from legacy MVP to Clean Architecture + MVVM]',
      '[Add key responsibility — e.g., Developed and maintained core features using Jetpack Compose]',
      '[Add key responsibility — e.g., Improved app performance by reducing startup time]',
      '[Add key responsibility — e.g., Mentored junior developers and conducted code reviews]',
      '[Add key responsibility — e.g., Collaborated with design and backend teams]',
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Android SDK',
      'Clean Architecture',
      'Coroutines',
      'Flow',
      'Koin',
      'Retrofit',
      'Room',
    ],
  },
  {
    id: 'exp-2',
    position: 'Android Developer',
    company: '[Previous Company Name]',
    companyUrl: undefined,
    period: '[Year] — [Year]',
    current: false,
    description:
      '[Describe your role here. What type of company was it? What Android applications did you work on?]',
    responsibilities: [
      '[Add responsibility — e.g., Built new features for the main Android application]',
      '[Add responsibility — e.g., Integrated third-party SDKs and REST APIs]',
      '[Add responsibility — e.g., Wrote unit and integration tests]',
      '[Add responsibility — e.g., Participated in sprint planning and agile processes]',
    ],
    technologies: [
      'Kotlin',
      'Java',
      'Android SDK',
      'MVVM',
      'RxJava',
      'Retrofit',
      'Room',
      'Hilt',
    ],
  },
  {
    id: 'exp-3',
    position: 'Android Developer',
    company: '[Company Name]',
    companyUrl: undefined,
    period: '[Year] — [Year]',
    current: false,
    description:
      '[Describe your early career role. What applications did you work on? What did you learn?]',
    responsibilities: [
      '[Add responsibility]',
      '[Add responsibility]',
      '[Add responsibility]',
    ],
    technologies: [
      'Kotlin',
      'Java',
      'Android SDK',
      'MVP',
      'Retrofit',
      'SQLite',
    ],
  },
];
