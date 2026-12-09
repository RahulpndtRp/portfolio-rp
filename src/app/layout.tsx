// src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';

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

const SITE_URL = 'https://www.rahulpandey.xyz';
const TITLE = 'Rahul Pandey | Data Scientist — Generative & Agentic AI';
const DESCRIPTION = 'Data Scientist with 5+ years of experience building Generative AI, Agentic AI and RAG systems, with strong foundations in Machine Learning, Deep Learning, Advanced NLP, LLMs, PyTorch, TensorFlow, AWS, SageMaker, Azure and MLOps. Winner of the NVIDIA AI NIM Hackathon at the NVIDIA AI Summit 2024.';

export const metadata: Metadata = {
  title: TITLE,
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
  authors: [{ name: 'Rahul Pandey', url: 'https://github.com/RahulpndtRp' }],
  creator: 'Rahul Pandey',
  publisher: 'Rahul Pandey',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Rahul Pandey',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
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
  themeColor: '#0B1020',
};

// JSON-LD structured data (facts from the current resume only)
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Rahul Pandey',
  jobTitle: 'Data Scientist',
  description: DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/images/rahul-photo.jpg`,
  email: 'pyrahulpndt@gmail.com',
  sameAs: [
    'https://github.com/RahulpndtRp',
    'https://www.linkedin.com/in/rp-rahulpandey/'
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Accenture',
    url: 'https://www.accenture.com'
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'AI/ML Computational Science Senior Analyst',
    skills: [
      'Generative AI',
      'Agentic AI',
      'Retrieval-Augmented Generation (RAG)',
      'LLMs',
      'MLOps',
      'Machine Learning',
      'Deep Learning',
      'LangChain',
      'LangGraph',
      'Python',
      'PyTorch',
      'TensorFlow',
      'AWS',
      'Azure'
    ]
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'IMS Engineering College'
  },
  award: [
    'Winner of NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024',
    'Winner of India GSI Open Hackathon 2025'
  ],
  knowsAbout: [
    'Generative AI',
    'Agentic AI',
    'Retrieval-Augmented Generation',
    'Large Language Models',
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'MLOps'
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth motion-reduce:scroll-auto ${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />

        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
      </body>
    </html>
  );
}