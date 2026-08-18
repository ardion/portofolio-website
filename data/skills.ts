export interface SkillCategory {
  id: string;
  title: string;
  description?: string;
  skills: string[];
  priority: 'primary' | 'secondary' | 'tertiary';
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'android',
    title: 'Android Development',
    description: 'Core platform expertise',
    priority: 'primary',
    skills: [
      'Kotlin',
      'Android SDK',
      'Jetpack Compose',
      'XML Layouts',
      'RecyclerView',
      'ConstraintLayout',
      'ViewBinding',
      'Android Jetpack',
      'WorkManager',
      'Navigation Component',
      'DataStore',
      'CameraX',
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & Patterns',
    description: 'Scalable engineering approaches',
    priority: 'primary',
    skills: [
      'Clean Architecture',
      'MVVM',
      'MVI',
      'MVP',
      'Modularization',
      'SOLID Principles',
      'Design Patterns',
      'Repository Pattern',
      'Use Cases',
    ],
  },
  {
    id: 'async',
    title: 'Async & Reactive',
    description: 'Concurrency and reactive programming',
    priority: 'primary',
    skills: [
      'Kotlin Coroutines',
      'Kotlin Flow',
      'StateFlow',
      'SharedFlow',
      'RxJava',
      'RxKotlin',
      'LiveData',
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    description: 'API communication',
    priority: 'primary',
    skills: ['Retrofit', 'OkHttp', 'REST API', 'JSON / Gson', 'Moshi', 'GraphQL'],
  },
  {
    id: 'di',
    title: 'Dependency Injection',
    priority: 'primary',
    skills: ['Koin', 'Hilt', 'Dagger 2'],
  },
  {
    id: 'storage',
    title: 'Storage & Database',
    priority: 'secondary',
    skills: ['Room', 'SQLite', 'DataStore', 'SharedPreferences', 'Firebase Firestore'],
  },
  {
    id: 'testing',
    title: 'Testing',
    priority: 'secondary',
    skills: [
      'Unit Testing',
      'JUnit',
      'Mockito',
      'MockK',
      'UI Testing',
      'Espresso',
      'Compose Testing',
    ],
  },
  {
    id: 'web',
    title: 'Web & Backend',
    priority: 'tertiary',
    skills: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'HTML',
      'CSS',
      'Node.js',
      'Express',
      'MySQL',
      'Python',
      'REST API Design',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    priority: 'secondary',
    skills: [
      'Android Studio',
      'Git',
      'GitHub',
      'Gradle',
      'CI/CD',
      'Firebase',
      'Figma',
      'Postman',
      'Jira',
    ],
  },
];

// Android stack grouped for the dedicated section
export const androidStack = [
  {
    group: 'Language',
    items: ['Kotlin', 'Java'],
  },
  {
    group: 'UI Framework',
    items: ['Jetpack Compose', 'XML / View System', 'ConstraintLayout', 'RecyclerView'],
  },
  {
    group: 'Architecture',
    items: ['Clean Architecture', 'MVVM', 'MVI', 'Modularization'],
  },
  {
    group: 'Async & Reactive',
    items: ['Coroutines', 'Flow / StateFlow', 'RxJava / RxKotlin'],
  },
  {
    group: 'Networking',
    items: ['Retrofit', 'OkHttp', 'Gson / Moshi'],
  },
  {
    group: 'Dependency Injection',
    items: ['Koin', 'Hilt / Dagger 2'],
  },
  {
    group: 'Persistence',
    items: ['Room', 'DataStore', 'SQLite'],
  },
  {
    group: 'Testing',
    items: ['JUnit', 'Mockito / MockK', 'Espresso', 'Compose Testing'],
  },
];
