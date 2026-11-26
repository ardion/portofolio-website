import { AndroidProject } from './android-projects';

export interface WebProject {
  id: string;
  slug: string;
  name: string;
  organization?: string;
  role?: string;
  shortDescription: string;
  description: string;
  category: 'Web' | 'Backend' | 'Full-Stack' | 'Tool';
  technologies: string[];
  features?: string[];
  githubUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  screenshots?: { title: string; src: string }[];
  status: 'Live' | 'In Development' | 'Archived' | 'Personal';
  year: string;
}

export const webProjects: WebProject[] = [
  {
    id: 'astio',
    slug: 'astio',
    name: 'ASTIO — Enterprise HR & Attendance Portal',
    organization: 'PT. Telkom Indonesia',
    role: 'Full Stack Developer (Development & Maintenance)',
    shortDescription:
      'Enterprise workforce management and HR platform powering geo-fenced attendance, monthly technical evaluations, corporate announcements, unit ticket metrics, and operator shift rostering.',
    description:
      'ASTIO is an enterprise internal management platform developed for PT. Telkom Indonesia, Tbk. Built with CodeIgniter 4 (PHP MVC), MySQL, and Leaflet.js geospatial mapping, ASTIO powers end-to-end workforce operations across Telkom engineering units through 5 core pillars:',
    features: [
      'Attendance & Geolocation Check-In: Real-time clock-in/clock-out tracking with GPS geofencing, webcam selfie verification, automated distance calculation to office via Leaflet.js, health status indicators (Healthy/Unwell), and flexible work mode selection (WFO/WFH/WFS).',
      'Monthly Technical Skill Evaluation (PNP Test): Automated online examination portal designed to assess, score, and monitor monthly technical competency benchmarks across field engineering crews.',
      'Corporate Information & E-Library: Centralized corporate communication hub for distributing internal company announcements, policy updates, operational SOPs, and technical document repositories.',
      'Unit & Personal Ticket Performance: Real-time analytics dashboard tracking network fault resolution volume, mean time to resolve (MTTR), and individual versus unit-level performance KPIs.',
      'Operator Shift Rostering & Overtime: Dynamic 24/7 operator scheduling engine with automated shift rotation and end-to-end digital overtime (Lembur) submission and approval workflows.',
    ],
    category: 'Full-Stack',
    technologies: [
      'CodeIgniter 4',
      'PHP (MVC)',
      'MySQL',
      'Leaflet.js Maps',
      'JavaScript (ES6)',
      'Bootstrap',
      'HTML5 Geolocation',
      'WebCam API',
    ],
    githubUrl: undefined,
    liveUrl: 'https://astio.telkom.co.id',
    coverImage: '/projects/astio/cover.jpg',
    screenshots: [
      { title: 'Crew Attendance Check-In', src: '/projects/astio/cover.jpg' },
      { title: 'Admin Attendance & GPS Map', src: '/projects/astio/screenshot-2.jpg' },
    ],
    status: 'Live',
    year: '2022 — Present',
  },
  {
    id: 'monita',
    slug: 'monita',
    name: 'MONITA — Network Ticket Distribution & Analytics',
    organization: 'PT. Telkom Indonesia',
    role: 'Full Stack Developer (Development & Maintenance)',
    shortDescription:
      'Automated nationwide network fault ticket dispatching platform with intelligent crew workload balancing, handling duration SLA tracking, and executive monthly performance analytics.',
    description:
      'MONITA (Monita Reborn) is an operational dispatcher and performance analytics platform engineered for PT. Telkom Indonesia, Tbk. Built using CodeIgniter 4 (PHP MVC), MySQL, and Highcharts, MONITA automates the nationwide distribution of network fault tickets across Indonesia evenly to field engineering crews, tracks resolution SLAs in real-time, and generates multi-dimensional operational intelligence reports.',
    features: [
      'Nationwide Automated Ticket Dispatch: Intelligently distributes incoming telecommunication fault tickets across all Indonesian regional territories evenly to available engineering crews based on real-time availability states (Online/Idle/Allocated).',
      'Handling Duration & SLA Tracking: Continuously tracks ticket resolution durations, idle times, and crew break periods while actively monitoring strict SLA thresholds (<24H, >24H, >36H, >48H, >72H).',
      'Executive Work Performance Dashboards: Interactive charting dashboards delivering operational visibility through 30-minute interval ticket volume trends, per-user daily/monthly throughput, and annual comparative analytics.',
    ],
    category: 'Full-Stack',
    technologies: [
      'CodeIgniter 4',
      'PHP (MVC)',
      'MySQL',
      'Highcharts / Chart.js',
      'REST API',
      'JavaScript (ES6)',
      'Bootstrap',
    ],
    githubUrl: undefined,
    liveUrl: 'https://monita.telkom.co.id',
    coverImage: '/projects/monita/cover.jpg',
    screenshots: [
      { title: 'Executive Analytics Dashboard', src: '/projects/monita/cover.jpg' },
      { title: 'Inbox Dispatch & Ticket Table', src: '/projects/monita/screenshot-2.jpg' },
    ],
    status: 'Live',
    year: '2022 — Present',
  },
];

