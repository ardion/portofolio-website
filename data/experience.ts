import type { TechKey } from '@/components/ui/TechIcon';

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
  /** Logos shown on the home page, picked by hand (see components/ui/TechIcon.tsx). */
  stack: TechKey[];
  /** Slugs of projects built in this role, linked from the home page. */
  projects: string[];
}

export const experiences: Experience[] = [
  {
    id: 'exp-btn',
    position: 'Android Developer',
    company: 'PT. Bank Tabungan Negara (Persero), Tbk.',
    companyUrl: 'https://www.btn.co.id',
    period: 'Apr 2026 – Present',
    current: true,
    description:
      'Building the balé by BTN super app, Bank BTN\'s all-in-one digital banking app used by millions of customers across Indonesia. Native Kotlin, Jetpack Compose, and multi-module Clean Architecture, with one sign-on across Property, Merchant, Business, Residence, and Priority Banking.',
    responsibilities: [
      'Develop and maintain feature modules across the balé by BTN Super App ecosystem using Kotlin and Jetpack Compose',
      'Implement secure financial transaction flows with PIN encryption and certificate pinning compliant with OJK banking regulations',
      'Build real-time balance and transaction screens with Kotlin Coroutines and StateFlow',
      'Help keep the app stable by monitoring Firebase Crashlytics and fixing crashes',
      'Collaborate with cross-functional teams across banking domains (Property, Merchant, Residence, Business) within the multi-module architecture',
    ],
    stack: ['kotlin', 'compose', 'firebase'],
    projects: ['bale-by-btn'],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Clean Architecture',
      'Multi-Module',
      'MVVM',
      'Hilt',
      'Coroutines',
      'StateFlow',
      'Retrofit',
      'Room DB',
      'Firebase',
      'CI/CD',
    ],
  },
  {
    id: 'exp-telkominfra',
    position: 'Full-Stack Developer',
    company: 'PT. Infrastruktur Telekomunikasi Indonesia (Telkominfra)',
    companyUrl: undefined,
    period: 'Apr 2025 – Mar 2026',
    current: false,
    description:
      'Built and maintained Telkom Indonesia\'s internal web apps, native Android apps, and automation bots, working on both front end and back end to support telecom infrastructure operations.',
    responsibilities: [
      'Built and maintained enterprise web applications for operational support using CodeIgniter 4 (PHP MVC) and MySQL',
      'Developed native Android applications for field crew operations and management dashboards',
      'Built automation bots that take repetitive internal tasks off people\'s hands',
      'Handled full-stack responsibilities across both front-end (Bootstrap, JavaScript) and back-end (PHP, REST API) development',
      'Maintained and operated ASTIO (attendance, skill evaluation, operator scheduling) and MONITA (ticket dispatching, SLA analytics) enterprise platforms',
    ],
    stack: ['php', 'codeigniter', 'mysql', 'javascript', 'kotlin'],
    projects: ['astio', 'monita', 'booking-meeting-multiplatform'],
    technologies: [
      'CodeIgniter 4',
      'PHP',
      'MySQL',
      'JavaScript',
      'Bootstrap',
      'REST API',
      'Kotlin',
      'Android SDK',
      'Leaflet.js',
      'Highcharts',
      'Automation',
      'Kotlin Multiplatform (KMP)',
    ],
  },
  {
    id: 'exp-telkom',
    position: 'Mobile Developer',
    company: 'PT. Telekomunikasi Indonesia, Tbk.',
    companyUrl: 'https://www.telkom.co.id',
    period: 'Jan 2021 – Mar 2025',
    current: false,
    description:
      'Mobile developer in Telkom Indonesia\'s digital engineering division. Built enterprise Android apps, maintained the Legion design system, and worked on performance, security, and internal developer tools across several Android teams.',
    // Mirrors the Telkom section of the CV, item for item
    responsibilities: [
      'Developed new apps and new features',
      'Upgraded dependencies and adopted new technology to keep the apps up to date',
      'Kept the apps secure',
      'Checked and fixed the Firebase setup in our apps (Analytics, Crashlytics, Remote Config, and others)',
      'Maintained app performance and fixed memory leaks',
      'Got every developer on the team using Clean Architecture and SOLID principles',
      'Maintained the team repository',
      'Built the Legion design system (components and foundations) for XML Views and Jetpack Compose',
      'Created internal tools that help developers build Android apps faster, such as the Figma to Android Code Generator',
      'Led the developer team and ran knowledge-sharing sessions',
    ],
    stack: ['kotlin', 'compose', 'python', 'firebase', 'figma'],
    projects: ['mytens-care', 'legion-design-system', 'figma-to-android-generator'],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'XML Views',
      'Clean Architecture',
      'MVVM',
      'SOLID',
      'Hilt',
      'Coroutines',
      'StateFlow',
      'Retrofit',
      'OkHttp',
      'Room DB',
      'Firebase',
      'LeakCanary',
      'Modularization',
      'CI/CD',
      'Design System',
    ],
  },
];

