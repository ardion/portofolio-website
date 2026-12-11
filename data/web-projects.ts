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
    name: 'ASTIO: Enterprise HR & Attendance Portal',
    organization: 'PT. Telkom Indonesia',
    role: 'Full-Stack Developer',
    shortDescription:
      'Telkom\'s internal workforce platform for geo-fenced attendance, monthly skill tests, company announcements, ticket metrics, and operator shift rosters.',
    description:
      'ASTIO is an internal platform for Telkom Indonesia\'s engineering units, built with CodeIgniter 4 (PHP MVC), MySQL, and Leaflet.js maps. It covers five areas:',
    features: [
      'Attendance & Geolocation Check-In: Clock-in and clock-out with GPS geofencing, a selfie check through the webcam, distance-to-office calculation with Leaflet.js, a health status check, and a choice of work mode (WFO/WFH/WFS).',
      'Monthly Technical Skill Evaluation (PNP Test): An online exam that scores field crews\' technical skills every month and tracks the results.',
      'Corporate Information & E-Library: One place for company announcements, policy updates, operational SOPs, and technical documents.',
      'Unit & Personal Ticket Performance: Dashboards for network fault resolution volume, mean time to resolve (MTTR), and individual versus unit KPIs.',
      'Operator Shift Rostering & Overtime: 24/7 operator schedules with automatic shift rotation, plus digital overtime (lembur) submission and approval.',
    ],
    category: 'Web',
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
    year: '2025 – 2026',
  },
  {
    id: 'monita',
    slug: 'monita',
    name: 'MONITA: Network Ticket Distribution & Analytics',
    organization: 'PT. Telkom Indonesia',
    role: 'Full-Stack Developer',
    shortDescription:
      'Nationwide dispatcher for network fault tickets that spreads work across available crews, tracks SLA handling time, and reports monthly performance.',
    description:
      'MONITA (Monita Reborn) is Telkom Indonesia\'s ticket dispatcher and performance dashboard, built with CodeIgniter 4 (PHP MVC), MySQL, and Highcharts. It spreads network fault tickets from across Indonesia evenly to field crews, tracks SLA handling time as tickets move, and produces operational reports.',
    features: [
      'Nationwide Automated Ticket Dispatch: Assigns incoming fault tickets from every region evenly, based on each crew member\'s current state (Online, Idle, Allocated).',
      'Handling Duration & SLA Tracking: Tracks resolution time, idle time, and crew breaks against SLA thresholds (<24H, >24H, >36H, >48H, >72H).',
      'Executive Work Performance Dashboards: Charts of ticket volume in 30-minute intervals, daily and monthly output per user, and year-over-year comparisons.',
    ],
    category: 'Web',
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
    year: '2025 – 2026',
  },
];

export const webProjectDetails: AndroidProject[] = [
  {
    id: 'astio',
    slug: 'astio',
    name: 'ASTIO: Enterprise HR & Operational Attendance Portal',
    organization: 'PT. Telkom Indonesia',
    shortDescription:
      'Telkom\'s internal workforce platform for geo-fenced attendance, monthly skill tests, company announcements, ticket metrics, and operator shift rosters.',
    description:
      'ASTIO is Telkom Indonesia\'s internal web platform for workforce operations, field crew monitoring, and admin work across its engineering units. It is built with CodeIgniter 4 (PHP MVC), MySQL, Leaflet.js maps, and Bootstrap.',
    features: [
      'Attendance & Geolocation Check-In: Clock-in and clock-out with GPS geofencing, a selfie check through the webcam, distance-to-office calculation with Leaflet.js, a health status check, and a choice of work mode (WFO/WFH/WFS).',
      'Monthly Technical Skill Evaluation (PNP Test): An online exam that scores field crews\' technical skills every month and tracks the results.',
      'Corporate Information & E-Library: One place for company announcements, policy updates, operational SOPs, and technical documents.',
      'Unit & Personal Ticket Performance: Dashboards for network fault resolution volume, mean time to resolve (MTTR), and individual versus unit KPIs.',
      'Operator Shift Rostering & Overtime: 24/7 operator schedules with automatic shift rotation, plus digital overtime (lembur) submission and approval.',
    ],
    category: 'Web',
    featured: false,

    role: 'Full-Stack Developer',
    myRole:
      'I built and maintained ASTIO: the geo-fenced attendance system with Leaflet.js and the browser camera, MySQL indexes that keep the attendance tables fast, the online PNP test with automatic grading, and the 24/7 operator roster module. I also kept it running on Telkom\'s internal servers.',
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
    year: '2025 – 2026',
  },
  {
    id: 'monita',
    slug: 'monita',
    name: 'MONITA: Network Ticket Distribution & Analytics',
    organization: 'PT. Telkom Indonesia',
    shortDescription:
      'Nationwide dispatcher for network fault tickets that spreads work across available crews, tracks SLA handling time, and reports monthly performance.',
    description:
      'MONITA (Monita Reborn) is Telkom Indonesia\'s ticket dispatcher and performance dashboard, built with CodeIgniter 4 (PHP MVC), MySQL, and Highcharts. It spreads network fault tickets from across Indonesia evenly to field crews, tracks SLA handling time as tickets move, and produces operational reports.',
    features: [
      'Nationwide Automated Ticket Dispatch: Assigns incoming fault tickets from every region evenly, based on each crew member\'s current state (Online, Idle, Allocated).',
      'Handling Duration & SLA Tracking: Tracks resolution time, idle time, and crew breaks against SLA thresholds (<24H, >24H, >36H, >48H, >72H).',
      'Executive Work Performance Dashboards: Charts of ticket volume in 30-minute intervals, daily and monthly output per user, and year-over-year comparisons.',
    ],
    category: 'Web',
    featured: false,

    role: 'Full-Stack Developer',
    myRole:
      'I built and maintained MONITA Reborn: the automatic ticket distribution logic, MySQL queries that aggregate large incident datasets, the Highcharts dashboards, and the SLA tracking used in management reports.',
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
    year: '2025 – 2026',
  },
];
