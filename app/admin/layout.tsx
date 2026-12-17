import type { Metadata } from 'next';
import './stats.css';
export const metadata: Metadata = {
  title: 'Audience · Obvious Experiences',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
  icons: { icon: '/favicon.svg' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
