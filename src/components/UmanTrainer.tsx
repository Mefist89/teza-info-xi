'use client';

import { useState } from 'react';
import { CheckCircle2, RotateCcw, Shuffle, Award, AlertCircle, ExternalLink } from 'lucide-react';
import { UMAN_VARIANTS, generateRandomUmanVariant } from '@/data/umanData';
import { calcGrade, normalizeCode, type UmanVariant } from '@/lib/types';
import { CodeFillCard, type CodeFillAnswer } from './CodeFillCard';
import { EXTERNAL_PROBLEMS_URL } from '@/lib/config';

interface UmanAnswers {
  item1: { category: string; baseType: string }[];
  item2: string[];
  item3: string[];
  item4Bits: string;
  item4Kb: string;
  item5: string[];
  item6: string[];
  item7: CodeFillAnswer;
}

function emptyAnswers(v: UmanVariant): UmanAnswers {
  return {
    item1: v.item1.map(() => ({ category: '', baseType: '' })),
    item2: v.item2.map(() => ''),
    item3: v.item3.map(() => ''),
    item4Bits: '',
    item4Kb: '',
    item5: v.item5.map(() => ''),
    item6: v.item6.map(() => ''),
    item7: { blanks: Array(9).fill(''), arrName: '', sumValue: '' },
  };
}

