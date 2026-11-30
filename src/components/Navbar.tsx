'use client';

import Link from 'next/link';
import { ExternalLink, GraduationCap, ArrowLeft } from 'lucide-react';
import { EXTERNAL_PROBLEMS_URL } from '@/lib/config';
import { ReferenceDrawer } from './ReferenceDrawer';
import type { ProfileType } from '@/lib/types';

export function Navbar({ profile }: { profile?: ProfileType }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 text-slate-900 transition hover:opacity-80"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm sm:h-9 sm:w-9">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold leading-tight">Informatică X–XII</div>
              <div className="hidden truncate text-xs text-slate-500 sm:block">Pregătire Teză de Iarnă</div>
            </div>
          </Link>

          {profile && (
            <Link
              href="/"
              className="ml-1 hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Schimbă profilul
            </Link>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          {profile && <ReferenceDrawer profile={profile} />}
          <a
            href={EXTERNAL_PROBLEMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <span className="hidden sm:inline">Probleme C++</span>
            <span className="sm:hidden">C++</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>
        </div>
      </div>
    </header>
  );
}
