import { Navbar } from '@/components/Navbar';
import { RealTrainer } from '@/components/RealTrainer';

export default function RealPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar profile="real" />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <div className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            Clasa a XI-a • Profil Real
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Antrenament Teză — Profil Real
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Selectează una dintre cele 5 variante din teză sau generează un test nou aleatoriu. Folosește butonul <strong>Tabele ajutătoare</strong> pentru puterile lui 2 și tabelele Octal/Hexazecimal ↔ Binar.
          </p>
        </div>

        <RealTrainer />
      </main>
    </div>
  );
}
