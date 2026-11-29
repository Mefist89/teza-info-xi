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
import { X_REAL_VARIANTS, generateRandomXRealVariant } from '@/data/xRealData';
import { calcGrade, normalizeCode, type XRealVariant } from '@/lib/types';
import { EXTERNAL_PROBLEMS_URL } from '@/lib/config';

interface XRealAnswers {
  item1: string[]; // 6 data types
  item2: string[]; // 5 matched descriptions
  item3: { type: string; value: string }[]; // 8 expressions
  item4: string[][]; // 8 rows × 3 computed cols (c4, c5, y)
  item5Orders: string[]; // N boxes (prefilled initialized)
  item5Value: string;
  item6Loops: string[]; // 3 repetition counts
  item6Lit: string; // 'float' | 'char' | 'bool'
  item7Blanks: [string, string, string, string, string]; // int _, cin >> v1 >> _, cout << _ * _ - _
  item7Vars: string;
  item7Out: string;
}

function emptyXRealAnswers(v: XRealVariant): XRealAnswers {
  const initOrders = Array<string>(v.item5.boxCount).fill('');
  v.item5.tokens.forEach((t) => {
    if (t.boxIdx !== undefined && t.prefilled !== undefined) {
      initOrders[t.boxIdx] = String(t.prefilled);
    }
  });
  return {
    item1: v.item1.map(() => ''),
    item2: v.item2.pairs.map(() => ''),
    item3: v.item3.exprs.map(() => ({ type: '', value: '' })),
    item4: Array.from({ length: 8 }, () => ['', '', '']),
    item5Orders: initOrders,
    item5Value: '',
    item6Loops: v.item6.loops.map(() => ''),
    item6Lit: '',
    item7Blanks: ['', '', '', '', ''],
    item7Vars: '',
    item7Out: '',
  };
}

function normVal(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, '');
}

