// src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { Analytics } from '@vercel/analytics/next';
import { profile } from '@/content/profile';
import { jsonLdScript, personJsonLd } from '@/lib/jsonld';
import { metadataBase, SITE_TITLE, SITE_URL } from '@/lib/site';
import { colors } from '@/ui/tokens';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

// Display face for H1, H2, card titles and metric numerals (Tailwind `font-display`).
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-display',
});

const DESCRIPTION = profile.summary;

export const metadata: Metadata = {
  metadataBase,
  title: { default: SITE_TITLE, template: '%s' },
  description: DESCRIPTION,
  keywords: [
    'Rahul Pandey',
    'Data Scientist',
    'Generative AI',
    'Agentic AI',
    'RAG',
    'LLMs',
    'MLOps',
    'Machine Learning',
    'Deep Learning',
    'NLP',
    'LangChain',
    'LangGraph',
    'Python',
    'PyTorch',
    'TensorFlow',
    'AWS',
    'SageMaker',
    'Azure',
    'NVIDIA AI NIM Hackathon'
  ],
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  publisher: profile.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  // og:image / twitter:image come from app/opengraph-image.tsx.
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: SITE_TITLE,
    description: DESCRIPTION,
    siteName: profile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: DESCRIPTION,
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
  category: 'portfolio',
  classification: 'Data Science, Artificial Intelligence, Machine Learning',
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
  }
};

export const viewport: Viewport = {
  themeColor: colors.bg,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth motion-reduce:scroll-auto ${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Structured data (Person, from profile.ts) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd()) }} />
      </head>
      <body className={inter.className}>
        {/* Skip link: must stay the first focusable element in <body> */}
        <a
          href="#main-content"
          className="sr-only rounded-md bg-accent text-sm font-medium text-accent-ink focus:not-sr-only focus:fixed focus:px-4 focus:py-2 focus:left-4 focus:top-3 focus:z-50 focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Skip to main content
        </a>

        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        {/* Vercel Web Analytics (cookieless; the owner enables it in the Vercel dashboard). Only on Vercel
            builds, so a local `next start` does not request the missing /_vercel/insights script. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}