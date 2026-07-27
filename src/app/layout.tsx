import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/components/ui/LenisProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title:
    'Hemant Kunder — Senior Software Engineer | AI-Augmented Full Stack',
  description:
    'Interactive portfolio of Hemant Kunder, a Senior Software Engineer with 5+ years experience building scalable web applications, enterprise SaaS platforms, and agentic AI workflows with React, Next.js, TypeScript, NestJS, and AWS.',
  keywords: [
    'Software Engineer',
    'Full-Stack Developer',
    'Next.js 15',
    'NestJS',
    'TypeScript',
    'AWS',
    'Kubernetes',
    'AI-Led Development',
    'LLM Integration',
    'REST API',
    'React',
    'Node.js',
    'PostgreSQL',
    'India',
    'Global Remote',
  ],
  authors: [{ name: 'Hemant Kunder' }],
  openGraph: {
    title:
      'Hemant Kunder — Senior Full-Stack & AI Systems Architect | 5+ YOE Portfolio',
    description:
      'Explore live architecture diagrams, interactive recruiter terminal Q&As, and enterprise cloud projects.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-[#f8fafc] overflow-x-hidden">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
