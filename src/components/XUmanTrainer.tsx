'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Award,
  AlertCircle,
  ExternalLink,
  XCircle,
} from 'lucide-react';
import { X_UMAN_VARIANTS, generateRandomXUmanVariant } from '@/data/xUmanData';
import { calcGrade, normalizeCode, type XUmanVariant } from '@/lib/types';
import { EXTERNAL_PROBLEMS_URL } from '@/lib/config';

interface XUmanAnswers {
  item1: string[]; // 6 data types
  item2: string[]; // 8 'A' | 'F' | ''
  item3: { type: string; value: string }[]; // 8 expressions
  item4: string[][]; // 8 rows × 3 computed cols (c4, c5, y)
  item5: string[]; // 4 x values after if/else
  item6: string[]; // 6 <cmath> values
  item7Blanks: [string, string, string, string, string];
  item7Vars: string;
  item7Out: string;
}

function emptyXUmanAnswers(v: XUmanVariant): XUmanAnswers {
  return {
    item1: v.item1.map(() => ''),
    item2: v.item2.map(() => ''),
    item3: v.item3.exprs.map(() => ({ type: '', value: '' })),
    item4: Array.from({ length: 8 }, () => ['', '', '']),
    item5: v.item5.sequences.map(() => ''),
    item6: v.item6.map(() => ''),
    item7Blanks: ['', '', '', '', ''],
    item7Vars: '',
    item7Out: '',
  };
}

function normVal(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, '');
}

function checkVarNames(raw: string, v1: string, v2: string): boolean {
  const parts = raw
    .trim()
    .toLowerCase()
    .split(/[\s,;și]+/)
    .filter(Boolean);
  if (parts.length !== 2) return false;
  const set = new Set(parts);
  return set.has(v1.toLowerCase()) && set.has(v2.toLowerCase());
}

