import type {Metadata} from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Quach Vinh Co | Frontend Engineer',
  description: 'Portfolio of Quach Vinh Co, a Frontend Developer specializing in Next.js, React, TypeScript, and modern scalable architectures.',
  openGraph: {
    title: 'Quach Vinh Co | Frontend Engineer',
    description: 'Portfolio of Quach Vinh Co, specializing in Next.js, React, TypeScript, and robust Frontend Architectures.',
    type: 'website',
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} scroll-smooth dark`}>
      <body suppressHydrationWarning className="font-sans bg-[#0a0a0a] text-zinc-50 antialiased selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