function checkOrderDAG(
  orders: string[],
  boxCount: number,
  deps: [number, number][]
): { valid: boolean; satisfied: number; totalDeps: number; distinctValid: boolean } {
  const nums = orders.map((s) => Number(s.trim()));
  const distinctValid =
    nums.length === boxCount &&
    nums.every((n) => Number.isInteger(n) && n >= 1 && n <= boxCount) &&
    new Set(nums).size === boxCount;

  if (!distinctValid) {
    return { valid: false, satisfied: 0, totalDeps: deps.length, distinctValid: false };
  }
  let satisfied = 0;
  for (const [u, w] of deps) {
    if (nums[u] < nums[w]) satisfied++;
  }
  return {
    valid: satisfied === deps.length,
    satisfied,
    totalDeps: deps.length,
    distinctValid: true,
  };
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

export function XRealTrainer() {
  const [variant, setVariant] = useState<XRealVariant>(X_REAL_VARIANTS[0]);
  const [ans, setAns] = useState<XRealAnswers>(() => emptyXRealAnswers(X_REAL_VARIANTS[0]));
  const [checked, setChecked] = useState(false);

  const selectVariant = (v: XRealVariant) => {
    setVariant(v);
    setAns(emptyXRealAnswers(v));
    setChecked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scoring (Total = 39 p. cu autoverificare: I1=3, I2=5, I3=8, I4=8, I5=6, I6=4, I7=5)
  const calcScores = () => {
    // Item 1: 3p (0.5p × 6)
    let s1 = 0;
    variant.item1.forEach((it, i) => {
      if (ans.item1[i] === it.answer) s1 += 0.5;
    });

    // Item 2: 5p (1p × 5)
    let s2 = 0;
    variant.item2.pairs.forEach((p, i) => {
      if (ans.item2[i] === p.correctRight) s2 += 1;
    });

    // Item 3: 8p (0.5p type + 0.5p value × 8)
    let s3 = 0;
    variant.item3.exprs.forEach((e, i) => {
      if (ans.item3[i].type === e.expectedType) s3 += 0.5;
      const nv = normVal(ans.item3[i].value);
      if (e.acceptedValues.some((acc) => normVal(acc) === nv)) s3 += 0.5;
    });

    // Item 4: 8p (c4: 2p, c5: 3p, y: 3p — partial half if >=6/8 rows ok)
    const colMatches = [0, 1, 2].map((col) =>
      variant.item4.rows.filter((row, r) => {
        const exp = col === 0 ? row.c4 : col === 1 ? row.c5 : row.y;
        return ans.item4[r][col].trim() === String(exp);
      }).length
    );
    let s4 = 0;
    s4 += colMatches[0] === 8 ? 2 : colMatches[0] >= 6 ? 1 : 0;
    s4 += colMatches[1] === 8 ? 3 : colMatches[1] >= 6 ? 1.5 : 0;
    s4 += colMatches[2] === 8 ? 3 : colMatches[2] >= 6 ? 1.5 : 0;

    // Item 5: 6p (4p order DAG + 2p value)
    const dagRes = checkOrderDAG(ans.item5Orders, variant.item5.boxCount, variant.item5.deps);
    let s5 = dagRes.valid
      ? 4
      : dagRes.distinctValid && dagRes.satisfied >= Math.ceil(dagRes.totalDeps * 0.6)
      ? 2
      : 0;
    const i5ValOk = variant.item5.acceptedValues.some(
      (acc) => normVal(acc) === normVal(ans.item5Value)
    );
    if (i5ValOk) s5 += 2;

    // Item 6: 4p (3 × 1p loops + 1p literal)
    let s6 = 0;
    variant.item6.loops.forEach((lp, i) => {
      if (ans.item6Loops[i].trim() === String(lp.reps)) s6 += 1;
    });
    if (ans.item6Lit === variant.item6.literalType) s6 += 1;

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
      max: 39,
      dagRes,
      i5ValOk,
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
    setAns(emptyXRealAnswers(variant));
    setChecked(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-8">
      {/* Header + Variant selector (10 variants: I - X + Random) */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
              Clasa a X-a • Profil Real
            </span>
            <h1 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
              {variant.title} — Teză Semestrială (Iarnă)
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Itemii 1–7 cu autoverificare instantanee (39 puncte) • Fără problemele de programare 8–10
            </p>
          </div>
          <button
            type="button"
            onClick={() => selectVariant(generateRandomXRealVariant())}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            <Shuffle className="h-4 w-4" />
            Variantă aleatorie
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {X_REAL_VARIANTS.map((v) => {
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
        <div className="mb-6 rounded-2xl border-2 border-teal-300 bg-gradient-to-r from-teal-50 via-white to-emerald-50 p-5 shadow-md sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <div className="text-sm font-semibold text-teal-800">Rezultatul tău la {variant.title}</div>
                <div className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {scores.total} / {scores.max} puncte{' '}
                  <span className="ml-2 inline-block rounded-xl bg-teal-100 px-3 py-1 text-lg text-teal-800">
                    Nota orientativă: {grade}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span>I1: {scores.s1}/3</span>
                  <span>I2: {scores.s2}/5</span>
                  <span>I3: {scores.s3}/8</span>
                  <span>I4: {scores.s4}/8</span>
                  <span>I5: {scores.s5}/6</span>
                  <span>I6: {scores.s6}/4</span>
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
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-medium text-slate-800 focus:border-teal-500 focus:outline-none"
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

        {/* ================= ITEM 2 (5 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 2. Asociere instrucțiuni, operatori și noțiuni
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s2} / 5 p.` : '5 puncte'}
            </span>
          </div>
          <p className="mb-4 text-sm text-slate-600">{variant.item2.prompt}</p>

          <div className="space-y-3">
            {variant.item2.pairs.map((p, i) => {
              const ok = ans.item2[i] === p.correctRight;
              return (
                <div
                  key={p.left}
                  className={`flex flex-col gap-2 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                    checked
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-rose-300 bg-rose-50/50'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <code className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-sm font-bold text-teal-300">
                    {p.left}
                  </code>
                  <div className="min-w-0 flex-1 sm:max-w-xl">
                    <select
                      value={ans.item2[i]}
                      onChange={(e) => {
                        const next = [...ans.item2];
                        next[i] = e.target.value;
                        setAns({ ...ans, item2: next });
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
                    >
                      <option value="">— selectează descrierea —</option>
                      {variant.item2.rightOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {checked && !ok && (
                      <p className="mt-1.5 text-xs text-rose-700">
                        Corect: <strong>{p.correctRight}</strong>
                      </p>
                    )}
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
                          placeholder="ex: 6 sau true"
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

        {/* ================= ITEM 4 (8 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 4. Tabelul de adevăr al funcției logice
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s4} / 8 p.` : '8 puncte'}
            </span>
          </div>

          <div className="mb-4 rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-3 text-center font-mono text-lg font-bold text-slate-900">
            {variant.item4.formulaDisplay}
          </div>
          <p className="mb-3 text-xs text-slate-500 sm:text-sm">
            Completați coloanele intermediare și coloana finală <code>y</code> cu valori <code>0</code> sau <code>1</code> (apasă pe celulă sau tastează 0 / 1):
          </p>

          <div className="overflow-x-auto">
            <table className="mx-auto w-full max-w-2xl border-collapse text-center font-mono text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-800">
                  <th className="border border-slate-300 px-2 py-2">x₁</th>
                  <th className="border border-slate-300 px-2 py-2">x₂</th>
                  <th className="border border-slate-300 px-2 py-2">x₃</th>
                  <th className="border border-slate-300 bg-teal-50 px-2 py-2">{variant.item4.col4Header}</th>
                  <th className="border border-slate-300 bg-teal-50 px-2 py-2">{variant.item4.col5Header}</th>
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
                                  : 'border-slate-300 bg-white focus:border-teal-500'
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

        {/* ================= ITEM 5 (6 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 5. Ordinea îndeplinirii operațiilor și valoarea expresiei
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s5} / 6 p.` : '6 puncte'}
            </span>
          </div>

          <p className="mb-3 text-sm text-slate-600">
            Înscrieți în casetele de deasupra operatorilor și funcțiilor numere distincte de la{' '}
            <strong>1 la {variant.item5.boxCount}</strong> corespunzătoare ordinii de evaluare (orice ordine validă în C++ este acceptată), apoi calculați valoarea expresiei.
          </p>

          {variant.item5.decl && (
            <div className="mb-4 inline-block rounded-xl bg-slate-900 px-3.5 py-2 font-mono text-sm font-semibold text-teal-300">
              {variant.item5.decl}
            </div>
          )}

          {/* Interactive Operator-Order Expression */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex min-w-max items-end justify-center gap-1.5 sm:gap-2">
              {variant.item5.tokens.map((tok, idx) => {
                const hasBox = tok.boxIdx !== undefined;
                const bIdx = tok.boxIdx ?? -1;
                const isFixed = tok.prefilled !== undefined;
                return (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div className="flex h-10 items-center justify-center">
                      {hasBox ? (
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          readOnly={isFixed}
                          value={ans.item5Orders[bIdx] ?? ''}
                          onChange={(e) => {
                            if (isFixed) return;
                            const ch = e.target.value.replace(/[^1-9]/g, '');
                            const next = [...ans.item5Orders];
                            next[bIdx] = ch;
                            setAns({ ...ans, item5Orders: next });
                          }}
                          className={`h-9 w-9 rounded-lg border-2 text-center font-mono text-base font-bold focus:outline-none ${
                            isFixed
                              ? 'cursor-not-allowed border-slate-400 bg-slate-200 text-slate-800'
                              : checked
                              ? scores.dagRes.valid
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                : 'border-rose-400 bg-rose-50 text-rose-900'
                              : 'border-slate-700 bg-white text-slate-900 focus:border-teal-600'
                          }`}
                          aria-label={`Ordine pentru ${tok.text}`}
                        />
                      ) : (
                        <div className="h-9" />
                      )}
                    </div>
                    <span className="font-mono text-base font-bold text-slate-900 sm:text-lg">
                      {tok.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="text-sm font-semibold text-slate-700">
              Valoarea expresiei date:
            </label>
            <input
              type="text"
              placeholder="ex: true, false sau număr"
              value={ans.item5Value}
              onChange={(e) => setAns({ ...ans, item5Value: e.target.value })}
              className={`w-full max-w-xs rounded-xl border px-3 py-2 font-mono text-sm font-bold ${
                checked
                  ? scores.i5ValOk
                    ? 'border-emerald-400 bg-emerald-50'
                    : 'border-rose-400 bg-rose-50'
                  : 'border-slate-300 bg-white'
              }`}
            />
          </div>

          {checked && (
            <div
              className={`mt-3 rounded-xl border p-3 text-xs ${
                scores.dagRes.valid && scores.i5ValOk
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              <div className="font-semibold">
                {scores.dagRes.valid
                  ? '✔ Ordinea operațiilor introdusă este corectă!'
                  : `✘ O soluție corectă pentru ordine (stânga → dreapta): [${variant.item5.sampleOrder.join(', ')}]`}
              </div>
              <div className="mt-1">
                <strong>Calcul:</strong> {variant.item5.explanation}
              </div>
            </div>
          )}
        </section>

        {/* ================= ITEM 6 (4 p.) ================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Item 6. Numărul de repetări ale buclelor for
            </h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {checked ? `${scores.s6} / 4 p.` : '4 puncte'}
            </span>
          </div>

          <div className="mb-4 rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-100 sm:text-sm">
            <div>int m, n, i;</div>
            <div>
              m = {variant.item6.m}; n = {variant.item6.n};
            </div>
          </div>

          <div className="space-y-3">
            {variant.item6.loops.map((lp, i) => {
              const ok = ans.item6Loops[i].trim() === String(lp.reps);
              return (
                <div
                  key={lp.code}
                  className={`flex flex-col justify-between gap-2 rounded-xl border p-3.5 sm:flex-row sm:items-center ${
                    checked
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-rose-300 bg-rose-50/50'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <code className="font-mono text-xs font-semibold text-slate-900 sm:text-sm">
                    {lp.code}
                  </code>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Repetări:</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={ans.item6Loops[i]}
                      onChange={(e) => {
                        const next = [...ans.item6Loops];
                        next[i] = e.target.value;
                        setAns({ ...ans, item6Loops: next });
                      }}
                      className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-center font-mono text-sm font-bold"
                    />
                    {checked && !ok && (
                      <span className="text-xs font-bold text-rose-700">Corect: {lp.reps}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2.5 text-sm font-semibold text-slate-800">
              Selectați tipul de date al valorii{' '}
              <code className="rounded bg-white px-2 py-0.5 font-mono text-teal-800 ring-1 ring-slate-200">
                {variant.item6.literal}
              </code>
              :
            </div>
            <div className="flex flex-wrap gap-3">
              {(['float', 'char', 'bool'] as const).map((tp) => {
                const selected = ans.item6Lit === tp;
                const isCorrect = tp === variant.item6.literalType;
                return (
                  <button
                    key={tp}
                    type="button"
                    onClick={() => setAns({ ...ans, item6Lit: tp })}
                    className={`rounded-xl border px-4 py-2 font-mono text-sm font-bold transition ${
                      checked
                        ? isCorrect
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                          : selected
                          ? 'border-rose-400 bg-rose-100 text-rose-900'
                          : 'border-slate-200 bg-white text-slate-500'
                        : selected
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {tp}
                  </button>
                );
              })}
            </div>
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
            {/* Code block with inline blanks */}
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

            {/* Requirements */}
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
            <AlertCircle className="h-4 w-4 shrink-0 text-teal-600" />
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
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700 sm:flex-none"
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
                Problemele de programare C++ (cifrele unui număr, intervale cu <code>for + if</code>, probleme aplicate) se exersează pe platforma externă de autoverificare.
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