export const webProjectDetails: AndroidProject[] = [
  {
    id: 'astio',
    slug: 'astio',
    name: 'ASTIO — Enterprise HR & Operational Attendance Portal',
    organization: 'PT. Telkom Indonesia',
    shortDescription:
      'Enterprise workforce management and HR platform powering geo-fenced attendance, monthly technical evaluations, corporate announcements, unit ticket metrics, and operator shift rostering.',
    description:
      'ASTIO is an enterprise internal management and operational web platform developed for PT. Telkom Indonesia. Built with CodeIgniter 4 (PHP MVC), MySQL, Leaflet.js Maps, and Bootstrap, ASTIO powers end-to-end workforce operations, field crew monitoring, and corporate administration across Telkom engineering units.',
    features: [
      'Attendance & Geolocation Check-In: Real-time clock-in/out tracking with GPS geofencing, webcam selfie verification, automated distance calculation via Leaflet.js, and work mode selection (WFO/WFH/WFS).',
      'Monthly Technical Skill Evaluation (PNP Test): Automated online examination portal designed to assess and monitor monthly technical competency benchmarks across field engineering crews.',
      'Corporate Information Hub & E-Library: Centralized corporate communication hub for distributing internal company announcements, policy updates, and technical SOP repositories.',
      'Unit & Personal Ticket Performance: Real-time analytics dashboard tracking network fault resolution volume, mean time to resolve (MTTR), and individual versus unit-level performance KPIs.',
      'Operator Shift Rostering & Overtime: Dynamic 24/7 operator scheduling engine with automated shift rotation and end-to-end digital overtime submission and approval workflows.',
    ],
    category: 'Full-Stack',
    featured: false,

    role: 'Full Stack Developer (Development & Maintenance)',
    myRole:
      'Spearheaded the full-lifecycle development and ongoing operational maintenance of the ASTIO enterprise platform. Engineered the geo-fenced attendance system with Leaflet.js and HTML5 camera integration, optimized high-throughput MySQL indexing for millions of attendance records, built the online PNP evaluation system with automated grading, implemented the 24/7 operator rostering module, and ensured high availability across corporate servers.',
    technicalChallenges: [
      'Geofencing Accuracy & Spoofing Prevention: Implemented dual-layer location validation using the HTML5 Geolocation API combined with server-side spatial coordinate verification in CodeIgniter 4 to eliminate GPS spoofing during check-ins.',
      'Peak Hour Attendance Concurrency: Designed efficient MySQL database schemas and indexing structures to smoothly process thousands of simultaneous clock-in/out requests during shift transitions without latency or connection bottlenecks.',
      'High-Density Geospatial Map Rendering: Rendered hundreds of active crew location markers and office geofence boundaries on interactive Leaflet.js maps with optimized client-side performance.',
      'Role-Based Multi-Tier Access Control: Implemented granular RBAC permission schemes separating Super Administrators, Regional Unit Leads, Operators, and Field Technicians within a unified system.',
    ],
    architectureDescription:
      'ASTIO utilizes the Model-View-Controller (MVC) architectural pattern within CodeIgniter 4. The Controller layer governs HTTP routing, session security, and data validation; Models abstract queries to an indexed MySQL relational database; and the View layer presents a responsive interface powered by Bootstrap, interactive Leaflet.js mapping, and native HTML5 camera capture APIs.',
    architectureLayers: [
      {
        name: 'Presentation & UI Layer (View)',
        description:
          'Responsive Bootstrap 5 Interface, Leaflet.js Geospatial Mapping, WebCam API Photo Verification, Dynamic AJAX DataTables',
      },
      {
        name: 'Application Logic (Controller & Services)',
        description:
          'CodeIgniter 4 Controllers, Session Auth Middleware, Geo-Distance Haversine Calculation Engine, PNP Test Auto-Grader',
      },
      {
        name: 'Persistence & Database Layer (Model)',
        description:
          'CodeIgniter 4 Models, MySQL Relational Database, High-Throughput Log Indexing, Normalized Schemas',
      },
      {
        name: 'Enterprise Infrastructure',
        description:
          'Internal Telkom Server Cluster, HTTPS TLS Encryption, Automated Cron Backups, Multi-Environment Configs',
      },
    ],
    keyDecisions: [
      {
        title: 'CodeIgniter 4 MVC Architecture',
        description:
          'Chosen for its minimal server footprint, ultra-fast execution time, and robust MVC separation that simplifies ongoing maintenance and module expansion.',
      },
      {
        title: 'Leaflet.js & OpenStreetMap Integration',
        description:
          'Leveraged Leaflet.js to deliver interactive geospatial mapping and precise distance calculations without incurring recurring third-party API licensing costs.',
      },
      {
        title: 'Client-Side Camera Compression',
        description:
          'Implemented in-browser image compression before upload to conserve mobile bandwidth for field crews and optimize enterprise server storage.',
      },
      {
        title: 'Automated Examination Engine',
        description:
          'Built an automated PNP question bank and scoring engine, enabling instant grade computation and executive reporting transparency.',
      },
    ],
    technologies: [
      'CodeIgniter 4',
      'PHP (MVC)',
      'MySQL',
      'Leaflet.js Maps',
      'JavaScript (ES6)',
      'Bootstrap',
      'HTML5 Geolocation',
      'WebCam API',
      'CSS3',
    ],
    primaryLanguage: 'PHP + JavaScript',
    githubUrl: undefined,
    liveUrl: 'https://astio.telkom.co.id',
    playStoreUrl: undefined,
    screenshots: [
      '/projects/astio/cover.jpg',
      '/projects/astio/screenshot-2.jpg',
    ],
    coverImage: '/projects/astio/cover.jpg',
    previewType: 'desktop',
    status: 'Live',
    year: '2022 — Present',
  },
  {
    id: 'monita',
    slug: 'monita',
    name: 'MONITA — Network Ticket Distribution & Analytics',
    organization: 'PT. Telkom Indonesia',
    shortDescription:
      'Automated nationwide network fault ticket dispatching platform with intelligent crew workload balancing, handling duration SLA tracking, and executive monthly performance analytics.',
    description:
      'MONITA (Monita Reborn) is an operational dispatcher and performance analytics platform engineered for PT. Telkom Indonesia. Built using CodeIgniter 4 (PHP MVC), MySQL, and Highcharts, MONITA automates the nationwide distribution of network fault tickets across Indonesia evenly to field engineering crews, tracks resolution SLAs in real-time, and generates multi-dimensional operational intelligence reports.',
    features: [
      'Nationwide Automated Ticket Dispatch: Intelligently distributes incoming telecommunication fault tickets across all Indonesian regional territories evenly based on real-time availability states.',
      'Handling Duration & SLA Tracking: Continuously tracks ticket resolution durations, idle times, and crew break periods while actively monitoring strict SLA thresholds (<24H, >24H, >36H, >48H, >72H).',
      'Executive Work Performance Dashboards: Interactive charting dashboards delivering operational visibility through 30-minute interval ticket volume trends, per-user daily/monthly throughput, and annual comparative analytics.',
    ],
    category: 'Full-Stack',
    featured: false,

    role: 'Full Stack Developer (Development & Maintenance)',
    myRole:
      'Spearheaded development and continuous operational maintenance for MONITA Reborn. Engineered the automated ticket distribution algorithm, designed high-performance MySQL analytical queries to aggregate large incident datasets, integrated dynamic Highcharts data visualizations, and maintained accurate SLA tracking systems for executive reporting.',
    technicalChallenges: [
      'Nationwide High-Throughput Ticket Ingestion: Handled continuous incoming streams of network fault tickets from customer service channels across Indonesia concurrently without system delay.',
      'Balanced Workload Allocation Algorithm: Developed an equitable dispatching algorithm that evaluates real-time crew states (Online, Idle, Break, or Allocated) to prevent task bottlenecks on individual engineers.',
      'High-Speed Historical Data Aggregation: Computed real-time 30-minute interval trend graphs and multi-month performance summaries from hundreds of thousands of historical tickets with sub-second page response times.',
    ],
    architectureDescription:
      'MONITA implements an MVC pattern on CodeIgniter 4 connected to a relational MySQL database. The Dispatcher module automatically allocates incoming tickets from the Inbox table to active technicians, the SLA Tracker monitors resolution durations continuously, and the Analytics dashboard provides multi-dimensional data visualizations using Highcharts and Chart.js.',
    architectureLayers: [
      {
        name: 'Executive Analytics & UI (View)',
        description:
          'Highcharts Data Visualizations, Interactive WISH Incident Tables, Action Modals, Dynamic Search Filters',
      },
      {
        name: 'Core Dispatch Engine (Controller/Service)',
        description:
          'CodeIgniter 4 MVC Controllers, Automated Ticket Allocation Algorithm, Crew State Machine, SLA Metric Calculator',
      },
      {
        name: 'Data & Incident Persistence (Model)',
        description:
          'MySQL Relational Database, High-Performance Aggregated Queries, Partitioned Incident History Tables',
      },
      {
        name: 'Enterprise Infrastructure',
        description:
          'Internal Telkom Production Servers, Automated Background Cron Schedulers, Secure Session Middleware',
      },
    ],
    keyDecisions: [
      {
        title: 'Automated Ticket Dispatching Engine',
        description:
          'Replaced manual ticket assignment with automated allocation based on real-time engineer availability, significantly reducing Mean Time to Respond (MTTR).',
      },
      {
        title: 'Multi-Dimensional Data Analytics',
        description:
          'Engineered 30-minute interval volume graphs, daily resolution stats, and monthly user benchmarks to provide complete operational visibility for regional leadership.',
      },
      {
        title: 'CodeIgniter 4 Scalable Architecture',
        description:
          'Leveraged modular CI4 architecture to cleanly separate dispatching algorithms from analytical presentation, allowing seamless feature additions.',
      },
    ],
    technologies: [
      'CodeIgniter 4',
      'PHP (MVC)',
      'MySQL',
      'Highcharts / Chart.js',
      'REST API',
      'JavaScript (ES6)',
      'Bootstrap',
      'Cron Jobs',
    ],
    primaryLanguage: 'PHP + JavaScript',
    githubUrl: undefined,
    liveUrl: 'https://monita.telkom.co.id',
    playStoreUrl: undefined,
    screenshots: [
      '/projects/monita/cover.jpg',
      '/projects/monita/screenshot-2.jpg',
    ],
    coverImage: '/projects/monita/cover.jpg',
    previewType: 'desktop',
    status: 'Live',
    year: '2022 — Present',
  },
];
