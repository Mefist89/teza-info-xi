'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, X } from 'lucide-react';
import type { ProfileType } from '@/lib/types';

export function ReferenceDrawer({ profile }: { profile: ProfileType }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isGrade10 = profile === 'x-real' || profile === 'x-uman';
  const drawerTitle =
    profile === 'x-real'
      ? 'Tabele ajutătoare — Clasa a X-a, Profil Real'
      : profile === 'x-uman'
      ? 'Tabele ajutătoare — Clasa a X-a, Profil Umanist'
      : profile === 'real'
      ? 'Tabele ajutătoare — Clasa a XI-a, Profil Real'
      : 'Tabele ajutătoare — Clasa a XI-a, Profil Umanist';

  const modal = open ? (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-slate-900/50 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="flex h-screen w-full max-w-2xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{drawerTitle}</h2>
            <p className="text-xs text-slate-500">
              {isGrade10
                ? 'Sinteza tipurilor de date, operatorilor, funcțiilor <cmath> și logicii booleene'
                : 'Aceleași tabele de referință care sunt incluse în antetul tezei'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Închide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 text-sm">
          {isGrade10 ? (
            <>
              {/* Tipuri de date C++ */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="mb-3 font-bold text-slate-800">Tipuri fundamentale de date în C++</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-1.5">
                    <code className="font-bold text-teal-700">int</code>
                    <span>Numere întregi (ex.: <code>-301</code>, <code>0</code>, <code>42</code>)</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-1.5">
                    <code className="font-bold text-teal-700">float / double</code>
                    <span>Numere reale cu parte fracționară (ex.: <code>2.10</code>, <code>-0.05</code>)</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-1.5">
                    <code className="font-bold text-teal-700">char</code>
                    <span>Un singur caracter între apostroafe (ex.: <code>&apos;a&apos;</code>, <code>&apos;*&apos;</code>, <code>&apos;7&apos;</code>)</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <code className="font-bold text-teal-700">bool</code>
                    <span>Valori logice: <code>true</code> (1) sau <code>false</code> (0)</span>
                  </div>
                </div>
              </div>

              {/* Prioritatea operatorilor */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 font-bold text-slate-800">Prioritatea operatorilor în C++ (de sus în jos)</h3>
                <ol className="space-y-1.5 font-mono text-xs text-slate-700">
                  <li><strong>1.</strong> <code>( ... )</code> și apeluri de funcții: <code>sqrt()</code>, <code>abs()</code>, <code>trunc()</code>, <code>round()</code>, <code>pow()</code>, <code>int()</code></li>
                  <li><strong>2.</strong> Negația logică <code>!</code></li>
                  <li><strong>3.</strong> Multiplicativi: <code>*</code>, <code>/</code> (întreagă pe <code>int</code>!), <code>%</code> (restul împărțirii întregi) — stânga → dreapta</li>
                  <li><strong>4.</strong> Aditivi: <code>+</code>, <code>-</code> — stânga → dreapta</li>
                  <li><strong>5.</strong> Relaționali: <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></li>
                  <li><strong>6.</strong> Egalitate: <code>==</code>, <code>!=</code></li>
                  <li><strong>7.</strong> Conjuncție logică: <code>&amp;&amp;</code> (ȘI)</li>
                  <li><strong>8.</strong> Disjuncție logică: <code>||</code> (SAU)</li>
                  <li><strong>9.</strong> Atribuire: <code>=</code></li>
                </ol>
              </div>

              {/* Funcții <cmath> & Logică */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <h3 className="mb-2 font-bold text-slate-800">Funcții utile (&lt;cmath&gt;)</h3>
                  <div className="space-y-1.5 font-mono text-xs">
                    <div><code>trunc(9.9) = 9</code> · <code>trunc(-3.7) = -3</code></div>
                    <div><code>round(4.6) = 5</code> · <code>round(5.3) = 5</code></div>
                    <div><code>sqrt(16) = 4</code> (rădăcina pătrată)</div>
                    <div><code>pow(2, 3) = 8</code> (puterea 2³)</div>
                    <div><code>abs(-5) = 5</code> (modulul)</div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <h3 className="mb-2 font-bold text-slate-800">Operații logice (Tabel de adevăr)</h3>
                  <div className="space-y-1.5 font-mono text-xs">
                    <div><strong>Negație (x̄):</strong> 0 → 1, 1 → 0</div>
                    <div><strong>Conjuncție (∩):</strong> 1 doar dacă ambii sunt 1</div>
                    <div><strong>Disjuncție (∪):</strong> 0 doar dacă ambii sunt 0</div>
                    <div className="pt-1 text-slate-500">Prioritate: <code>x̄</code> &gt; <code>∩</code> &gt; <code>∪</code></div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
          {/* Unități de măsură */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="mb-3 font-bold text-slate-800">Unități de măsură a informației</h3>
            <div className="grid gap-2 font-mono text-xs sm:grid-cols-2">
              <div>1 bit – unitate elementară</div>
              <div>1 B (Octet) = 8 biți = 2³ biți</div>
              <div>1 KB = 2¹⁰ B = 1024 B</div>
              <div>1 MB = 2¹⁰ KB = 1024 KB</div>
              <div>1 GB = 2¹⁰ MB = 1024 MB</div>
              <div>1 TB = 2¹⁰ GB = 1024 GB</div>
            </div>
            <div className="mt-3 rounded-lg bg-indigo-50 p-2.5 text-xs text-indigo-800">
              <strong>Formule utile:</strong> Codificare uniformă: <code>2^k ≥ N</code> &nbsp;|&nbsp; Volum imagine:{' '}
              <code>V = W × H × i</code> (unde <code>2^i = L</code> niveluri; <code>1 KB = 8 × 1024 = 2¹³ biți</code>).
            </div>
          </div>

          {/* Puterile lui 2 */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="mb-3 font-bold text-slate-800">Tabelul puterilor numărului 2</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-xs sm:grid-cols-3">
              {[
                ['2⁰', '1'], ['2¹', '2'], ['2²', '4'], ['2³', '8'], ['2⁴', '16'], ['2⁵', '32'],
                ['2⁶', '64'], ['2⁷', '128'], ['2⁸', '256'], ['2⁹', '512'], ['2¹⁰', '1024'], ['2¹¹', '2048'],
                ['2¹²', '4096'], ['2¹³', '8192'], ['2¹⁴', '16384'], ['2¹⁵', '32768'], ['2¹⁶', '65536'],
              ].map(([p, v]) => (
                <div key={p} className="flex justify-between border-b border-slate-100 py-1">
                  <span className="font-semibold text-indigo-700">{p}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
            {profile === 'real' && (
              <div className="mt-4 border-t border-slate-200 pt-3">
                <div className="mb-2 text-xs font-semibold text-slate-600">Puteri negative ale lui 2:</div>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
                  {[
                    ['2⁻¹', '0,5'], ['2⁻²', '0,25'], ['2⁻³', '0,125'], ['2⁻⁴', '0,0625'],
                    ['2⁻⁵', '0,03125'], ['2⁻⁶', '0,015625'], ['2⁻⁷', '0,0078125'], ['2⁻⁸', '0,00390625'],
                  ].map(([p, v]) => (
                    <div key={p} className="rounded bg-slate-50 px-2 py-1">
                      <span className="font-semibold text-emerald-700">{p}</span> = {v}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {profile === 'real' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Octal -> Binar */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 font-bold text-slate-800">Conversie Octal ↔ Binar</h3>
                <div className="grid grid-cols-2 gap-1 font-mono text-xs">
                  {[
                    ['0', '000'], ['1', '001'], ['2', '010'], ['3', '011'],
                    ['4', '100'], ['5', '101'], ['6', '110'], ['7', '111'],
                  ].map(([o, b]) => (
                    <div key={o} className="flex justify-between rounded bg-slate-50 px-2.5 py-1">
                      <span className="font-bold text-slate-700">{o}</span>
                      <span className="text-indigo-700">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hex -> Binar */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 font-bold text-slate-800">Conversie Hexazecimal ↔ Binar</h3>
                <div className="grid grid-cols-2 gap-1 font-mono text-xs">
                  {[
                    ['0', '0000'], ['8', '1000'],
                    ['1', '0001'], ['9', '1001'],
                    ['2', '0010'], ['A', '1010'],
                    ['3', '0011'], ['B', '1011'],
                    ['4', '0100'], ['C', '1100'],
                    ['5', '0101'], ['D', '1101'],
                    ['6', '0110'], ['E', '1110'],
                    ['7', '0111'], ['F', '1111'],
                  ].map(([h, b]) => (
                    <div key={h} className="flex justify-between rounded bg-slate-50 px-2 py-0.5">
                      <span className="font-bold text-slate-700">{h}</span>
                      <span className="text-emerald-700">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
            </>
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
      >
        <BookOpen className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">Tabele ajutătoare</span>
        <span className="sm:hidden">Tabele</span>
      </button>

      {mounted && modal ? createPortal(modal, document.body) : null}
    </>
  );
}
