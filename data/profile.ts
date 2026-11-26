export const profile = {
  name: 'Ardion Massaid',
  firstName: 'Ardion',
  title: 'Senior Android Developer',
  subtitle: 'Mobile Engineer • Software Engineer • Full-Stack Capable',
  tagline: 'Building reliable Android experiences with modern architecture.',
  bio: `I'm a Senior Android Developer with 5+ years of professional experience building scalable, maintainable, and high-quality Android applications. I specialize in modern Kotlin development, Jetpack Compose, and clean architecture patterns that make codebases a joy to work with and teams productive.`,
  bioExtended: `My approach centers on writing code that is not only functional but also testable, readable, and built to last. I care deeply about software architecture, performance, and the kind of engineering decisions that separate a good application from a great one.`,
  location: '[City, Country]',
  available: true, // Set to false when not open to opportunities
  yearsOfExperience: '5+',
  avatar: '/profile.jpg',

  // Contact — replace placeholders with real values
  email: '[your.email@example.com]',
  github: 'https://github.com/[your-username]',
  linkedin: 'https://linkedin.com/in/[your-username]',

  // Resume — place your resume PDF in /public/ and update this path
  resumeUrl: '/resume.pdf',

  // SEO
  siteUrl: 'https://[your-domain.com]',
  twitterHandle: '@[your-handle]',

  // Open Graph image (place in /public/)
  ogImage: '/og-image.png',
} as const;

export type Profile = typeof profile;
