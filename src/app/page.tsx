'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Cpu,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { EXTERNAL_PROBLEMS_URL } from '@/lib/config';

interface SavedProgress {
  [variantId: string]: { score: number; max: number; grade: number; date: string };
}

export default function HomePage() {
  const [progress, setProgress] = useState<SavedProgress>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem('teza_xi_progress');
      if (raw) setProgress(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const umanDone = Object.keys(progress).filter((k) => k.startsWith('uman-')).length;
  const realDone = Object.keys(progress).filter((k) => k.startsWith('real-')).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            Clasa a XI-a • Sesiunea de Iarnă
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Pregătire pentru Teza la <span className="text-indigo-600">Informatică</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Alege profilul tău pentru a exersa toate subiectele de teorie, sisteme de numerație, logică și trasare cod cu{' '}
            <strong className="text-slate-800">autoverificare instantanee</strong> și explicații pas cu pas.
          </p>
        </div>

        {/* Profile selection cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Profil Umanist */}
          <div className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                  <BookOpen className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                  5 Variante + Generator
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900">Profil Umanist</h2>
              <p className="mt-2 text-sm text-slate-600">
                Antrenament complet pentru itemii 1–7 din teza de iarnă (48 puncte cu autoverificare):
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  'Tipuri de date simple și structurate (int, float, bool, char, tablouri)',
                  'Numărul de componente ale tablourilor 1D și 2D',
                  'Trasarea codului pe șiruri de caractere (string)',
                  'Codificare binară (2^k ≥ N) și volumul imaginilor în KB',
                  'Conversii Binar ↔ Zecimal',
                  'Completarea programului C++ cu vectori (pr1)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              {umanDone > 0 && (
                <div className="flex items-center gap-2 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800">
                  <Trophy className="h-4 w-4 text-indigo-600" />
                  Ai completat {umanDone} {umanDone === 1 ? 'test' : 'teste'} la Profilul Umanist
                </div>
              )}
              <Link
                href="/uman"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700"
              >
                Începe pregătirea — Uman
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Profil Real */}
          <div className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <Cpu className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  5 Variante + Generator
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900">Profil Real</h2>
              <p className="mt-2 text-sm text-slate-600">
                Antrenament complet pentru subiectele teoretice și logice din teza de iarnă (56 puncte cu autoverificare):
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  'Tipuri de date în celule de memorie (simple vs structurate)',
                  'Trasarea secvențelor for pe tablouri unidimensionale v[5]',
                  'Codificare binară (2^k ≥ N) și imagini monocrome în KB',
                  'Conversia adreselor binare IPv4 (4 octeți → zecimal)',
                  'Coduri 8-bit (ASCII/UTF-8) și numere fracționare în bazele 2, 8, 10, 16',
                  'Tabele de adevăr + circuite logice interactive + programul pr1',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              {realDone > 0 && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                  <Trophy className="h-4 w-4 text-emerald-600" />
                  Ai completat {realDone} {realDone === 1 ? 'test' : 'teste'} la Profilul Real
                </div>
              )}
              <Link
                href="/real"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                Începe pregătirea — Real
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* External C++ problems card */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                Partea practică — Elaborare programe C++
              </div>
              <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                Problemele de programare C++ se rezolvă pe platforma externă
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Pentru exersarea problemelor cu vectori și șiruri de caractere (Itemii 8–10 la Uman / Itemii 9–10 la Real), accesează site-ul dedicat cu compilator online și evaluare automată a surselor C++.
              </p>
            </div>
            <a
              href={EXTERNAL_PROBLEMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
            >
              Accesează Problemele C++
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
