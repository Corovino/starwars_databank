import type { Metadata } from 'next';
import { orbitron, exo2 } from '@/fonts/fonts';
import { Providers } from '@/providers/providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Star Wars Characters',
  description: 'Explore the Star Wars universe',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${orbitron.variable} ${exo2.variable}`}>
      <body style={{ fontFamily: 'var(--font-exo2)' }}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}