export const profile = {
  name: 'Ardion Massaid',
  firstName: 'Ardion',
  title: 'Senior Android Developer',
  subtitle: 'Mobile Engineer, Software Engineer, Full-Stack Capable',
  tagline: 'Building reliable Android experiences with modern architecture.',
  bio: `5+ years building Android apps for banking and enterprise with Kotlin and Jetpack Compose, from super apps used by millions to design systems shared across teams.`,
  // About page: the personal story, kept separate from the short hero line
  story: [
    "I have loved technology since I was a kid. In elementary school I used Google mostly to find games, and I was proud of setting up my own Facebook account.",
    "In junior high I got hooked on Microsoft Excel and the rest of the Office tools. In high school I learned Pascal, my first programming language, and took part in the computer olympiad.",
    "At university I picked up R, Python, and C++. After graduating I wanted to build Android apps, and that is how I found Arkademy, where I trained to become a professional Android developer. Programming has been my passion ever since.",
  ],
  bioExtended: `I like keeping up with where tech is heading and learning by building. Lately that means Kotlin Multiplatform, where I built BUMI, a room booking app that runs on Android, web, and desktop from one codebase, and AI and machine learning, which ties back to my research on statistical modeling published in Scopus-indexed papers.`,
  location: '[City, Country]',
  available: true, // Set to false when not open to opportunities
  yearsOfExperience: '5+',
  avatar: '/profile.jpg',
  heroImage: '/profile-hero.jpg',

  email: 'ardionm97@gmail.com',
  phone: '0895410873276',
  github: 'https://github.com/ardion',
  linkedin: 'https://www.linkedin.com/in/ardion-massaid/',

  // Resume: put the PDF in /public (e.g. /public/resume.pdf), then set this to '/resume.pdf'.
  // While it is null the resume link is hidden, so the site never links to a missing file.
  resumeUrl: null as string | null,

  // SEO
  siteUrl: 'https://[your-domain.com]',
  twitterHandle: '@[your-handle]',

  // Open Graph image (place in /public/)
  ogImage: '/og-image.png',
} as const;

export type Profile = typeof profile;
