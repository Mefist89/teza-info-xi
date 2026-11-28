import { Navbar } from '@/components/Navbar';
import { UmanTrainer } from '@/components/UmanTrainer';

export default function UmanPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar profile="uman" />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <div className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
            Clasa a XI-a • Profil Umanist
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Antrenament Teză — Profil Umanist
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Selectează una dintre cele 5 variante din teză sau generează un test nou aleatoriu. Apasă <strong>Tabele ajutătoare</strong> din colțul dreapta sus oricând ai nevoie de puterile lui 2.
          </p>
        </div>

        <UmanTrainer />
      </main>
    </div>
  );
}
