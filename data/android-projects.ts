export interface AndroidProject {
  id: string;
  slug: string;
  name: string;
  organization?: string;
  shortDescription: string;
  description: string;
  category: 'Android' | 'Mobile' | 'SDK' | 'Library' | 'Tool' | 'Multiplatform' | 'Full-Stack' | 'Web';
  featured: boolean;

  // Detail page
  role: string;
  myRole: string;
  technicalChallenges: string[];
  architectureDescription: string;
  architectureLayers: { name: string; description: string }[];
  keyDecisions: { title: string; description: string }[];
  features?: string[];

  // Tech
  technologies: string[];
  primaryLanguage: 'Kotlin' | 'Java' | 'Kotlin + Java' | 'PHP' | 'PHP + JavaScript';

  // Links — leave undefined if not available
  githubUrl?: string;
  playStoreUrl?: string;
  demoUrl?: string;
  liveUrl?: string;
  docsUrl?: string;
  apkUrl?: string;
  videoUrl?: string;
  customLinks?: { title: string; url: string; variant?: 'primary' | 'secondary' }[];

  // Screenshots — place images in /public/projects/[slug]/
  // Leave as empty array if no screenshots yet
  screenshots: string[];
  mobileScreenshots?: string[];
  desktopScreenshots?: string[];
  coverImage?: string;
  previewType?: 'mobile' | 'desktop' | 'hybrid';

  // Status
  status: 'Production' | 'In Development' | 'Open Source' | 'Personal' | 'Live' | 'Archived';
  year: string;
}

