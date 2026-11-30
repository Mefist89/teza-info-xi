'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Shuffle,
  Award,
  AlertCircle,
  Database,
  X,
  Sigma,
} from 'lucide-react';
import {
  XII_REAL_VARIANTS,
  XII_UMAN_VARIANTS,
  generateXiiRealVariant,
  generateXiiUmanVariant,
} from '@/data/xiiAccessData';
import {
  gradeAccessQuery,
  stripDiacritics,
  type QbeColInput,
  type QueryGradeResult,
} from '@/lib/accessGrading';
import {
  calcGrade,
  type AccessIndexedValue,
  type AccessQueryItem,
  type AccessSortOp,
  type AccessTotalOp,
  type AccessVariant,
} from '@/lib/types';
import { AccessSchemaPreview } from './AccessSchemaPreview';

const INDEXED_OPTIONS: AccessIndexedValue[] = [
  'Yes (No Duplicates)',
  'Yes (Duplicates OK)',
  'No',
];

const TOTAL_OPTIONS: AccessTotalOp[] = [
  '',
  'Group By',
  'Avg',
  'Count',
  'Sum',
  'Max',
  'Min',
  'Where',
];

const SORT_OPTIONS: AccessSortOp[] = ['', 'Ascending', 'Descending'];

function emptyCol(): QbeColInput {
  return {
    field: '',
    table: '',
    total: '',
    sort: '',
    show: true,
    criteria: '',
    orCriteria: '',
  };
}

function initQueriesState(queries: AccessQueryItem[]): QbeColInput[][] {
  return queries.map((q) => {
    const colCount = q.usesTotals ? Math.max(3, q.columns.length) : Math.max(4, q.columns.length);
    return Array.from({ length: colCount }, () => emptyCol());
  });
}

