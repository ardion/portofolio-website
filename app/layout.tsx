import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { profile } from '@/data/profile';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — Senior Android Developer`,
    template: `%s | ${profile.name}`,
  },
  description:
    'Senior Android Developer specializing in Kotlin, Jetpack Compose, modern Android architecture, and scalable mobile applications.',
  keywords: [
    'Android Developer',
    'Senior Android Developer',
    'Kotlin',
    'Jetpack Compose',
    'Mobile Developer',
    'Android Engineer',
    'Clean Architecture',
    'MVVM',
    'Android SDK',
    'Ardion Massaid',
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: profile.siteUrl,
    title: `${profile.name} — Senior Android Developer`,
    description:
      'Senior Android Developer specializing in Kotlin, Jetpack Compose, modern Android architecture, and scalable mobile applications.',
    siteName: profile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — Senior Android Developer`,
    description:
      'Senior Android Developer specializing in Kotlin, Jetpack Compose, and modern Android architecture.',
    creator: profile.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