export const androidProjects: AndroidProject[] = [
  {
    id: 'mytens-care',
    slug: 'mytens-care',
    name: 'MyTENS Care',
    organization: 'PT. Telkom Indonesia',
    shortDescription:
      'Telkom Indonesia\'s Android app for monitoring internet performance and handling errors in Telkom\'s systems.',
    description:
      'MyTENS Care is Telkom Indonesia\'s Android app for monitoring internet performance and handling errors in Telkom\'s systems. It is built with native Kotlin on Clean Architecture and MVVM, with Jetpack Compose screens and Firebase for analytics, remote config, and crash reporting.',
    category: 'Android',
    featured: true,

    role: 'Android Developer (Junior to Mid-level)',
    myRole:
      'I worked on the native Kotlin app across its stack: Clean Architecture with MVVM, Hilt dependency injection, modularization, Jetpack Compose screens, reactive programming, and networking. I also worked on its performance and security, Firebase Analytics, Remote Config, and Crashlytics, and the continuous integration setup.',
    technicalChallenges: [
      'Modularization & Scalability: Structured the project into independent feature modules and core libraries to ensure clean boundary separation and fast incremental builds.',
      'Offline Resilience & Data Sync: Engineered a robust offline-first caching mechanism to allow field engineers to create and review trouble tickets seamlessly during network dead zones.',
      'Real-time Network Telemetry & Fault Monitoring: Handled high-throughput telemetry streams using Kotlin Flow and StateFlow to maintain smooth 60fps dashboard rendering.',
      'Enterprise-grade Security: Implemented secure token storage, API request signing, certificate pinning, and encrypted local storage.',
    ],
    architectureDescription:
      'MyTENS Care strictly follows Clean Architecture principles with Unidirectional Data Flow (UDF). Presentation is built with Jetpack Compose observing immutable StateFlow from ViewModels. The Domain layer encapsulates pure Kotlin Use Cases and business rules, while the Data layer manages single-source-of-truth Repositories coordinating Retrofit REST APIs and local Room database caching.',
    architectureLayers: [
      { name: 'Presentation (UI & State)', description: 'Jetpack Compose, Material 3, ViewModels, StateFlow & UI State' },
      { name: 'Domain (Business Logic)', description: 'Pure Kotlin Use Cases, Domain Entities, Repository Contracts' },
      { name: 'Data (Single Source of Truth)', description: 'Repository Implementations, Room Caching, Data Mappers' },
      { name: 'Network & Remote Services', description: 'Retrofit, OkHttp Interceptors, Firebase Remote Config, Crashlytics' },
    ],
    keyDecisions: [
      {
        title: 'Multi-Module Clean Architecture',
        description:
          'Enforced strict separation of concerns and decoupled features into modular Gradle modules, resulting in reduced build times and highly testable isolated components.',
      },
      {
        title: 'Hilt for Dependency Injection',
        description:
          'Adopted Google Hilt to achieve compile-time dependency validation, standard lifecycle scoping across ViewModels and Activities, and zero boilerplate testing setup.',
      },
      {
        title: 'Jetpack Compose & Reactive UDF',
        description:
          'Migrated from imperative Views to declarative Jetpack Compose powered by StateFlow, significantly eliminating UI synchronization bugs and reducing boilerplate.',
      },
      {
        title: 'Firebase Observability & Remote Config',
        description:
          'Configured Firebase Crashlytics for instant stack-trace triage, Firebase Analytics for user journey tracking, and Remote Config for dynamic feature toggles without app redeployments.',
      },
    ],
    // Matches the MyTENS Care entry in the CV
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Clean Architecture',
      'MVVM',
      'Hilt',
      'Modularization',
      'Reactive Programming',
      'Networking',
      'Firebase Analytics',
      'Firebase Remote Config',
      'Firebase Crashlytics',
      'Continuous Integration',
      'Performance',
      'Security',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=id.co.telkom.mytenscare',
    screenshots: [
      '/projects/mytens-care/screenshot-1.png',
      '/projects/mytens-care/screenshot-2.png',
    ],
    coverImage: '/projects/mytens-care/cover.png',
    status: 'Production',
    year: '2021 – 2023',
  },
  {
    id: 'legion-design-system',
    slug: 'legion-design-system',
    name: 'Legion Design System (Android Platform)',
    organization: 'PT. Telkom Indonesia',
    shortDescription:
      'Multi-Brand Android design system of Telkom Indonesia providing UI components and foundations for XML and Jetpack Compose.',
    description:
      'Legion is Telkom Indonesia\'s multi-brand design system. It gives designers and mobile engineers shared design tokens, foundations, and UI components for both XML Views and Jetpack Compose, and ships as a Gradle dependency used across Telkom products.',
    category: 'SDK',
    featured: true,

    role: 'Lead Android Design System Engineer',
    myRole:
      'I built the Android side of Legion: UI components that work in both Jetpack Compose and XML Views, design tokens for color, typography, spacing, and elevation, and the Mobile Playground showcase app. I also wrote the developer docs and set up CI/CD to publish the library through Maven/Artifactory.',
    technicalChallenges: [
      'Dual-Engine Interoperability: Designed a unified component API that seamlessly bridges modern Jetpack Compose composables with legacy XML View layouts and Custom Views without duplicating styling logic.',
      'Multi-Brand Theming & Dynamic Design Tokens: Developed a scalable theme engine capable of switching multi-brand color palettes, shapes, and typography across diverse Telkom Indonesia product suites at runtime.',
      'SDK Distribution & Binary Compatibility: Structured the system as modular, lightweight Android Archive (AAR) artifacts with semantic versioning and backward compatibility across different Android SDK levels.',
      'Interactive Playground App: Built a dedicated Android showcase/playground app allowing developers and designers to interactively test components, adjust states, and verify accessibility standards.',
    ],
    architectureDescription:
      'Legion Android is engineered as a multi-module SDK library. The Foundation layer defines core tokens and theme attributes. The Component layer exposes Compose and XML wrappers adhering to Telkom brand guidelines. Consuming apps inject Legion via Gradle and configure brand themes dynamically.',
    architectureLayers: [
      { name: 'Playground App & Showcase', description: 'Interactive Android Showcase, Component Previews, Release Catalog' },
      { name: 'Component Library (Compose & XML)', description: 'Custom Views, ViewBinding Wrappers, Compose Composables' },
      { name: 'Foundations & Design Tokens', description: 'Color Palettes, Typography Scale, Spacing Tokens, Brand Theming' },
      { name: 'Distribution & CI/CD Pipeline', description: 'Maven Publishing, AAR Packaging, Semantic Release Automation' },
    ],
    keyDecisions: [
      {
        title: 'Dual Support for Compose and XML View System',
        description:
          'Provided parallel implementations for both Jetpack Compose and XML Custom Views, ensuring effortless gradual migration for enterprise legacy applications while adopting modern UI standards.',
      },
      {
        title: 'Dynamic Multi-Brand Token Engine',
        description:
          'Decoupled brand attributes from component logic so different Telkom business units can switch themes dynamically without recompiling the core component library.',
      },
      {
        title: 'Dedicated Android Playground Application',
        description:
          'Shipped a companion mobile app (`v1.41.4+`) with live component playground, documentation links, and release update notes for fast QA verification.',
      },
      {
        title: 'Automated Maven Publishing & Documentation',
        description:
          'Created automated CI pipelines to build, test, version, and publish AAR artifacts to internal Telkom repositories alongside an online documentation portal.',
      },
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'XML Layouts',
      'Custom Views',
      'Design Tokens',
      'Multi-Brand Theming',
      'Material 3',
      'Gradle Publishing',
      'ViewBinding',
      'CI/CD',
      'Accessibility',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    docsUrl: 'https://legion.digitaltelkom.id',
    demoUrl: 'http://bit.ly/3CJ3TGc',
    apkUrl: 'http://bit.ly/3CJ3TGc',
    screenshots: [
      '/projects/legion-design-system/cover.png',
      '/projects/legion-design-system/screenshot-1.jpg',
    ],
    // Documentation website (wide) plus the Android showcase app (phone)
    desktopScreenshots: ['/projects/legion-design-system/cover.png'],
    mobileScreenshots: ['/projects/legion-design-system/screenshot-1.jpg'],
    previewType: 'hybrid',
    coverImage: '/projects/legion-design-system/cover.png',
    status: 'Production',
    year: '2024 – 2025',
  },
  {
    id: 'figma-to-android-generator',
    slug: 'figma-to-android-generator',
    name: 'Figma to Android Code Generator',
    organization: 'PT. Telkom Indonesia',
    shortDescription:
      'Automated code generation tool translating Figma designs via JSON & YAML schemas into native Android Kotlin code using Python.',
    description:
      'A tool that turns Figma designs into Android code. It pulls the Figma node tree as JSON, normalizes it into YAML schemas, and a Python generator then writes Kotlin Activities, RecyclerView Adapters, and XML or Compose layouts. It runs in the browser and as an Android Studio plugin.',
    category: 'Tool',
    featured: true,

    role: 'Lead Tooling & Android Engineer',
    myRole:
      'I built the whole pipeline: the Figma REST API extractor (Figma to JSON), the YAML schema mapper (JSON to YAML), and the Python generator (YAML to Kotlin/XML). I also connected it to Legion Design System components in both the web interface and the Android Studio plugin.',
    technicalChallenges: [
      'Multi-Stage Transformation Pipeline: Engineering a robust, lossless pipeline converting Figma REST API responses into JSON, transforming them into clean YAML intermediate schemas, and mapping YAML to idiomatic Kotlin/XML code via Python.',
      'Figma Auto-Layout to Android Constraints: Accurately mapping Figma flexbox auto-layout properties (hug, fill, fixed) into Android ConstraintLayout constraints, guidelines, and item views.',
      'Dynamic Adapter & List Recognition: Automatically detecting repeated list patterns within Figma frames and generating complete `RecyclerView.Adapter` (`LgnRecyclerAdapter`), ViewHolders, and `SpacerDecorator.kt`.',
      'Design Token & Legion Component Binding: Mapping color tokens, typography scales, and dimensions into Android XML resources and Legion Design System custom views (`LgnCard`, `LgnImageView`).',
    ],
    architectureDescription:
      'The conversion engine follows a clear 4-stage pipeline: 1) Figma REST API / Plugin exports node trees as raw JSON. 2) The Schema Mapper transforms JSON into a declarative, normalized YAML layout representation. 3) The Python Code Generation Engine parses the YAML schemas, resolving constraints and UI hierarchies. 4) The Emitter outputs structured Kotlin files (`ScreenOneActivity.kt`, `LgnRecyclerAdapter.kt`) and XML layouts (`activity_screen_one.xml`, `item_view_lgnrv.xml`) into Android Studio.',
    architectureLayers: [
      { name: '1. Figma Extraction (Figma → JSON)', description: 'Fetches Figma node trees, vector assets, and styling tokens as raw JSON' },
      { name: '2. Schema Mapper (JSON → YAML)', description: 'Normalizes and structures design hierarchies into clean, declarative YAML schemas' },
      { name: '3. Python Generation Engine (YAML → AST)', description: 'Python compiler resolves layout constraints, adapters, view types, and components' },
      { name: '4. Android Code Emitter (AST → Kotlin & XML)', description: 'Generates Activities, Adapters, XML Layouts, and Legion Design System references' },
    ],
    keyDecisions: [
      {
        title: 'Figma → JSON → YAML → Python → Kotlin Pipeline',
        description:
          'Structured the compiler with an intermediate YAML layer to decouple the Figma API schema from code generation logic, making the Python generator modular, easily testable, and maintainable.',
      },
      {
        title: 'Python AST Code Generation Engine',
        description:
          'Utilized Python for powerful schema parsing and AST code synthesis, ensuring perfectly formatted, type-safe Kotlin classes and valid Android XML layouts without brittle regex templates.',
      },
      {
        title: 'Integration with Legion Design System',
        description:
          'Engineered the generator to recognize Legion design tokens, substituting generic Android views with enterprise-approved custom views (`LgnCard`, `LgnImageView`, `LgnRecyclerAdapter`).',
      },
      {
        title: 'Dual Delivery (Web Portal & Android Studio Plugin)',
        description:
          'Provided both a browser-based preview generator and an Android Studio IDE integration for maximum developer productivity and frictionless project onboarding.',
      },
    ],
    technologies: [
      'Python',
      'Kotlin',
      'YAML',
      'JSON Schema',
      'Android Studio Plugin SDK',
      'Figma REST API',
      'XML Layouts & ConstraintLayout',
      'RecyclerView & Adapters',
      'Jetpack Compose',
      'Legion Design System',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    demoUrl: 'https://www.youtube.com/watch?v=ogtq5le9gak',
    videoUrl: 'https://youtu.be/pWL73OMzJuM?si=-pmMZq9TNqcgzan7',
    customLinks: [
      {
        title: 'Web Version Demo (YouTube)',
        url: 'https://www.youtube.com/watch?v=ogtq5le9gak',
        variant: 'primary',
      },
      {
        title: 'Android Studio Plugin Demo (YouTube)',
        url: 'https://youtu.be/pWL73OMzJuM?si=-pmMZq9TNqcgzan7',
        variant: 'secondary',
      },
    ],
    screenshots: [
      '/projects/figma-to-android-generator/screenshot-1.png',
      '/projects/figma-to-android-generator/screenshot-2.png',
    ],
    coverImage: '/projects/figma-to-android-generator/cover.png',
    previewType: 'desktop',
    status: 'Production',
    year: '2024 – 2025',
  },
  {
    id: 'angkasa-app',
    slug: 'angkasa-app',
    name: 'Angkasa: Flight Booking Application',
    organization: 'Personal Project',
    shortDescription:
      'Full-stack flight search and ticket booking mobile application built with native Kotlin and a Node.js/Express backend.',
    description:
      'Angkasa is a flight booking app for searching, choosing, and booking plane tickets across airlines. The Android app is native Kotlin, backed by a Node.js REST API with MySQL, JWT authentication, Multer uploads, and AWS hosting. It covers flight search filters, seat class selection, and secure sign-in.',
    category: 'Android',
    featured: true,

    role: 'Full Stack Mobile & Backend Engineer',
    myRole:
      'I built both sides: the native Kotlin Android app and the Node.js, Express.js, and MySQL REST API. That included JWT sign-in with Bcrypt password hashing, flight search endpoints, seat and class filters, and deploying the API on AWS.',
    technicalChallenges: [
      'End-to-End Full Stack Integration: Building both the client-side native Kotlin mobile UI and the backend REST API infrastructure from scratch, ensuring seamless data contracts and robust error handling.',
      'Secure Authentication & Session Management: Implementing JWT stateless token authentication, Bcrypt password hashing, and secure token storage for mobile client authorization.',
      'Complex Flight Search & Filtering: Designing efficient SQL queries and backend endpoints to query flights by origin/destination (e.g. Jakarta to New York), departure dates, passenger count (Adult/Child), and travel class.',
      'Media & Asset Handling: Managing file uploads for user profiles and airline logos using Multer middleware with cloud storage deployment.',
    ],
    architectureDescription:
      'The application follows a client-server architecture. The Android client is built with Native Kotlin using MVVM architecture, Retrofit network interfaces, and Coroutines. The backend service is built with Node.js and Express.js, structured into Controller-Service-Repository layers connected to a MySQL relational database hosted on AWS.',
    architectureLayers: [
      { name: 'Android Native Client', description: 'Kotlin, MVVM Architecture, Retrofit HTTP Client, ViewBinding' },
      { name: 'RESTful API Server', description: 'Node.js, Express.js, JWT Authentication Middleware, Multer Uploads' },
      { name: 'Database & Storage', description: 'MySQL Relational Database, AWS Cloud Deployment' },
      { name: 'Security & Infrastructure', description: 'Bcrypt Encryption, CORS Policies, AWS Server Hosting' },
    ],
    keyDecisions: [
      {
        title: 'Native Kotlin Client with MVVM',
        description:
          'Used native Kotlin with clean MVVM layer separation to keep UI rendering responsive during network data fetching and state transitions.',
      },
      {
        title: 'Node.js & Express REST Backend',
        description:
          'Constructed a fast, lightweight Node.js API with Express.js to handle asynchronous DB queries and authentication pipelines.',
      },
      {
        title: 'JWT & Bcrypt Security Layer',
        description:
          'Protected backend endpoints using JSON Web Tokens (JWT) and encrypted sensitive credentials using Bcryptjs.',
      },
    ],
    technologies: [
      'Kotlin',
      'Android SDK',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT',
      'Bcryptjs',
      'Multer',
      'Retrofit',
      'AWS',
      'CORS',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: 'https://github.com/ardion/AngkasaApp.git',
    playStoreUrl: undefined,
    screenshots: [
      '/projects/angkasa-app/screenshot-1.jpg',
      '/projects/angkasa-app/screenshot-2.jpg',
      '/projects/angkasa-app/screenshot-3.jpg',
    ],
    coverImage: '/projects/angkasa-app/cover.jpg',
    previewType: 'mobile',
    status: 'Personal',
    year: '2020 – 2021',
  },
  {
    id: 'booking-meeting-multiplatform',
    slug: 'booking-meeting-multiplatform',
    name: 'Booking Meeting Infrastructure (BUMI): Multiplatform App',
    organization: 'PT. Telkominfra',
    shortDescription:
      'Cross-platform room reservation system built with Compose Multiplatform, Clean Architecture, and MVVM across Mobile, Web, and Desktop.',
    description:
      'Booking Meeting Infrastructure (BUMI) is a room booking system built with Kotlin Multiplatform and Compose Multiplatform, using Clean Architecture and MVVM. One codebase runs on Android, iOS, Web (Wasm/JS), and Desktop (JVM) against a PHP back end, where users check room availability, submit bookings, and approve or reject pending requests.',
    category: 'Multiplatform',
    featured: true,

    role: 'Full-Stack Developer',
    myRole:
      'I designed and built the app with Kotlin Multiplatform and Compose Multiplatform: shared UI components, shared domain logic, and ViewModel state following Clean Architecture. I shipped clients for Android, iOS, Web (Wasm/JS), and Desktop, and built the PHP back end they connect to.',
    technicalChallenges: [
      'Compose Multiplatform Shared UI Rendering: Writing unified Compose UI components that render pixel-perfect across Android, iOS, Web (JS/Wasm), and Desktop (JVM) without per-platform layout fragmentation.',
      'Clean Architecture in Kotlin Multiplatform: Structuring core business logic, use cases, models, and repositories within shared KMP modules while maintaining platform-agnostic dependencies.',
      'Calendar State & Reservation Approval Workflow: Building a dynamic interactive calendar component with multi-state filter tabs (All, Pending, Approved, Rejected) and instant action handlers for room approval/rejection.',
      'Cross-Platform Responsive Layout Adaptation: Engineering fluid UI layouts that automatically scale from portrait mobile screens to wide desktop and browser views.',
    ],
    architectureDescription:
      'The project follows Clean Code Architecture principles within a multiplatform module layout. The Presentation layer leverages Compose Multiplatform for shared UI, the Domain layer houses platform-agnostic use cases and business entities, and the Data layer uses Ktor for networking and Koin for dependency injection across all target platforms.',
    architectureLayers: [
      { name: 'Shared Presentation (Compose Multiplatform)', description: 'Unified UI Screens, Design Tokens, ViewModels, StateFlow UI State' },
      { name: 'Shared Domain (Clean Architecture)', description: 'Use Cases, Domain Entities, Business Rules, Validation Logic' },
      { name: 'Shared Data (KMP Data Layer)', description: 'Repository Implementations, Ktor HTTP Client, Koin DI, Serializers' },
      { name: 'Platform Targets (Android, iOS, Web, Desktop)', description: 'Android App, iOS SwiftUI Host, Web (JS/Wasm), Desktop JVM' },
    ],
    keyDecisions: [
      {
        title: 'Single Shared Codebase with Compose Multiplatform',
        description:
          'Leveraged Compose Multiplatform to share over 90% of UI and business logic code across Android, iOS, Web, and Desktop platforms.',
      },
      {
        title: 'Clean Architecture with Strict Module Separation',
        description:
          'Decoupled domain rules from UI and data frameworks, allowing easy unit testing of use cases and seamless swapping of network/database drivers.',
      },
      {
        title: 'Multi-Role Booking Calendar & Admin Dashboard',
        description:
          'Engineered responsive booking calendar views and admin management dashboards with live submission status tracking.',
      },
    ],
    technologies: [
      'Kotlin Multiplatform (KMP)',
      'Compose Multiplatform',
      'Kotlin',
      'Clean Architecture',
      'MVVM',
      'Ktor Client',
      'Koin DI',
      'PHP (back end)',
      'Android / iOS',
      'Web (Wasm / JS)',
      'Desktop (JVM)',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: 'https://github.com/ardion/Booking_Meeting_Multiplatform',
    playStoreUrl: undefined,
    screenshots: [
      '/projects/booking-meeting-multiplatform/mobile-1.jpg',
      '/projects/booking-meeting-multiplatform/mobile-2.jpg',
      '/projects/booking-meeting-multiplatform/desktop-1.jpg',
      '/projects/booking-meeting-multiplatform/desktop-2.jpg',
      '/projects/booking-meeting-multiplatform/desktop-3.jpg',
    ],
    mobileScreenshots: [
      '/projects/booking-meeting-multiplatform/mobile-1.jpg',
      '/projects/booking-meeting-multiplatform/mobile-2.jpg',
    ],
    desktopScreenshots: [
      '/projects/booking-meeting-multiplatform/desktop-1.jpg',
      '/projects/booking-meeting-multiplatform/desktop-2.jpg',
      '/projects/booking-meeting-multiplatform/desktop-3.jpg',
    ],
    coverImage: '/projects/booking-meeting-multiplatform/mobile-2.jpg',
    previewType: 'hybrid',
    status: 'Archived', // hosting is no longer online
    year: '2025 – 2026',
  },
  {
    id: 'bale-by-btn',
    slug: 'bale-by-btn',
    name: 'balé by BTN: Super App Banking',
    organization: 'PT. Bank Tabungan Negara',
    shortDescription:
      'Official Super App of Bank BTN Indonesia: an all-in-one financial and lifestyle platform integrating banking, property, merchant, residence management, and exclusive priority services.',
    description:
      'balé by BTN is the super app of PT. Bank Tabungan Negara (Persero), Tbk., one of Indonesia\'s largest state-owned banks. It replaces the old BTN Mobile app and brings banking, Property, Merchant, Business, Residence, and Priority Banking together behind a single sign-on. It is built with native Kotlin and Jetpack Compose, published on Google Play and the App Store, and used by millions of customers across Indonesia.',
    category: 'Android',
    featured: true,

    role: 'Senior Android Developer',
    myRole:
      'I work in the core team behind the balé by BTN super app. I build feature modules across its banking services, implement secure transaction flows, and build the real-time balance and transaction screens. I also help keep the app stable by watching Firebase Crashlytics and fixing performance issues.',
    technicalChallenges: [
      'Super App Multi-Module Ecosystem: Architected the app as a modular Super App integrating disparate domains (banking, property, merchant, and residence) under a unified SSO session and navigation graph without tight coupling between modules.',
      'Financial Security: Implemented multi-layer security including PIN encryption, certificate pinning, and secure API token management compliant with OJK banking regulations.',
      'Real-time Transaction & Balance Sync: Built high-fidelity real-time transaction dashboards and balance widgets using Kotlin Coroutines & StateFlow to maintain accurate financial data across concurrent async operations.',
      'App Stability: Maintained sub-1% crash rate through targeted SDK upgrades and continuous performance monitoring via Firebase Crashlytics and Profiler.',
    ],
    architectureDescription:
      'balé by BTN follows a multi-module Clean Architecture with MVVM and Unidirectional Data Flow (UDF). Each banking domain (Property, Merchant, Residence, Business) is encapsulated in its own Gradle feature module, sharing reusable core libraries for networking, authentication, analytics, and UI components. Presentation is driven by Jetpack Compose observing StateFlow from ViewModels, backed by a Domain layer of pure Kotlin Use Cases and a Data layer managing Retrofit REST APIs with secured OkHttp interceptors.',
    architectureLayers: [
      {
        name: 'Presentation (UI & State)',
        description: 'Jetpack Compose, Material 3, Navigation Component, ViewModels, StateFlow',
      },
      {
        name: 'Domain (Business Logic)',
        description: 'Pure Kotlin Use Cases, Domain Entities, Repository Interfaces, Banking Business Rules',
      },
      {
        name: 'Data (Repositories & Sources)',
        description: 'Repository Implementations, Retrofit REST APIs, Room Local Cache, Encrypted SharedPreferences',
      },
      {
        name: 'Cross-Cutting Concerns',
        description: 'Certificate Pinning, Firebase Analytics, Crashlytics, Remote Config, CI/CD',
      },
    ],
    keyDecisions: [
      {
        title: 'Multi-Module Super App Architecture',
        description:
          'Decomposed the Super App into isolated Gradle feature modules per domain (Property, Merchant, Residence, Business) enabling independent development, faster incremental builds, and isolated testing per domain team.',
      },
      {
        title: 'Jetpack Compose with StateFlow UDF',
        description:
          'Adopted Jetpack Compose with Unidirectional Data Flow powered by StateFlow for predictable, reactive UI state management across complex financial transaction screens.',
      },
      {
        title: 'Banking-Grade Security Stack',
        description:
          'Implemented AES-256 encrypted local storage, OkHttp certificate pinning, and secure token refresh flows in compliance with OJK financial security standards.',
      },
      {
        title: 'Single Sign-On (SSO) Ecosystem',
        description:
          'Engineered a centralized SSO session manager shared across all Super App modules, enabling seamless feature transitions without re-authentication while maintaining strict session security.',
      },
    ],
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
      'OkHttp',
      'Room DB',
      'Firebase Crashlytics',
      'Firebase Analytics',
      'Firebase Remote Config',
      'Navigation Component',
      'CI/CD',
    ],
    primaryLanguage: 'Kotlin',
    githubUrl: undefined,
    playStoreUrl: 'https://play.google.com/store/search?q=bale+by+btn&c=apps&hl=id',
    screenshots: [
      '/projects/bale-by-btn/cover.jpg',
    ],
    coverImage: '/projects/bale-by-btn/cover.jpg',
    previewType: 'mobile',
    status: 'Production',
    year: '2026 – Present',
  },
];

export const featuredAndroidProjects = androidProjects.filter((p) => p.featured);
