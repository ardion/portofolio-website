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
      'Developing the flagship balé by BTN Super App, Bank BTN\'s official all-in-one digital banking platform serving millions of customers across Indonesia. Built with native Kotlin, Jetpack Compose, and multi-module Clean Architecture under a unified SSO ecosystem integrating Property, Merchant, Business, Residence, and Priority Banking services.',
    responsibilities: [
      'Develop and maintain feature modules across the balé by BTN Super App ecosystem using Kotlin and Jetpack Compose',
      'Implement secure financial transaction flows with PIN encryption and certificate pinning compliant with OJK banking regulations',
      'Engineer real-time balance and transaction dashboards using Kotlin Coroutines and StateFlow',
      'Maintain app stability, keeping the crash rate below 1% through Firebase Crashlytics monitoring',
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
      'Full-stack developer responsible for building and maintaining enterprise web applications, native Android applications, and automation bots across both front-end and back-end systems. Delivered end-to-end software solutions supporting Telkom Indonesia\'s telecommunications infrastructure operations.',
    responsibilities: [
      'Built and maintained enterprise web applications for operational support using CodeIgniter 4 (PHP MVC) and MySQL',
      'Developed native Android applications for field crew operations and management dashboards',
      'Engineered automation bots to streamline internal business processes and reduce manual workloads',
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
      'Senior Android Developer within Telkom Indonesia\'s digital engineering division, responsible for building production enterprise applications, maintaining design systems, and driving architectural excellence across multiple Android product teams. Led engineering initiatives spanning new app development, performance optimization, security hardening, and developer tooling innovation.',
    responsibilities: [
      'Developed new enterprise Android applications and shipped new features across Telkom digital products to production',
      'Upgraded dependencies and adopted latest Android technologies to keep the codebase up-to-date with industry standards',
      'Ensured application security through certificate pinning, encrypted storage, and secure API communication',
      'Managed and configured all Firebase services (Analytics, Crashlytics, Remote Config, Performance Monitoring) across production apps',
      'Maintained app performance and systematically identified and resolved memory leaks using LeakCanary and Android Profiler',
      'Championed and enforced Clean Code Architecture and SOLID principles across all development teams',
      'Served as repository maintainer, managing branching strategies, code reviews, and CI/CD pipeline health',
      'Designed and built the Legion Design System, a multi-brand UI component library for both XML Views and Jetpack Compose',
      'Created the Figma to Android Code Generator, an innovation tool automating Kotlin code generation from Figma designs to accelerate developer productivity',
      'Led developer team sessions, conducted technical knowledge sharing, and mentored junior engineers',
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

