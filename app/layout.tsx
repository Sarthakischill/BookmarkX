import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NextStarter - Modern Next.js Template',
  description: 'A beautiful Next.js starter template with TypeScript, Tailwind CSS, and shadcn/ui components. Perfect for building modern web applications.',
  keywords: 'Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, starter template',
  authors: [{ name: 'NextStarter' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}