export function UmanTrainer() {
  const [variant, setVariant] = useState<UmanVariant>(UMAN_VARIANTS[0]);
  const [ans, setAns] = useState<UmanAnswers>(() => emptyAnswers(UMAN_VARIANTS[0]));
  const [checked, setChecked] = useState(false);

  const selectVariant = (v: UmanVariant) => {
    setVariant(v);
    setAns(emptyAnswers(v));
    setChecked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scoring (Total = 48 p.)
  const calcScores = () => {
    // Item 1: 8p (1p per subpunct: 0.5 cat + 0.5 baseType)
    let s1 = 0;
    variant.item1.forEach((it, i) => {
      const a = ans.item1[i];
      if (a.category === it.category) s1 += 0.5;
      if (a.baseType === it.baseType) s1 += 0.5;
    });
    // Item 2: 6p (A,B,C = 1p each, D = 3p)
    let s2 = 0;
    variant.item2.forEach((it, i) => {
      if (Number(ans.item2[i].trim()) === it.answer) s2 += i === 3 ? 3 : 1;
    });
    // Item 3: 8p (2p each)
    let s3 = 0;
    variant.item3.forEach((it, i) => {
      if (ans.item3[i].trim() === it.answer) s3 += 2;
    });
    // Item 4: 6p (3p a + 3p b)
    let s4 = 0;
    if (Number(ans.item4Bits.trim()) === variant.item4.bitsAnswer) s4 += 3;
    if (Number(ans.item4Kb.trim()) === variant.item4.kbAnswer) s4 += 3;
    // Item 5: 6p (2p each)
    let s5 = 0;
    variant.item5.forEach((it, i) => {
      if (ans.item5[i].trim() === it.answer) s5 += 2;
    });
    // Item 6: 6p (2p each)
    let s6 = 0;
    variant.item6.forEach((it, i) => {
      if (ans.item6[i].trim().replace(/^0+(?=\d)/, '') === it.answer) s6 += 2;
    });
    // Item 7: 8p (5p blanks proportionally, 1p arrName, 2p sum)
    let okBlanks = 0;
    variant.item7.blanks.forEach((b, i) => {
      const norm = normalizeCode(ans.item7.blanks[i] || '');
      if (b.accepted.some((acc) => normalizeCode(acc) === norm)) okBlanks++;
    });
    let s7 = Math.round((okBlanks / 9) * 5);
    if (normalizeCode(ans.item7.arrName) === variant.item7.arrName) s7 += 1;
    if (ans.item7.sumValue.trim() === String(variant.item7.sumAnswer)) s7 += 2;

    const total = Math.round((s1 + s2 + s3 + s4 + s5 + s6 + s7) * 10) / 10;
    return { s1, s2, s3, s4, s5, s6, s7, total, max: 48 };
  };

  const scores = calcScores();
  const grade = calcGrade(scores.total, scores.max);

  const handleCheck = () => {
    setChecked(true);
    try {
      const prev = JSON.parse(localStorage.getItem('teza_xi_progress') || '{}');
      prev[variant.id] = { score: scores.total, max: scores.max, grade, date: new Date().toISOString() };
      localStorage.setItem('teza_xi_progress', JSON.stringify(prev));
    } catch {
      /* ignore storage errors */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Variant selector bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {UMAN_VARIANTS.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => selectVariant(v)}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                  variant.id === v.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Varianta {['I', 'II', 'III', 'IV', 'V'][idx]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => selectVariant(generateRandomUmanVariant())}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
          >
            <Shuffle className="h-4 w-4" />
            Generează test nou
          </button>
        </div>
      </div>

      {/* Results summary banner when checked */}
      {checked && (
        <div className="rounded-2xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-sky-50 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-indigo-600 text-white shadow">
                <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">Nota</span>
                <span className="text-3xl font-extrabold leading-none">{grade}</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Rezultat: {scores.total} / {scores.max} puncte ({Math.round((scores.total / scores.max) * 100)}%)
                </h2>
                <p className="text-sm text-slate-600">
                  Punctaj pe itemi: I1 ({scores.s1}/8) · I2 ({scores.s2}/6) · I3 ({scores.s3}/8) · I4 ({scores.s4}/6) · I5 ({scores.s5}/6) · I6 ({scores.s6}/6) · I7 ({scores.s7}/8)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setAns(emptyAnswers(variant));
                setChecked(false);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reia varianta
            </button>
          </div>
        </div>
      )}

      {/* ITEM 1 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            1. Determinați tipul datelor (simple sau structurate) și tipul datelor simple din componență
          </h3>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {checked ? `${scores.s1} / 8 p.` : '8 puncte'}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {variant.item1.map((it, idx) => {
            const cur = ans.item1[idx];
            const catOk = cur.category === it.category;
            const typeOk = cur.baseType === it.baseType;
            return (
              <div
                key={it.label}
                className={`rounded-xl border p-3.5 ${
                  !checked
                    ? 'border-slate-200 bg-slate-50/50'
                    : catOk && typeOk
                      ? 'border-emerald-300 bg-emerald-50/50'
                      : 'border-rose-300 bg-rose-50/40'
                }`}
              >
                <div className="mb-2.5 flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-800 text-xs font-bold text-white">
                    {it.label}
                  </span>
                  <div className="font-mono text-sm font-semibold text-slate-900">
                    {it.displayType === 'scalar' && (
                      <span className="inline-block rounded border border-slate-300 bg-white px-3 py-1">
                        {(it.values as string[])[0]}
                      </span>
                    )}
                    {it.displayType === 'vector' && (
                      <div className="inline-flex overflow-hidden rounded border border-slate-300 bg-white">
                        {(it.values as string[]).map((val, k) => (
                          <span key={k} className="border-r border-slate-300 px-2.5 py-1 last:border-r-0">
                            {val}
                          </span>
                        ))}
                      </div>
                    )}
                    {it.displayType === 'matrix' && (
                      <div className="inline-block overflow-hidden rounded border border-slate-300 bg-white">
                        {(it.values as string[][]).map((row, rk) => (
                          <div key={rk} className="flex border-b border-slate-300 last:border-b-0">
                            {row.map((val, ck) => (
                              <span key={ck} className="w-8 border-r border-slate-300 py-0.5 text-center last:border-r-0">
                                {val}
                              </span>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={cur.category}
                    onChange={(e) => {
                      const next = [...ans.item1];
                      next[idx] = { ...cur, category: e.target.value };
                      setAns({ ...ans, item1: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
                  >
                    <option value="">Simplu / Structurat...</option>
                    <option value="simplu">Date simple</option>
                    <option value="structurat">Date structurate</option>
                  </select>

                  <select
                    value={cur.baseType}
                    onChange={(e) => {
                      const next = [...ans.item1];
                      next[idx] = { ...cur, baseType: e.target.value };
                      setAns({ ...ans, item1: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
                  >
                    <option value="">Tipul valorii...</option>
                    <option value="int">întreg (int)</option>
                    <option value="float">real (float)</option>
                    <option value="bool">logic (bool)</option>
                    <option value="char">caracter (char)</option>
                  </select>
                </div>

                {checked && !(catOk && typeOk) && (
                  <p className="mt-2 text-xs text-rose-700">{it.explanation}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ITEM 2 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            2. Determinați câte componente are fiecare dintre tablourile declarate mai jos
          </h3>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {checked ? `${scores.s2} / 6 p.` : '6 puncte'}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {variant.item2.map((it, idx) => {
            const ok = Number(ans.item2[idx].trim()) === it.answer;
            return (
              <div key={idx} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <code className="text-sm font-bold text-slate-900">
                  {['A', 'B', 'C', 'D'][idx]}. {it.code}
                </code>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={ans.item2[idx]}
                    onChange={(e) => {
                      const next = [...ans.item2];
                      next[idx] = e.target.value;
                      setAns({ ...ans, item2: next });
                    }}
                    placeholder="nr."
                    className={`w-20 rounded-lg border px-2.5 py-1.5 text-center font-mono text-sm font-bold outline-none ${
                      !checked
                        ? 'border-slate-300 bg-white focus:border-indigo-500'
                        : ok
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-rose-500 bg-rose-50 text-rose-800'
                    }`}
                  />
                  {checked && !ok && <span className="text-xs font-bold text-rose-600">({it.answer})</span>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ITEM 3 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              3. Scrieți ce se va afișa pe ecran în urma executării fiecărui fragment de cod
            </h3>
            <p className="mt-0.5 font-mono text-xs text-slate-500">Variabile: string s; int i, k;</p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {checked ? `${scores.s3} / 8 p.` : '8 puncte'}
          </span>
        </div>

        <div className="space-y-3">
          {variant.item3.map((it, idx) => {
            const ok = ans.item3[idx].trim() === it.answer;
            return (
              <div key={idx} className="grid items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:grid-cols-12">
                <div className="rounded-lg bg-slate-900 p-3 font-mono text-xs leading-6 text-slate-100 sm:col-span-8">
                  {it.codeLines.map((line, lk) => (
                    <div key={lk}>{line}</div>
                  ))}
                </div>
                <div className="sm:col-span-4">
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Rezultat afișat:</label>
                  <input
                    type="text"
                    value={ans.item3[idx]}
                    onChange={(e) => {
                      const next = [...ans.item3];
                      next[idx] = e.target.value;
                      setAns({ ...ans, item3: next });
                    }}
                    placeholder="Scrieți rezultatul..."
                    className={`w-full rounded-lg border px-3 py-2 font-mono text-sm font-semibold outline-none ${
                      !checked
                        ? 'border-slate-300 bg-white focus:border-indigo-500'
                        : ok
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-rose-500 bg-rose-50 text-rose-800'
                    }`}
                  />
                  {checked && !ok && (
                    <p className="mt-1 text-xs text-rose-700">
                      Corect: <strong>{it.answer}</strong> ({it.explanation})
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ITEM 4 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            4. Codificarea informației și volumul unei imagini digitale
          </h3>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {checked ? `${scores.s4} / 6 p.` : '6 puncte'}
          </span>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-800">
              <strong>a)</strong> La un terminal Internet sunt instalate <strong>{variant.item4.messagesCount} {variant.item4.messagesLabel}</strong>.
              Aplicațiile alcătuiesc mulțimea tuturor mesajelor posibile ale unei surse, codificate cu cuvinte binare de lungime egală.
              Calculați cea mai mică lungime a cuvintelor binare necesară:
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-slate-700">Răspuns:</span>
              <input
                type="text"
                value={ans.item4Bits}
                onChange={(e) => setAns({ ...ans, item4Bits: e.target.value })}
                placeholder="?"
                className={`w-24 rounded-lg border px-3 py-1.5 text-center font-mono text-sm font-bold outline-none ${
                  !checked
                    ? 'border-slate-300 bg-white focus:border-indigo-500'
                    : Number(ans.item4Bits.trim()) === variant.item4.bitsAnswer
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-rose-500 bg-rose-50 text-rose-800'
                }`}
              />
              <span className="text-sm font-medium text-slate-600">biți</span>
            </div>
            {checked && (
              <p className="mt-2 text-xs text-indigo-800">{variant.item4.bitsExplanation}</p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-800">
              <strong>b)</strong> Un buton este reprezentat de o imagine digitală cu dimensiunea de{' '}
              <strong>{variant.item4.width} × {variant.item4.height} pixeli</strong> și{' '}
              <strong>{variant.item4.levels} niveluri de luminanță</strong>. Determinați cantitatea de informație în KiloOcteți (KB):
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-slate-700">Răspuns:</span>
              <input
                type="text"
                value={ans.item4Kb}
                onChange={(e) => setAns({ ...ans, item4Kb: e.target.value })}
                placeholder="?"
                className={`w-24 rounded-lg border px-3 py-1.5 text-center font-mono text-sm font-bold outline-none ${
                  !checked
                    ? 'border-slate-300 bg-white focus:border-indigo-500'
                    : Number(ans.item4Kb.trim()) === variant.item4.kbAnswer
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-rose-500 bg-rose-50 text-rose-800'
                }`}
              />
              <span className="text-sm font-medium text-slate-600">KB</span>
            </div>
            {checked && (
              <p className="mt-2 text-xs text-indigo-800">{variant.item4.kbExplanation}</p>
            )}
          </div>
        </div>
      </section>

      {/* ITEMS 5 & 6 */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">5. Conversie Binar → Zecimal</h3>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {checked ? `${scores.s5} / 6 p.` : '6 puncte'}
            </span>
          </div>
          <div className="space-y-3">
            {variant.item5.map((it, idx) => {
              const ok = ans.item5[idx].trim() === it.answer;
              return (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-slate-800">
                      {['a', 'b', 'c'][idx]}). ({it.prompt})<sub>2</sub> =
                    </span>
                    <input
                      type="text"
                      value={ans.item5[idx]}
                      onChange={(e) => {
                        const next = [...ans.item5];
                        next[idx] = e.target.value;
                        setAns({ ...ans, item5: next });
                      }}
                      placeholder="(?)₁₀"
                      className={`w-28 rounded-lg border px-2.5 py-1.5 text-center font-mono text-sm font-bold outline-none ${
                        !checked
                          ? 'border-slate-300 bg-white focus:border-indigo-500'
                          : ok
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : 'border-rose-500 bg-rose-50 text-rose-800'
                      }`}
                    />
                  </div>
                  {checked && !ok && <p className="mt-1.5 text-xs text-rose-700">{it.explanation}</p>}
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">6. Conversie Zecimal → Binar</h3>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {checked ? `${scores.s6} / 6 p.` : '6 puncte'}
            </span>
          </div>
          <div className="space-y-3">
            {variant.item6.map((it, idx) => {
              const ok = ans.item6[idx].trim().replace(/^0+(?=\d)/, '') === it.answer;
              return (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-slate-800">
                      {['a', 'b', 'c'][idx]}). ({it.prompt})<sub>10</sub> =
                    </span>
                    <input
                      type="text"
                      value={ans.item6[idx]}
                      onChange={(e) => {
                        const next = [...ans.item6];
                        next[idx] = e.target.value;
                        setAns({ ...ans, item6: next });
                      }}
                      placeholder="(?)₂"
                      className={`w-36 rounded-lg border px-2.5 py-1.5 text-center font-mono text-sm font-bold outline-none ${
                        !checked
                          ? 'border-slate-300 bg-white focus:border-indigo-500'
                          : ok
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : 'border-rose-500 bg-rose-50 text-rose-800'
                      }`}
                    />
                  </div>
                  {checked && !ok && <p className="mt-1.5 text-xs text-rose-700">{it.explanation}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ITEM 7 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            7. Completați programul C++ <code>pr1</code> și determinați rezultatul execuției
          </h3>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {checked ? `${scores.s7} / 8 p.` : '8 puncte'}
          </span>
        </div>

        <CodeFillCard
          data={variant.item7}
          value={ans.item7}
          onChange={(next) => setAns({ ...ans, item7: next })}
          checked={checked}
        />
      </section>

      {/* External problems notice */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="text-sm text-amber-950">
            <strong>Problemele de programare C++ (Itemii 8, 9, 10)</strong> se rezolvă separat, pe platforma dedicată cu compilator și autoverificare.
          </div>
        </div>
        <a
          href={EXTERNAL_PROBLEMS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Deschide problemele C++
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {/* Bottom check button */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2 pb-10">
        <button
          type="button"
          onClick={handleCheck}
          className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
        >
          <CheckCircle2 className="h-5 w-5" />
          Verifică răspunsurile
        </button>
        {checked && (
          <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800 ring-1 ring-emerald-200">
            <Award className="h-5 w-5 text-emerald-600" />
            Scor: {scores.total} / {scores.max} p. (Nota {grade})
          </div>
        )}
      </div>
    </div>
  );
}