function CanonicalSolutionTable({ query }: { query: AccessQueryItem }) {
  return (
    <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
      <div className="mb-2 text-xs font-bold text-emerald-900">
        Soluție model (MS Access Design View):
      </div>
      <div className="overflow-x-auto rounded-lg border border-emerald-200 bg-white">
        <table className="w-full border-collapse text-xs">
          <tbody>
            <tr className="border-b border-emerald-100">
              <th className="w-20 bg-emerald-50 px-2 py-1.5 text-left font-bold text-emerald-900">
                Field:
              </th>
              {query.columns.map((c, i) => (
                <td key={i} className="border-l border-emerald-100 px-2.5 py-1.5 font-mono font-semibold text-slate-900">
                  {c.field}
                </td>
              ))}
            </tr>
            <tr className="border-b border-emerald-100">
              <th className="bg-emerald-50 px-2 py-1.5 text-left font-bold text-emerald-900">
                Table:
              </th>
              {query.columns.map((c, i) => (
                <td key={i} className="border-l border-emerald-100 px-2.5 py-1.5 font-mono text-slate-700">
                  {c.table}
                </td>
              ))}
            </tr>
            {query.usesTotals && (
              <tr className="border-b border-emerald-100">
                <th className="bg-emerald-50 px-2 py-1.5 text-left font-bold text-emerald-900">
                  Total:
                </th>
                {query.columns.map((c, i) => (
                  <td key={i} className="border-l border-emerald-100 px-2.5 py-1.5 font-mono font-bold text-indigo-700">
                    {c.total || 'Group By'}
                  </td>
                ))}
              </tr>
            )}
            <tr className="border-b border-emerald-100">
              <th className="bg-emerald-50 px-2 py-1.5 text-left font-bold text-emerald-900">
                Sort:
              </th>
              {query.columns.map((c, i) => (
                <td key={i} className="border-l border-emerald-100 px-2.5 py-1.5 font-mono text-slate-700">
                  {c.sort || '—'}
                </td>
              ))}
            </tr>
            <tr className="border-b border-emerald-100">
              <th className="bg-emerald-50 px-2 py-1.5 text-left font-bold text-emerald-900">
                Show:
              </th>
              {query.columns.map((c, i) => (
                <td key={i} className="border-l border-emerald-100 px-2.5 py-1.5 font-bold">
                  {c.show ? (
                    <span className="text-emerald-700">☑ Da</span>
                  ) : (
                    <span className="text-rose-600">☐ Nu</span>
                  )}
                </td>
              ))}
            </tr>
            <tr>
              <th className="bg-emerald-50 px-2 py-1.5 text-left font-bold text-emerald-900">
                Criteria:
              </th>
              {query.columns.map((c, i) => (
                <td key={i} className="border-l border-emerald-100 px-2.5 py-1.5 font-mono text-emerald-900">
                  {c.canonicalCriteria || '—'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-emerald-800">{query.explanation}</p>
    </div>
  );
}

export function AccessTrainer({ profile }: { profile: 'xii-real' | 'xii-uman' }) {
  const isReal = profile === 'xii-real';
  const accent: 'blue' | 'rose' = isReal ? 'blue' : 'rose';
  const staticVariants = isReal ? XII_REAL_VARIANTS : XII_UMAN_VARIANTS;

  const [variant, setVariant] = useState<AccessVariant>(staticVariants[0]);
  const [checked, setChecked] = useState(false);
  const [peekOpen, setPeekOpen] = useState(false);

  // Answers state
  const [ansA, setAnsA] = useState<string[]>(() => staticVariants[0].partA.map(() => ''));
  const [ansBReal, setAnsBReal] = useState<string>('');
  const [ansBUman, setAnsBUman] = useState<string[]>(() =>
    (staticVariants[0].partBUman?.fields || []).map(() => '')
  );
  const [ansC, setAnsC] = useState<string[]>(() => staticVariants[0].partC.pairs.map(() => ''));
  const [ansDUman, setAnsDUman] = useState<string[]>([]);
  const [ansQ, setAnsQ] = useState<QbeColInput[][]>(() =>
    initQueriesState(staticVariants[0].queries)
  );

  const loadVariant = (v: AccessVariant) => {
    setVariant(v);
    setChecked(false);
    setAnsA(v.partA.map(() => ''));
    setAnsBReal('');
    setAnsBUman((v.partBUman?.fields || []).map(() => ''));
    setAnsC(v.partC.pairs.map(() => ''));
    setAnsDUman([]);
    setAnsQ(initQueriesState(v.queries));
  };

  useEffect(() => {
    if (!peekOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPeekOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [peekOpen]);

  // All field names grouped by table
  const oneFields = variant.db.oneTable.fields.map((f) => f.name);
  const manyFields = variant.db.manyTable.fields.map((f) => f.name);
  const tableNames = [variant.db.oneTable.name, variant.db.manyTable.name];

  const updateQCell = <K extends keyof QbeColInput>(
    qIdx: number,
    colIdx: number,
    key: K,
    value: QbeColInput[K]
  ) => {
    setAnsQ((prev) => {
      const next = prev.map((row, ri) =>
        ri !== qIdx
          ? row
          : row.map((cell, ci) => (ci !== colIdx ? cell : { ...cell, [key]: value }))
      );
      return next;
    });
  };

  // Grading computation
  const gradeReport = useMemo(() => {
    // 3a: 1p per field
    const partAResults = variant.partA.map((item, i) => {
      const got = stripDiacritics((ansA[i] || '').trim()).toLowerCase();
      return item.acceptedFields.some((f) => stripDiacritics(f).toLowerCase() === got);
    });
    const scoreA = partAResults.filter(Boolean).length;

    // 3b Real (1p) or 3b Uman (4p)
    let scoreB = 0;
    let bRealOk = false;
    let bUmanResults: boolean[] = [];
    if (isReal && variant.partBReal) {
      bRealOk = ansBReal === variant.partBReal.correct;
      scoreB = bRealOk ? 1 : 0;
    } else if (!isReal && variant.partBUman) {
      bUmanResults = variant.partBUman.fields.map((f, i) => ansBUman[i] === f.correct);
      scoreB = bUmanResults.filter(Boolean).length;
    }

    // 3c: 1p per pair (Real: 3p, Uman: 4p)
    const partCResults = variant.partC.pairs.map((p, i) => ansC[i] === p.correctRight);
    const scoreC = partCResults.filter(Boolean).length;

    // 3d Uman (1p = 2 x 0.5p)
    let scoreDUman = 0;
    if (!isReal && variant.partDUman) {
      const correctSet = new Set(variant.partDUman.correctSet);
      let raw = 0;
      for (const opt of ansDUman) {
        raw += correctSet.has(opt) ? 0.5 : -0.5;
      }
      scoreDUman = Math.max(0, Math.min(1, raw));
    }

    // Queries: 9 x 2p = 18p
    const queryResults: QueryGradeResult[] = variant.queries.map((q, qi) =>
      gradeAccessQuery(q, ansQ[qi] || [])
    );
    const scoreQ = queryResults.reduce((acc, r) => acc + r.points, 0);

    const totalScore = scoreA + scoreB + scoreC + scoreDUman + scoreQ;
    const grade = calcGrade(totalScore, variant.maxPoints);

    return {
      partAResults,
      scoreA,
      bRealOk,
      bUmanResults,
      scoreB,
      partCResults,
      scoreC,
      scoreDUman,
      queryResults,
      scoreQ,
      totalScore,
      grade,
    };
  }, [variant, ansA, ansBReal, ansBUman, ansC, ansDUman, ansQ, isReal]);

  const handleCheck = () => {
    setChecked(true);
    try {
      const raw = localStorage.getItem('teza_xi_progress');
      const prev = raw ? JSON.parse(raw) : {};
      prev[variant.id] = {
        score: gradeReport.totalScore,
        max: variant.maxPoints,
        grade: gradeReport.grade,
        date: new Date().toISOString(),
      };
      localStorage.setItem('teza_xi_progress', JSON.stringify(prev));
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    loadVariant(variant);
  };

  const handleGenerate = () => {
    const fresh = isReal ? generateXiiRealVariant() : generateXiiUmanVariant();
    loadVariant(fresh);
  };

  const toggleDUman = (opt: string) => {
    if (checked) return;
    setAnsDUman((prev) =>
      prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt]
    );
  };

  const accentBtn = isReal
    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
    : 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20';
  const accentBadge = isReal
    ? 'bg-blue-100 text-blue-800'
    : 'bg-rose-100 text-rose-800';
  const accentActiveTab = isReal
    ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
    : 'border-rose-600 bg-rose-600 text-white shadow-sm';

  const queriesLetter = isReal ? '3d' : '3e';

  return (
    <main className="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-8">
      {/* Header + Variant selector */}
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className={`mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${accentBadge}`}>
              <Database className="h-3.5 w-3.5" />
              Clasa a XII-a • {isReal ? 'Profil Real' : 'Profil Umanist'} • Exercițiul 3 (MS Access)
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {variant.title} — {variant.db.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {variant.subtitle} • Punctaj maxim: <strong>{variant.maxPoints} puncte</strong> (autoverificare instantanee)
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold shadow-md transition ${accentBtn}`}
          >
            <Shuffle className="h-4 w-4" />
            Generează test nou
          </button>
        </div>

        {/* Variant pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {staticVariants.map((v) => {
            const active = variant.id === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => loadVariant(v)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? accentActiveTab
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                {v.title} · {v.db.name}
              </button>
            );
          })}
          {variant.id.includes('-gen-') && (
            <span className={`rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm ${accentActiveTab}`}>
              Test Generat ({variant.db.name})
            </span>
          )}
        </div>
      </div>

      {/* Score Banner after check */}
      {checked && (
        <div className="mb-6 rounded-3xl border-2 border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 shadow-md sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Rezultat evaluare MS Access
                </div>
                <div className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {gradeReport.totalScore} / {variant.maxPoints} puncte{' '}
                  <span className="ml-2 rounded-xl bg-emerald-600 px-3 py-1 text-lg text-white">
                    Nota {gradeReport.grade}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-slate-700">
                  <span>3a: {gradeReport.scoreA}/{variant.partA.length}p</span>
                  <span>
                    3b: {gradeReport.scoreB}/{isReal ? 1 : 4}p
                  </span>
                  <span>3c: {gradeReport.scoreC}/{variant.partC.pairs.length}p</span>
                  {!isReal && <span>3d: {gradeReport.scoreDUman}/1p</span>}
                  <span>{queriesLetter} (9 interogări): {gradeReport.scoreQ}/18p</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" />
                Refă varianta
              </button>
              <button
                type="button"
                onClick={handleGenerate}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm sm:text-sm ${accentBtn}`}
              >
                <Shuffle className="h-4 w-4" />
                Altă variantă
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Database Schema + Datasheet View */}
      <div className="mb-6">
        <AccessSchemaPreview db={variant.db} accent={accent} />
      </div>

      {/* ==================== 3a: TIPURI DE DATE ==================== */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            3a) Tipurile de date ale câmpurilor
          </h2>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${accentBadge}`}>
            {checked ? `${gradeReport.scoreA} / ${variant.partA.length} p.` : `${variant.partA.length} p.`}
          </span>
        </div>
        <p className="mb-4 text-sm text-slate-600">
          Coloana A conține denumirile tipurilor de date MS Access. Selectați în coloana B un câmp din tabelele{' '}
          <strong>{variant.db.oneTable.name}</strong> sau <strong>{variant.db.manyTable.name}</strong> al cărui tip coincide cu cel din coloana A.
        </p>

        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-bold uppercase text-slate-600">
                <th className="px-4 py-2.5">Coloana A (Tip de date MS Access)</th>
                <th className="px-4 py-2.5">Coloana B (Denumirea câmpului)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {variant.partA.map((item, idx) => {
                const ok = gradeReport.partAResults[idx];
                return (
                  <tr key={item.dataType} className="bg-white">
                    <td className="px-4 py-3 font-mono font-bold text-slate-800">
                      {item.dataType}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
                        <select
                          value={ansA[idx] || ''}
                          disabled={checked}
                          onChange={(e) => {
                            const val = e.target.value;
                            setAnsA((prev) => prev.map((x, i) => (i === idx ? val : x)));
                          }}
                          className={`w-full max-w-xs rounded-xl border px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 ${
                            checked
                              ? ok
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                                : 'border-rose-400 bg-rose-50 text-rose-900'
                              : 'border-slate-300 bg-white text-slate-900 focus:border-blue-500 focus:ring-blue-200'
                          }`}
                        >
                          <option value="">— Alege câmpul —</option>
                          <optgroup label={`Tabel: ${variant.db.oneTable.name}`}>
                            {oneFields.map((f) => (
                              <option key={`${variant.db.oneTable.name}.${f}`} value={f}>
                                {f}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label={`Tabel: ${variant.db.manyTable.name}`}>
                            {manyFields.map((f) => (
                              <option key={`${variant.db.manyTable.name}.${f}`} value={f}>
                                {f}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                        {checked && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold">
                            {ok ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <>
                                <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                                <span className="text-rose-700">{item.explanation}</span>
                              </>
                            )}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================== 3b: REAL (Obligatorie) OR UMAN (Indexed) ==================== */}
      {isReal && variant.partBReal && (
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">
              3b) Definirea structurii unui câmp
            </h2>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${accentBadge}`}>
              {checked ? `${gradeReport.scoreB} / 1 p.` : '1 p.'}
            </span>
          </div>
          <p className="mb-4 text-sm text-slate-700">{variant.partBReal.prompt}</p>
          <div className="flex flex-wrap gap-3">
            {variant.partBReal.options.map((opt) => {
              const selected = ansBReal === opt;
              const isCorrectOpt = opt === variant.partBReal?.correct;
              let cls =
                'border-slate-300 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
              if (checked) {
                if (isCorrectOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                else if (selected) cls = 'border-rose-400 bg-rose-50 text-rose-900';
              } else if (selected) {
                cls = 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-200';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={checked}
                  onClick={() => setAnsBReal(opt)}
                  className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition ${cls}`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded border text-[11px] ${
                      selected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-400 bg-white text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          {checked && !gradeReport.bRealOk && (
            <p className="mt-3 text-xs font-medium text-rose-700">
              {variant.partBReal.explanation}
            </p>
          )}
        </section>
      )}

      {!isReal && variant.partBUman && (
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">
              3b) Proprietatea Indexed în tabelul {variant.db.manyTable.name}
            </h2>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${accentBadge}`}>
              {checked ? `${gradeReport.scoreB} / 4 p.` : '4 p.'}
            </span>
          </div>
          <p className="mb-4 text-sm text-slate-600">{variant.partBUman.prompt}</p>

          <div className="space-y-3">
            {variant.partBUman.fields.map((f, idx) => {
              const ok = gradeReport.bUmanResults[idx];
              return (
                <div
                  key={f.field}
                  className={`flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between ${
                    checked
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-rose-300 bg-rose-50/50'
                      : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div className="font-mono text-sm font-bold text-slate-900">{f.field}</div>
                  <div className="flex flex-wrap gap-2">
                    {INDEXED_OPTIONS.map((opt) => {
                      const sel = ansBUman[idx] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={checked}
                          onClick={() =>
                            setAnsBUman((prev) => prev.map((x, i) => (i === idx ? opt : x)))
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                            sel
                              ? 'border-rose-600 bg-rose-600 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {checked && !ok && (
                    <div className="text-xs font-medium text-rose-700 sm:w-full">
                      {f.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ==================== 3c: FUNCȚII ȘI OPERATORI STANDARD ==================== */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            3c) Funcții și operatori standard MS Access
          </h2>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${accentBadge}`}>
            {checked
              ? `${gradeReport.scoreC} / ${variant.partC.pairs.length} p.`
              : `${variant.partC.pairs.length} p.`}
          </span>
        </div>
        <p className="mb-4 text-sm text-slate-600">{variant.partC.prompt}</p>

        <div className="space-y-3">
          {variant.partC.pairs.map((pair, idx) => {
            const ok = gradeReport.partCResults[idx];
            return (
              <div
                key={pair.left}
                className={`flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center ${
                  checked
                    ? ok
                      ? 'border-emerald-300 bg-emerald-50/50'
                      : 'border-rose-300 bg-rose-50/50'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="w-28 shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-center font-mono text-sm font-bold text-amber-300">
                  {pair.left}
                </div>
                <select
                  value={ansC[idx] || ''}
                  disabled={checked}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAnsC((prev) => prev.map((x, i) => (i === idx ? val : x)));
                  }}
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 sm:text-sm"
                >
                  <option value="">— Selectează descrierea —</option>
                  {variant.partC.rightOptions.map((desc) => (
                    <option key={desc} value={desc}>
                      {desc}
                    </option>
                  ))}
                </select>
                {checked && !ok && (
                  <div className="text-xs font-semibold text-rose-700 sm:w-full">
                    Corect: {pair.correctRight}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== 3d (UMAN): COMPONENTE TABLE DESIGN VIEW ==================== */}
      {!isReal && variant.partDUman && (
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">
              3d) Componente Table Design View
            </h2>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${accentBadge}`}>
              {checked ? `${gradeReport.scoreDUman} / 1 p.` : '1 p.'}
            </span>
          </div>
          <p className="mb-4 text-sm text-slate-700">{variant.partDUman.prompt}</p>
          <div className="flex flex-wrap gap-3">
            {variant.partDUman.options.map((opt) => {
              const sel = ansDUman.includes(opt);
              const isGood = variant.partDUman?.correctSet.includes(opt);
              let cls =
                'border-slate-300 bg-white text-slate-800 hover:border-rose-400 hover:bg-rose-50/40';
              if (checked) {
                if (isGood && sel) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                else if (isGood && !sel) cls = 'border-amber-400 bg-amber-50 text-amber-900';
                else if (!isGood && sel) cls = 'border-rose-400 bg-rose-50 text-rose-900';
              } else if (sel) {
                cls = 'border-rose-600 bg-rose-50 text-rose-900 ring-2 ring-rose-200';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={checked}
                  onClick={() => toggleDUman(opt)}
                  className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition ${cls}`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded border text-[11px] ${
                      sel
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-slate-400 bg-white text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          {checked && gradeReport.scoreDUman < 1 && (
            <p className="mt-3 text-xs font-medium text-rose-700">
              {variant.partDUman.explanation}
            </p>
          )}
        </section>
      )}

      {/* ==================== 3d (REAL) / 3e (UMAN): 9 INTEROGĂRI DESIGN VIEW ==================== */}
      <section className="mb-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              {queriesLetter}) Definiți în regimul Design View următoarele 9 interogări
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Completați grila MS Access Design View pentru fiecare interogare (ordinea coloanelor nu contează; criteriile acceptă forme echivalente precum <code>&quot;Text&quot;</code>, <code>Like &quot;A*&quot;</code>, <code>#dd.mm.yyyy#</code>, <code>True</code>/<code>Yes</code>).
            </p>
          </div>
          <span className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${accentBadge}`}>
            {checked ? `${gradeReport.scoreQ} / 18 p.` : '9 × 2 p. = 18 p.'}
          </span>
        </div>

        {variant.queries.map((q, qIdx) => {
          const res = gradeReport.queryResults[qIdx];
          const cols = ansQ[qIdx] || [];
          const scoreBadgeCls = !checked
            ? 'bg-slate-100 text-slate-700'
            : res.points === 2
            ? 'bg-emerald-100 text-emerald-800'
            : res.points === 1
            ? 'bg-amber-100 text-amber-800'
            : 'bg-rose-100 text-rose-800';

          return (
            <div
              key={q.num}
              className={`rounded-2xl border bg-white p-4 shadow-sm sm:p-6 ${
                checked
                  ? res.points === 2
                    ? 'border-emerald-300'
                    : res.points === 1
                    ? 'border-amber-300'
                    : 'border-rose-300'
                  : 'border-slate-200'
              }`}
            >
              {/* Query header */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold text-white ${
                      isReal ? 'bg-blue-700' : 'bg-rose-700'
                    }`}
                  >
                    Interogarea {q.num}
                  </span>
                  {q.usesTotals && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800">
                      <Sigma className="h-3.5 w-3.5" />
                      Totals activat (Group By / Funcție agregată)
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPeekOpen(true)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    <Database className="h-3.5 w-3.5" />
                    Vezi BD
                  </button>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${scoreBadgeCls}`}>
                    {checked ? `${res.points} / 2 p.` : '2 p.'}
                  </span>
                </div>
              </div>

              {/* Requirements */}
              <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-slate-800">
                {q.bullets.map((b, bi) => (
                  <li key={bi}>{b}</li>
                ))}
              </ul>

              {/* Authentic MS Access QBE Design View Grid */}
              <div className="overflow-x-auto rounded-xl border border-slate-300 bg-slate-50">
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3 py-1.5 text-[11px] font-bold text-slate-600">
                  <span>
                    MS Access — Query{q.num} (Design View): {variant.db.oneTable.name} [1] ── {variant.db.manyTable.name} [∞]
                  </span>
                  <span className="hidden sm:inline">
                    {q.columns.length} câmpuri necesare
                  </span>
                </div>
                <table className="w-full min-w-[600px] border-collapse bg-white text-xs">
                  <tbody>
                    {/* Field row */}
                    <tr className="border-b border-slate-200">
                      <th className="w-20 bg-slate-100 px-2.5 py-2 text-left font-bold text-slate-700">
                        Field:
                      </th>
                      {cols.map((cell, ci) => (
                        <td key={ci} className="border-l border-slate-200 p-1.5">
                          <select
                            aria-label={`Interogarea ${q.num} Coloana ${ci + 1} Field`}
                            value={cell.field}
                            disabled={checked}
                            onChange={(e) => updateQCell(qIdx, ci, 'field', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none"
                          >
                            <option value="">—</option>
                            <optgroup label={variant.db.oneTable.name}>
                              {oneFields.map((f) => (
                                <option key={`o.${f}`} value={f}>
                                  {f}
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label={variant.db.manyTable.name}>
                              {manyFields.map((f) => (
                                <option key={`m.${f}`} value={f}>
                                  {f}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        </td>
                      ))}
                    </tr>

                    {/* Table row */}
                    <tr className="border-b border-slate-200">
                      <th className="bg-slate-100 px-2.5 py-2 text-left font-bold text-slate-700">
                        Table:
                      </th>
                      {cols.map((cell, ci) => (
                        <td key={ci} className="border-l border-slate-200 p-1.5">
                          <select
                            aria-label={`Interogarea ${q.num} Coloana ${ci + 1} Table`}
                            value={cell.table}
                            disabled={checked}
                            onChange={(e) => updateQCell(qIdx, ci, 'table', e.target.value)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                          >
                            <option value="">—</option>
                            {tableNames.map((tn) => (
                              <option key={tn} value={tn}>
                                {tn}
                              </option>
                            ))}
                          </select>
                        </td>
                      ))}
                    </tr>

                    {/* Total row (only when usesTotals) */}
                    {q.usesTotals && (
                      <tr className="border-b border-slate-200 bg-indigo-50/30">
                        <th className="bg-indigo-100/70 px-2.5 py-2 text-left font-bold text-indigo-900">
                          Total:
                        </th>
                        {cols.map((cell, ci) => (
                          <td key={ci} className="border-l border-slate-200 p-1.5">
                            <select
                              aria-label={`Interogarea ${q.num} Coloana ${ci + 1} Total`}
                              value={cell.total}
                              disabled={checked}
                              onChange={(e) =>
                                updateQCell(qIdx, ci, 'total', e.target.value as AccessTotalOp)
                              }
                              className="w-full rounded-lg border border-indigo-300 bg-white px-2 py-1.5 font-mono text-xs font-semibold text-indigo-900 focus:border-indigo-500 focus:outline-none"
                            >
                              {TOTAL_OPTIONS.map((op) => (
                                <option key={op || 'none'} value={op}>
                                  {op || '—'}
                                </option>
                              ))}
                            </select>
                          </td>
                        ))}
                      </tr>
                    )}

                    {/* Sort row */}
                    <tr className="border-b border-slate-200">
                      <th className="bg-slate-100 px-2.5 py-2 text-left font-bold text-slate-700">
                        Sort:
                      </th>
                      {cols.map((cell, ci) => (
                        <td key={ci} className="border-l border-slate-200 p-1.5">
                          <select
                            aria-label={`Interogarea ${q.num} Coloana ${ci + 1} Sort`}
                            value={cell.sort}
                            disabled={checked}
                            onChange={(e) =>
                              updateQCell(qIdx, ci, 'sort', e.target.value as AccessSortOp)
                            }
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                          >
                            {SORT_OPTIONS.map((op) => (
                              <option key={op || 'none'} value={op}>
                                {op || '(fără)'}
                              </option>
                            ))}
                          </select>
                        </td>
                      ))}
                    </tr>

                    {/* Show row */}
                    <tr className="border-b border-slate-200">
                      <th className="bg-slate-100 px-2.5 py-2 text-left font-bold text-slate-700">
                        Show:
                      </th>
                      {cols.map((cell, ci) => (
                        <td key={ci} className="border-l border-slate-200 p-1.5 text-center">
                          <label className="inline-flex cursor-pointer items-center justify-center gap-1.5">
                            <input
                              type="checkbox"
                              aria-label={`Interogarea ${q.num} Coloana ${ci + 1} Show`}
                              checked={cell.show}
                              disabled={checked}
                              onChange={(e) => updateQCell(qIdx, ci, 'show', e.target.checked)}
                              className="h-4 w-4 rounded border-slate-400 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-[11px] text-slate-500">
                              {cell.show ? 'Da' : 'Nu'}
                            </span>
                          </label>
                        </td>
                      ))}
                    </tr>

                    {/* Criteria row */}
                    <tr className="border-b border-slate-200">
                      <th className="bg-slate-100 px-2.5 py-2 text-left font-bold text-slate-700">
                        Criteria:
                      </th>
                      {cols.map((cell, ci) => (
                        <td key={ci} className="border-l border-slate-200 p-1.5">
                          <input
                            type="text"
                            aria-label={`Interogarea ${q.num} Coloana ${ci + 1} Criteria`}
                            value={cell.criteria}
                            disabled={checked}
                            onChange={(e) => updateQCell(qIdx, ci, 'criteria', e.target.value)}
                            placeholder="criteriu..."
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                          />
                        </td>
                      ))}
                    </tr>

                    {/* or: row */}
                    <tr>
                      <th className="bg-slate-100 px-2.5 py-2 text-left font-bold text-slate-500">
                        or:
                      </th>
                      {cols.map((cell, ci) => (
                        <td key={ci} className="border-l border-slate-200 p-1.5">
                          <input
                            type="text"
                            aria-label={`Interogarea ${q.num} Coloana ${ci + 1} Or`}
                            value={cell.orCriteria}
                            disabled={checked}
                            onChange={(e) => updateQCell(qIdx, ci, 'orCriteria', e.target.value)}
                            placeholder="(opțional)"
                            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-2 py-1.5 font-mono text-xs text-slate-900 placeholder:text-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none"
                          />
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Feedback after check */}
              {checked && res.points === 2 && (
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Corect complet! ({q.explanation})
                </div>
              )}

              {checked && res.points < 2 && (
                <div className="mt-3 space-y-2">
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                    <div className="mb-1 flex items-center gap-1.5 font-bold">
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      Ce trebuie corectat:
                    </div>
                    <ul className="list-disc space-y-0.5 pl-5">
                      {res.issues.map((iss, ii) => (
                        <li key={ii}>{iss}</li>
                      ))}
                    </ul>
                  </div>
                  <CanonicalSolutionTable query={q} />
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3 pb-10">
        {!checked ? (
          <button
            type="button"
            onClick={handleCheck}
            className={`inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-base font-extrabold shadow-lg transition ${accentBtn}`}
          >
            <CheckCircle2 className="h-5 w-5" />
            Verifică testul ({variant.maxPoints} p.)
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Resetează varianta
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold shadow-md transition ${accentBtn}`}
            >
              <Shuffle className="h-4 w-4" />
              Generează test nou
            </button>
          </>
        )}
      </div>

      {/* Quick-peek Database Modal */}
      {peekOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setPeekOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-extrabold text-slate-900">
                Consultare rapidă — Baza de date {variant.db.name}
              </div>
              <button
                type="button"
                onClick={() => setPeekOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Închide"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <AccessSchemaPreview db={variant.db} accent={accent} />
          </div>
        </div>
      )}
    </main>
  );
}