export function XUmanTrainer() {
  const [variant, setVariant] = useState<XUmanVariant>(X_UMAN_VARIANTS[0]);
  const [ans, setAns] = useState<XUmanAnswers>(() => emptyXUmanAnswers(X_UMAN_VARIANTS[0]));
  const [checked, setChecked] = useState(false);

  const selectVariant = (v: XUmanVariant) => {
    setVariant(v);
    setAns(emptyXUmanAnswers(v));
    setChecked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scoring (Total = 40 p. cu autoverificare: I1=3, I2=8, I3=8, I4=6, I5=4, I6=6, I7=5)
  const calcScores = () => {
    // Item 1: 3p (0.5p × 6)
    let s1 = 0;
    variant.item1.forEach((it, i) => {
      if (ans.item1[i] === it.answer) s1 += 0.5;
    });

    // Item 2: 8p (1p × 8 A/F)
    let s2 = 0;
    variant.item2.forEach((it, i) => {
      if (ans.item2[i] === it.answer) s2 += 1;
    });

    // Item 3: 8p (0.5p type + 0.5p value × 8)
    let s3 = 0;
    variant.item3.exprs.forEach((e, i) => {
      if (ans.item3[i].type === e.expectedType) s3 += 0.5;
      const nv = normVal(ans.item3[i].value);
      if (e.acceptedValues.some((acc) => normVal(acc) === nv)) s3 += 0.5;
    });

    // Item 4: 6p (2p per column c4, c5, y — 1p if >=6/8 rows ok)
    const colMatches = [0, 1, 2].map((col) =>
      variant.item4.rows.filter((row, r) => {
        const exp = col === 0 ? row.c4 : col === 1 ? row.c5 : row.y;
        return ans.item4[r][col].trim() === String(exp);
      }).length
    );
    let s4 = 0;
    colMatches.forEach((m) => {
      s4 += m === 8 ? 2 : m >= 6 ? 1 : 0;
    });

    // Item 5: 4p (1p × 4 if/else traces)
    let s5 = 0;
    variant.item5.sequences.forEach((seq, i) => {
      if (ans.item5[i].trim() === String(seq.expected)) s5 += 1;
    });

    // Item 6: 6p (1p × 6 <cmath> expressions)
    let s6 = 0;
    variant.item6.forEach((cm, i) => {
      const raw = ans.item6[i].trim().replace(',', '.');
      if (raw !== '' && Number(raw) === cm.answer) s6 += 1;
    });

    // Item 7: 5p (3p blanks + 1p var names + 1p output)
    const b = ans.item7Blanks.map((x) => normalizeCode(x));
    const b0Ok = b[0] === variant.item7.v1;
    const b1Ok = b[1] === variant.item7.v2;
    const multOk =
      (b[2] === String(variant.item7.multConst) && b[3] === variant.item7.multVar) ||
      (b[2] === variant.item7.multVar && b[3] === String(variant.item7.multConst));
    const b4Ok = b[4] === variant.item7.subVar;
    let s7 = 0;
    if (b0Ok && b1Ok && multOk && b4Ok) {
      s7 += 3;
    } else {
      let part = 0;
      if (b0Ok) part += 0.5;
      if (b1Ok) part += 0.5;
      if (multOk) part += 1;
      if (b4Ok) part += 0.5;
      s7 += Math.min(2.5, part);
    }
    const i7VarsOk = checkVarNames(ans.item7Vars, variant.item7.v1, variant.item7.v2);
    if (i7VarsOk) s7 += 1;
    const i7OutOk = ans.item7Out.trim() === String(variant.item7.outputAnswer);
    if (i7OutOk) s7 += 1;

    const total = Math.round((s1 + s2 + s3 + s4 + s5 + s6 + s7) * 10) / 10;
    return {
      s1,
      s2,
      s3,
      s4,
      s5,
      s6,
      s7,
      total,
      max: 40,
      b0Ok,
      b1Ok,
      multOk,
      b4Ok,
      i7VarsOk,
      i7OutOk,
    };
  };

  const scores = calcScores();
  const grade = calcGrade(scores.total, scores.max);

  const handleCheck = () => {
    setChecked(true);
    try {
      const prev = JSON.parse(localStorage.getItem('teza_xi_progress') || '{}');
      prev[variant.id] = {
        score: scores.total,
        max: scores.max,
        grade,
        date: new Date().toISOString(),
      };
      localStorage.setItem('teza_xi_progress', JSON.stringify(prev));
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAns(emptyXUmanAnswers(variant));
    setChecked(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-8">
      {/* Header + Variant selector (10 variants: I - X + Random) */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-block rounded-full bg-violet-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-800">
              Clasa a X-a • Profil Umanist
            </span>
            <h1 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
              {variant.title} — Teză Semestrială (Iarnă)
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Itemii 1–7 cu autoverificare instantanee (40 puncte) • Fără problemele de programare 8–10
            </p>
          </div>
          <button
            type="button"
            onClick={() => selectVariant(generateRandomXUmanVariant())}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            <Shuffle className="h-4 w-4" />
            Variantă aleatorie
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {X_UMAN_VARIANTS.map((v) => {
            const active = variant.id === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => selectVariant(v)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 sm:py-2 sm:text-sm ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {v.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Banner */}
      {checked && (
        <div className="mb-6 rounded-2xl border-2 border-violet-300 bg-gradient-to-r from-violet-50 via-white to-indigo-50 p-5 shadow-md sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-sm">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <div className="text-sm font-semibold text-violet-800">Rezultatul tău la {variant.title}</div>
                <div className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {scores.total} / {scores.max} puncte{' '}
                  <span className="ml-2 inline-block rounded-xl bg-violet-100 px-3 py-1 text-lg text-violet-800">
                    Nota orientativă: {grade}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span>I1: {scores.s1}/3</span>
                  <span>I2: {scores.s2}/8</span>
                  <span>I3: {scores.s3}/8</span>
                  <span>I4: {scores.s4}/6</span>
                  <span>I5: {scores.s5}/4</span>
                  <span>I6: {scores.s6}/6</span>
                  <span>I7: {scores.s7}/5</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reîncearcă
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* ================= ITEM 1 (3 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 1. Tipul de date al constantelor
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s1} / 3 p.` : '3 puncte'}
            </span>
          </div>
          <p className="mb-4 text-sm text-slate-600">
            Precizați tipul de date al fiecărei constante (valori) din limbajul C++:
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {variant.item1.map((it, i) => {
              const ok = ans.item1[i] === it.answer;
              return (
                <div
                  key={it.letter}
                  className={`rounded-xl border p-3.5 transition ${
                    checked
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-rose-300 bg-rose-50/50'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-slate-500">{it.letter})</span>
                    <code className="rounded-lg bg-white px-2.5 py-1 font-mono text-base font-bold text-slate-900 shadow-xs ring-1 ring-slate-200">
                      {it.value}
                    </code>
                  </div>
                  <select
                    value={ans.item1[i]}
                    onChange={(e) => {
                      const next = [...ans.item1];
                      next[i] = e.target.value;
                      setAns({ ...ans, item1: next });
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-medium text-slate-800 focus:border-violet-500 focus:outline-none"
                  >
                    <option value="">— alege tipul —</option>
                    <option value="int">int</option>
                    <option value="float">float / double</option>
                    <option value="bool">bool</option>
                    <option value="char">char</option>
                  </select>
                  {checked && !ok && (
                    <p className="mt-2 text-xs text-rose-700">{it.explanation}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= ITEM 2 (8 p. Adevărat / Fals) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 2. Afirmații Adevărat / Fals
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s2} / 8 p.` : '8 puncte'}
            </span>
          </div>
          <p className="mb-4 text-sm text-slate-600">
            Citiți fiecare afirmație și selectați <strong>A</strong> (Adevărat) sau <strong>F</strong> (Fals):
          </p>

          <div className="space-y-2.5">
            {variant.item2.map((it, i) => {
              const selected = ans.item2[i];
              const ok = selected === it.answer;
              return (
                <div
                  key={it.letter}
                  className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center ${
                    checked
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-rose-300 bg-rose-50/50'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="min-w-0 flex-1 text-sm text-slate-800">
                    <span className="mr-2 font-bold text-violet-700">{it.letter})</span>
                    {it.statement}
                    {checked && !ok && (
                      <div className="mt-1 text-xs font-semibold text-rose-700">
                        Corect: {it.answer === 'A' ? 'Adevărat (A)' : 'Fals (F)'}
                        {it.note ? ` — ${it.note}` : ''}
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {(['A', 'F'] as const).map((opt) => {
                      const isPicked = selected === opt;
                      const isRight = it.answer === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            const next = [...ans.item2];
                            next[i] = opt;
                            setAns({ ...ans, item2: next });
                          }}
                          className={`h-9 w-12 rounded-xl border font-bold text-sm transition ${
                            checked
                              ? isRight
                                ? 'border-emerald-500 bg-emerald-600 text-white'
                                : isPicked
                                ? 'border-rose-400 bg-rose-500 text-white'
                                : 'border-slate-200 bg-white text-slate-400'
                              : isPicked
                              ? 'border-violet-600 bg-violet-600 text-white shadow-xs'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= ITEM 3 (8 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 3. Evaluarea expresiilor C++ (tip și valoare)
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s3} / 8 p.` : '8 puncte'}
            </span>
          </div>

          <div className="mb-4 rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-100 sm:text-sm">
            {variant.item3.decls.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-bold uppercase text-slate-600">
                  <th className="px-3 py-2.5">Expresie</th>
                  <th className="px-3 py-2.5">Tip de date</th>
                  <th className="px-3 py-2.5">Valoarea</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {variant.item3.exprs.map((e, i) => {
                  const typeOk = ans.item3[i].type === e.expectedType;
                  const valOk = e.acceptedValues.some(
                    (acc) => normVal(acc) === normVal(ans.item3[i].value)
                  );
                  return (
                    <tr key={e.expr} className="align-top">
                      <td className="px-3 py-2.5 font-mono font-bold text-slate-900">{e.expr}</td>
                      <td className="px-3 py-2">
                        <select
                          value={ans.item3[i].type}
                          onChange={(ev) => {
                            const next = ans.item3.map((row, idx) =>
                              idx === i ? { ...row, type: ev.target.value } : row
                            );
                            setAns({ ...ans, item3: next });
                          }}
                          className={`w-full rounded-lg border px-2.5 py-1.5 text-sm ${
                            checked
                              ? typeOk
                                ? 'border-emerald-400 bg-emerald-50'
                                : 'border-rose-400 bg-rose-50'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          <option value="">— tip —</option>
                          <option value="int">int</option>
                          <option value="float">float / double</option>
                          <option value="bool">bool</option>
                        </select>
                        {checked && !typeOk && (
                          <div className="mt-1 text-xs text-rose-700">
                            Corect: <strong>{e.expectedType === 'float' ? 'float / double' : e.expectedType}</strong>
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="text"
                          placeholder="ex: 12 sau true"
                          value={ans.item3[i].value}
                          onChange={(ev) => {
                            const next = ans.item3.map((row, idx) =>
                              idx === i ? { ...row, value: ev.target.value } : row
                            );
                            setAns({ ...ans, item3: next });
                          }}
                          className={`w-full rounded-lg border px-2.5 py-1.5 font-mono text-sm ${
                            checked
                              ? valOk
                                ? 'border-emerald-400 bg-emerald-50'
                                : 'border-rose-400 bg-rose-50'
                              : 'border-slate-300 bg-white'
                          }`}
                        />
                        {checked && !valOk && (
                          <div className="mt-1 text-xs text-rose-700">
                            Corect: <strong>{e.canonicalValue}</strong>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= ITEM 4 (6 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 4. Tabelul de adevăr al funcției logice
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s4} / 6 p.` : '6 puncte'}
            </span>
          </div>

          <div className="mb-4 rounded-xl border border-violet-200 bg-violet-50/70 px-4 py-3 text-center font-mono text-lg font-bold text-slate-900">
            {variant.item4.formulaDisplay}
          </div>
          <p className="mb-3 text-xs text-slate-500 sm:text-sm">
            Completați coloanele intermediare și coloana finală <code>y</code> cu valori <code>0</code> sau <code>1</code>:
          </p>

          <div className="overflow-x-auto">
            <table className="mx-auto w-full max-w-2xl border-collapse text-center font-mono text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-800">
                  <th className="border border-slate-300 px-2 py-2">x₁</th>
                  <th className="border border-slate-300 px-2 py-2">x₂</th>
                  <th className="border border-slate-300 px-2 py-2">x₃</th>
                  <th className="border border-slate-300 bg-violet-50 px-2 py-2">{variant.item4.col4Header}</th>
                  <th className="border border-slate-300 bg-violet-50 px-2 py-2">{variant.item4.col5Header}</th>
                  <th className="border border-slate-300 bg-indigo-50 px-2 py-2 font-extrabold">y</th>
                </tr>
              </thead>
              <tbody>
                {variant.item4.rows.map((row, r) => (
                  <tr key={r}>
                    <td className="border border-slate-200 bg-slate-50 py-1.5 font-semibold">{row.x1}</td>
                    <td className="border border-slate-200 bg-slate-50 py-1.5 font-semibold">{row.x2}</td>
                    <td className="border border-slate-200 bg-slate-50 py-1.5 font-semibold">{row.x3}</td>
                    {[row.c4, row.c5, row.y].map((exp, col) => {
                      const val = ans.item4[r][col];
                      const ok = val.trim() === String(exp);
                      return (
                        <td key={col} className="border border-slate-200 p-1">
                          <div className="flex items-center justify-center gap-1">
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={1}
                              value={val}
                              onChange={(e) => {
                                const ch = e.target.value.replace(/[^01]/g, '');
                                const next = ans.item4.map((rr, idx) =>
                                  idx === r ? rr.map((cc, cidx) => (cidx === col ? ch : cc)) : rr
                                );
                                setAns({ ...ans, item4: next });
                              }}
                              className={`h-8 w-10 rounded-md border text-center font-mono text-sm font-bold focus:outline-none ${
                                checked
                                  ? ok
                                    ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                                    : 'border-rose-400 bg-rose-50 text-rose-900'
                                  : 'border-slate-300 bg-white focus:border-violet-500'
                              }`}
                            />
                            {checked && !ok && (
                              <span className="text-xs font-bold text-rose-600">({exp})</span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= ITEM 5 (4 p. if / if-else trace) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 5. Trasarea instrucțiunilor decizionale if / if-else
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s5} / 4 p.` : '4 puncte'}
            </span>
          </div>

          <div className="mb-4 rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-violet-300 sm:text-sm">
            int n = {variant.item5.n}, i = {variant.item5.i}, x;
          </div>
          <p className="mb-4 text-sm text-slate-600">
            Determinați și scrieți valoarea variabilei <code>x</code> după execuția fiecărei secvențe:
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {variant.item5.sequences.map((seq, idx) => {
              const ok = ans.item5[idx].trim() === String(seq.expected);
              return (
                <div
                  key={idx}
                  className={`flex flex-col justify-between gap-3 rounded-xl border p-4 ${
                    checked
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-rose-300 bg-rose-50/50'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="rounded-lg bg-white p-3 font-mono text-xs font-semibold text-slate-900 ring-1 ring-slate-200 sm:text-sm">
                    {seq.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-slate-700">x =</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={ans.item5[idx]}
                      onChange={(e) => {
                        const next = [...ans.item5];
                        next[idx] = e.target.value;
                        setAns({ ...ans, item5: next });
                      }}
                      className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-center font-mono text-sm font-bold"
                    />
                    {checked && !ok && (
                      <span className="text-xs font-bold text-rose-700">Corect: {seq.expected}</span>
                    )}
                  </div>
                  {checked && !ok && (
                    <div className="text-xs text-rose-700">{seq.explanation}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= ITEM 6 (6 p. <cmath>) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 6. Funcții matematice din &lt;cmath&gt;
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s6} / 6 p.` : '6 puncte'}
            </span>
          </div>
          <p className="mb-4 text-sm text-slate-600">
            Determinați valoarea fiecărei expresii C++ (presupuneți <code>#include &lt;cmath&gt;</code>):
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {variant.item6.map((cm, idx) => {
              const raw = ans.item6[idx].trim().replace(',', '.');
              const ok = raw !== '' && Number(raw) === cm.answer;
              return (
                <div
                  key={cm.letter}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3.5 ${
                    checked
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-rose-300 bg-rose-50/50'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="font-mono text-sm font-bold text-slate-900">
                    <span className="mr-1.5 text-violet-700">{cm.letter})</span>
                    {cm.expr} =
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={ans.item6[idx]}
                      onChange={(e) => {
                        const next = [...ans.item6];
                        next[idx] = e.target.value;
                        setAns({ ...ans, item6: next });
                      }}
                      className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-center font-mono text-sm font-bold"
                    />
                    {checked && !ok && (
                      <span className="text-xs font-bold text-rose-700">({cm.answer})</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= ITEM 7 (5 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 7. Completarea programului C++
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s7} / 5 p.` : '5 puncte'}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-900 p-4 font-mono text-xs leading-loose text-slate-100 sm:text-sm">
              <div>#include &lt;iostream&gt;</div>
              <div>using namespace std;</div>
              <div className="mt-2">int main()</div>
              <div>{'{'}</div>
              <div className="pl-4">
                int{' '}
                <input
                  type="text"
                  value={ans.item7Blanks[0]}
                  onChange={(e) => {
                    const next: [string, string, string, string, string] = [...ans.item7Blanks];
                    next[0] = e.target.value;
                    setAns({ ...ans, item7Blanks: next });
                  }}
                  className={`mx-1 w-12 rounded border px-1.5 py-0.5 text-center font-mono text-sm font-bold text-slate-900 ${
                    checked
                      ? scores.b0Ok
                        ? 'border-emerald-400 bg-emerald-100'
                        : 'border-rose-400 bg-rose-100'
                      : 'border-slate-500 bg-white'
                  }`}
                />
                , {variant.item7.v2};
              </div>
              <div className="pl-4">
                cin &gt;&gt; {variant.item7.v1} &gt;&gt;{' '}
                <input
                  type="text"
                  value={ans.item7Blanks[1]}
                  onChange={(e) => {
                    const next: [string, string, string, string, string] = [...ans.item7Blanks];
                    next[1] = e.target.value;
                    setAns({ ...ans, item7Blanks: next });
                  }}
                  className={`mx-1 w-12 rounded border px-1.5 py-0.5 text-center font-mono text-sm font-bold text-slate-900 ${
                    checked
                      ? scores.b1Ok
                        ? 'border-emerald-400 bg-emerald-100'
                        : 'border-rose-400 bg-rose-100'
                      : 'border-slate-500 bg-white'
                  }`}
                />
                ;
              </div>
              <div className="pl-4">
                cout &lt;&lt;{' '}
                <input
                  type="text"
                  value={ans.item7Blanks[2]}
                  onChange={(e) => {
                    const next: [string, string, string, string, string] = [...ans.item7Blanks];
                    next[2] = e.target.value;
                    setAns({ ...ans, item7Blanks: next });
                  }}
                  className={`mx-0.5 w-11 rounded border px-1 py-0.5 text-center font-mono text-sm font-bold text-slate-900 ${
                    checked
                      ? scores.multOk
                        ? 'border-emerald-400 bg-emerald-100'
                        : 'border-rose-400 bg-rose-100'
                      : 'border-slate-500 bg-white'
                  }`}
                />{' '}
                *{' '}
                <input
                  type="text"
                  value={ans.item7Blanks[3]}
                  onChange={(e) => {
                    const next: [string, string, string, string, string] = [...ans.item7Blanks];
                    next[3] = e.target.value;
                    setAns({ ...ans, item7Blanks: next });
                  }}
                  className={`mx-0.5 w-11 rounded border px-1 py-0.5 text-center font-mono text-sm font-bold text-slate-900 ${
                    checked
                      ? scores.multOk
                        ? 'border-emerald-400 bg-emerald-100'
                        : 'border-rose-400 bg-rose-100'
                      : 'border-slate-500 bg-white'
                  }`}
                />{' '}
                -{' '}
                <input
                  type="text"
                  value={ans.item7Blanks[4]}
                  onChange={(e) => {
                    const next: [string, string, string, string, string] = [...ans.item7Blanks];
                    next[4] = e.target.value;
                    setAns({ ...ans, item7Blanks: next });
                  }}
                  className={`mx-0.5 w-11 rounded border px-1 py-0.5 text-center font-mono text-sm font-bold text-slate-900 ${
                    checked
                      ? scores.b4Ok
                        ? 'border-emerald-400 bg-emerald-100'
                        : 'border-rose-400 bg-rose-100'
                      : 'border-slate-500 bg-white'
                  }`}
                />
                ;
              </div>
              <div className="pl-4">return 0;</div>
              <div>{'}'}</div>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="rounded-xl bg-slate-50 p-3.5">
                <strong>Cerința:</strong> {variant.item7.requirement}
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-800">
                  3. Scrieți numele variabilelor utilizate în program:
                </label>
                <input
                  type="text"
                  placeholder={`ex: ${variant.item7.v1}, ${variant.item7.v2}`}
                  value={ans.item7Vars}
                  onChange={(e) => setAns({ ...ans, item7Vars: e.target.value })}
                  className={`w-full rounded-xl border px-3 py-2 font-mono text-sm ${
                    checked
                      ? scores.i7VarsOk
                        ? 'border-emerald-400 bg-emerald-50'
                        : 'border-rose-400 bg-rose-50'
                      : 'border-slate-300 bg-white'
                  }`}
                />
                {checked && !scores.i7VarsOk && (
                  <p className="mt-1 text-xs text-rose-700">
                    Corect: <code>{variant.item7.v1}, {variant.item7.v2}</code>
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-800">
                  4. Ce se va afișa dacă vor fi introduse{' '}
                  <code>
                    {variant.item7.v1} = {variant.item7.sampleV1}
                  </code>{' '}
                  și{' '}
                  <code>
                    {variant.item7.v2} = {variant.item7.sampleV2}
                  </code>
                  ?
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="rezultat"
                  value={ans.item7Out}
                  onChange={(e) => setAns({ ...ans, item7Out: e.target.value })}
                  className={`w-full rounded-xl border px-3 py-2 font-mono text-sm font-bold ${
                    checked
                      ? scores.i7OutOk
                        ? 'border-emerald-400 bg-emerald-50'
                        : 'border-rose-400 bg-rose-50'
                      : 'border-slate-300 bg-white'
                  }`}
                />
                {checked && !scores.i7OutOk && (
                  <p className="mt-1 text-xs text-rose-700">
                    Corect: <strong>{variant.item7.outputAnswer}</strong> ({variant.item7.canonicalExpr})
                  </p>
                )}
              </div>

              {checked && !(scores.b0Ok && scores.b1Ok && scores.multOk && scores.b4Ok) && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <strong>Cod corect:</strong> <code>int {variant.item7.v1}, {variant.item7.v2};</code> ·{' '}
                    <code>cin &gt;&gt; {variant.item7.v1} &gt;&gt; {variant.item7.v2};</code> ·{' '}
                    <code>cout &lt;&lt; {variant.item7.canonicalExpr};</code>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Action buttons */}
        <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:p-5">
          <div className="flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
            <AlertCircle className="h-4 w-4 shrink-0 text-violet-600" />
            Apasă „Verifică testul” pentru punctaj instantaneu și explicații.
          </div>
          <div className="flex w-full gap-3 sm:w-auto">
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:flex-none"
            >
              Resetează
            </button>
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-600/20 transition hover:bg-violet-700 sm:flex-none"
            >
              <CheckCircle2 className="h-4 w-4" />
              Verifică testul
            </button>
          </div>
        </div>

        {/* External C++ problems reminder */}
        <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white shadow-sm sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Itemii 8–10 • Elaborare programe C++
              </div>
              <p className="mt-1 text-sm text-slate-300">
                Problemele de programare C++ (<code>if / else if / switch</code> și decizie cu praguri) se exersează pe platforma externă de autoverificare.
              </p>
            </div>
            <a
              href={EXTERNAL_PROBLEMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
            >
              Probleme C++
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
