'use client';

import Link from 'next/link';
import { ExternalLink, GraduationCap, ArrowLeft } from 'lucide-react';
import { EXTERNAL_PROBLEMS_URL } from '@/lib/config';
import { ReferenceDrawer } from './ReferenceDrawer';
import type { ProfileType } from '@/lib/types';

export function Navbar({ profile }: { profile?: ProfileType }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-80"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight">Informatică XI</div>
              <div className="text-xs text-slate-500">Pregătire Teză de Iarnă</div>
            </div>
          </Link>

          {profile && (
            <Link
              href="/"
              className="ml-2 hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Schimbă profilul
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {profile && <ReferenceDrawer profile={profile} />}
          <a
            href={EXTERNAL_PROBLEMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:text-sm"
          >
            <span>Probleme C++</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>
        </div>
      </div>
    </header>
  );
}
