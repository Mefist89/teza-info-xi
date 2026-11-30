import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pregătire Teză Informatică — Clasele X–XII (Real & Uman)',
  description: 'Platformă interactivă de pregătire cu autoverificare pentru teza de iarnă la Informatică, clasele a X-a, a XI-a și a XII-a, profil Real și profil Umanist.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="min-h-screen bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
