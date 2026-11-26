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
    title: 'Android & Multiplatform',
    description: 'Core platform expertise',
    priority: 'primary',
    skills: [
      'Kotlin',
      'Kotlin Multiplatform (KMP)',
      'Android SDK',
      'Jetpack Compose',
      'Compose Multiplatform',
      'XML Layouts',
      'RecyclerView',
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
    skills: ['Retrofit', 'Ktor Client', 'OkHttp', 'REST API', 'JSON / Gson', 'Moshi', 'GraphQL'],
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
    id: 'security',
    title: 'Mobile Security',
    description: 'App hardening & data protection',
    priority: 'secondary',
    skills: [
      'SSL Pinning',
      'Code Obfuscation',
      'SQLCipher',
      'EncryptedSharedPreferences',
      'Biometric Auth',
      'ProGuard / R8',
      'Root Detection',
    ],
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
  {
    id: 'statistics',
    title: 'Statistics & Data Analysis',
    description: 'Statistical modeling and research',
    priority: 'tertiary',
    skills: ['R', 'Python', 'C++', 'Data Analysis', 'SPSS', 'EViews'],
  },
];

// Android stack grouped for the dedicated section
export const androidStack = [
  {
    group: 'Language & Platform',
    items: ['Kotlin', 'Kotlin Multiplatform (KMP)', 'Java'],
  },
  {
    group: 'UI Framework',
    items: ['Jetpack Compose', 'Compose Multiplatform', 'XML / View System'],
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
    items: ['Retrofit', 'Ktor Client', 'OkHttp', 'Gson / Moshi'],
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
