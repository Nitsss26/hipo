import type { Metadata } from 'next';
import { Bodoni_Moda, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const heritageSerif = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heritage',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'HIPO — powered by Geeks of Gurukul | Campus Internships & Placements',
  description:
    'Controlled campus internship & placement management portal powered by Geeks of Gurukul.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${heritageSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-slate-50 text-slate-900 dark:bg-[#07080B] dark:text-slate-100 antialiased transition-colors duration-150"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
