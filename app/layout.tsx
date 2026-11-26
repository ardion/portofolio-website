import type { Metadata, Viewport } from 'next';
import { Sora, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import Providers from '@/components/motion/Providers';
import { profile } from '@/data/profile';
import { isPlaceholder } from '@/lib/utils';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  display: 'swap',
  weight: ['400', '500'],
});

const description =
  'Senior Android Developer building banking and enterprise apps with Kotlin and Jetpack Compose.';

export const metadata: Metadata = {
  title: {
    default: `${profile.name}, ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    ...(isPlaceholder(profile.siteUrl) ? {} : { url: profile.siteUrl }),
    title: `${profile.name}, ${profile.title}`,
    description,
    siteName: profile.name,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f5fa' },
    { media: '(prefers-color-scheme: dark)', color: '#070b12' },
  ],
};

// Runs before first paint: dark unless the visitor picked light with the toggle.
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':true;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-ink">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
