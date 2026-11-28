'use client';

import { useState } from 'react';
import { CheckCircle2, RotateCcw, Shuffle, Award, AlertCircle, ExternalLink } from 'lucide-react';
import { REAL_VARIANTS, generateRandomRealVariant } from '@/data/realData';
import { calcGrade, normalizeCode, type RealVariant } from '@/lib/types';
import { CodeFillCard, type CodeFillAnswer } from './CodeFillCard';
import { LogicCircuitSvg } from './LogicCircuitSvg';
import { EXTERNAL_PROBLEMS_URL } from '@/lib/config';

interface RealAnswers {
  item1: { category: string; baseType: string }[];
  item2: string[][];
  item3Bits: string;
  item3Kb: string;
  item4: string[][];
  item5Code: string;
  item5Pairs: string[];
  item6Table: string[][]; // 8 rows × 4 computed cols
  item6Circuit: [string, string, string];
  item7: CodeFillAnswer;
}

function emptyRealAnswers(v: RealVariant): RealAnswers {
  return {
    item1: v.item1.map(() => ({ category: '', baseType: '' })),
    item2: v.item2.map(() => Array(5).fill('')),
    item3Bits: '',
    item3Kb: '',
    item4: v.item4.map(() => Array(4).fill('')),
    item5Code: '',
    item5Pairs: v.item5.pairs.map(() => ''),
    item6Table: Array.from({ length: 8 }, () => Array(4).fill('')),
    item6Circuit: ['', '', ''],
    item7: { blanks: Array(9).fill(''), arrName: '', sumValue: '' },
  };
}

export function RealTrainer() {
  const [variant, setVariant] = useState<RealVariant>(REAL_VARIANTS[0]);
  const [ans, setAns] = useState<RealAnswers>(() => emptyRealAnswers(REAL_VARIANTS[0]));
  const [checked, setChecked] = useState(false);

  const selectVariant = (v: RealVariant) => {
    setVariant(v);
    setAns(emptyRealAnswers(v));
    setChecked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scoring (Total = 56 p. cu autoverificare)
  const calcScores = () => {
    // Item 1: 4p (1p each: 0.5 cat + 0.5 type)
    let s1 = 0;
    variant.item1.forEach((it, i) => {
      if (ans.item1[i].category === it.category) s1 += 0.5;
      if (ans.item1[i].baseType === it.baseType) s1 += 0.5;
    });
    // Item 2: 8p (2p per vector; 1p if >=3 correct)
    let s2 = 0;
    variant.item2.forEach((it, i) => {
      const okCount = it.expected.filter((exp, k) => ans.item2[i][k].trim() === String(exp)).length;
      if (okCount === 5) s2 += 2;
      else if (okCount >= 3) s2 += 1;
    });
    // Item 3: 12p (6p a + 6p b)
    let s3 = 0;
    if (Number(ans.item3Bits.trim()) === variant.item3.bitsAnswer) s3 += 6;
    if (Number(ans.item3Kb.trim()) === variant.item3.kbAnswer) s3 += 6;
    // Item 4: 12p (1p per octet)
    let s4 = 0;
    variant.item4.forEach((ip, i) => {
      ip.decimalOctets.forEach((oct, k) => {
        if (ans.item4[i][k].trim() === String(oct)) s4 += 1;
      });
    });
    // Item 5: 8p (2p code + 2p per pair)
    let s5 = 0;
    const normCode = ans.item5Code.toLowerCase().replace(/\s+/g, '');
    if (variant.item5.acceptedCodes.some((c) => normCode.includes(c.replace(/-/g, '')) || normCode === c)) {
      s5 += 2;
    }
    variant.item5.pairs.forEach((p, i) => {
      if (ans.item5Pairs[i] === `${p.correctRight}_${p.correctBase}`) s5 += 2;
    });
    // Item 6: 8p (5p table: 1p per column + 1p bonus all ok; 3p circuit: 1p per probe)
    let s6 = 0;
    let colsOk = 0;
    for (let col = 0; col < 4; col++) {
      const allRowOk = variant.item6.rows.every((row, r) => {
        const exp = col === 0 ? row.c2 : col === 1 ? row.c3 : col === 2 ? row.c4 : row.y;
        return ans.item6Table[r][col].trim() === String(exp);
      });
      if (allRowOk) colsOk++;
    }
    s6 += colsOk === 4 ? 5 : colsOk;
    variant.item6.circuit.expected.forEach((exp, i) => {
      if (ans.item6Circuit[i].trim() === String(exp)) s6 += 1;
    });
    // Item 7 (pr1): 4p (2p blanks + 1p arrName + 1p sum)
    let okBlanks = 0;
    variant.item7.blanks.forEach((b, i) => {
      const norm = normalizeCode(ans.item7.blanks[i] || '');
      if (b.accepted.some((acc) => normalizeCode(acc) === norm)) okBlanks++;
    });
    let s7 = okBlanks === 9 ? 2 : okBlanks >= 5 ? 1 : 0;
    if (normalizeCode(ans.item7.arrName) === variant.item7.arrName) s7 += 1;
    if (ans.item7.sumValue.trim() === String(variant.item7.sumAnswer)) s7 += 1;

    const total = Math.round((s1 + s2 + s3 + s4 + s5 + s6 + s7) * 10) / 10;
    return { s1, s2, s3, s4, s5, s6, s7, total, max: 56 };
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
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Variant selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {REAL_VARIANTS.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => selectVariant(v)}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                  variant.id === v.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Varianta {['I', 'II', 'III', 'IV', 'V'][idx]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => selectVariant(generateRandomRealVariant())}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
          >
            <Shuffle className="h-4 w-4" />
            Generează test nou
          </button>
        </div>
      </div>

      {/* Results summary */}
      {checked && (
        <div className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-emerald-600 text-white shadow">
                <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">Nota</span>
                <span className="text-3xl font-extrabold leading-none">{grade}</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Rezultat: {scores.total} / {scores.max} puncte ({Math.round((scores.total / scores.max) * 100)}%)
                </h2>
                <p className="text-sm text-slate-600">
                  I1 ({scores.s1}/4) · I2 ({scores.s2}/8) · I3 ({scores.s3}/12) · I4 ({scores.s4}/12) · I5 ({scores.s5}/8) · I6 ({scores.s6}/8) · I7 ({scores.s7}/4)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setAns(emptyRealAnswers(variant));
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
            1. Stabiliți care dintre date sunt simple/structurate și tipul valorilor din celule
          </h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {checked ? `${scores.s1} / 4 p.` : '4 puncte'}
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
                              <span key={ck} className="w-9 border-r border-slate-300 py-0.5 text-center last:border-r-0">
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
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium outline-none focus:border-emerald-500"
                  >
                    <option value="">Simplu / Structurat...</option>
                    <option value="simplu">simplu</option>
                    <option value="structurat">structurat</option>
                  </select>
                  <select
                    value={cur.baseType}
                    onChange={(e) => {
                      const next = [...ans.item1];
                      next[idx] = { ...cur, baseType: e.target.value };
                      setAns({ ...ans, item1: next });
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium outline-none focus:border-emerald-500"
                  >
                    <option value="">Tipul valorilor...</option>
                    <option value="int">întreg (int)</option>
                    <option value="float">real (float)</option>
                    <option value="bool">logic (bool)</option>
                    <option value="char">caracter (char)</option>
                  </select>
                </div>
                {checked && !(catOk && typeOk) && <p className="mt-2 text-xs text-rose-700">{it.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* ITEM 2: Trasare vectori v[5] */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              2. Scrieți valorile componentelor tabloului <code>v[5]</code> după execuția secvențelor
            </h3>
            <p className="font-mono text-xs text-slate-500">int v[5], i;</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {checked ? `${scores.s2} / 8 p.` : '8 puncte'}
          </span>
        </div>

        <div className="space-y-4">
          {variant.item2.map((seq, idx) => (
            <div key={seq.label} className="grid items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:grid-cols-12">
              <div className="rounded-lg bg-slate-900 p-3 font-mono text-xs leading-6 text-slate-100 lg:col-span-6">
                <div className="mb-1 text-emerald-400 font-bold">{seq.label}.</div>
                {seq.codeLines.map((l, k) => (
                  <div key={k}>{l}</div>
                ))}
              </div>
              <div className="lg:col-span-6">
                <div className="grid grid-cols-5 gap-2">
                  {[0, 1, 2, 3, 4].map((k) => {
                    const ok = ans.item2[idx][k].trim() === String(seq.expected[k]);
                    return (
                      <div key={k} className="text-center">
                        <input
                          type="text"
                          value={ans.item2[idx][k]}
                          onChange={(e) => {
                            const next = ans.item2.map((r) => [...r]);
                            next[idx][k] = e.target.value;
                            setAns({ ...ans, item2: next });
                          }}
                          className={`w-full rounded-lg border py-2 text-center font-mono text-sm font-bold outline-none ${
                            !checked
                              ? 'border-slate-300 bg-white focus:border-emerald-500'
                              : ok
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                                : 'border-rose-500 bg-rose-50 text-rose-800'
                          }`}
                        />
                        <div className="mt-1 font-mono text-[11px] text-slate-500">v[{k}]</div>
                      </div>
                    );
                  })}
                </div>
                {checked && (
                  <p className="mt-2 text-xs text-slate-600">
                    Corect: <strong className="font-mono text-emerald-700">{seq.expected.join(' | ')}</strong> — {seq.explanation}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ITEM 3: Codificare și imagine */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">3. Codificare binară și volum imagine digitală</h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {checked ? `${scores.s3} / 12 p.` : '12 puncte'}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-800">
              <strong>a)</strong> Sunt instalate <strong>{variant.item3.messagesCount} {variant.item3.messagesLabel}</strong> codificate uniform.
              Care este cea mai mică lungime a cuvintelor binare?
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="text"
                value={ans.item3Bits}
                onChange={(e) => setAns({ ...ans, item3Bits: e.target.value })}
                placeholder="?"
                className={`w-24 rounded-lg border px-3 py-1.5 text-center font-mono text-sm font-bold outline-none ${
                  !checked
                    ? 'border-slate-300 bg-white focus:border-emerald-500'
                    : Number(ans.item3Bits.trim()) === variant.item3.bitsAnswer
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-rose-500 bg-rose-50 text-rose-800'
                }`}
              />
              <span className="text-sm font-medium text-slate-600">biți</span>
            </div>
            {checked && <p className="mt-2 text-xs text-emerald-800">{variant.item3.bitsExplanation}</p>}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-800">
              <strong>b)</strong> O fotografie digitală monocromă are <strong>{variant.item3.width} × {variant.item3.height} pixeli</strong> și{' '}
              <strong>{variant.item3.levels} niveluri de luminanță</strong>. Cantitatea de informație în KB:
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="text"
                value={ans.item3Kb}
                onChange={(e) => setAns({ ...ans, item3Kb: e.target.value })}
                placeholder="?"
                className={`w-24 rounded-lg border px-3 py-1.5 text-center font-mono text-sm font-bold outline-none ${
                  !checked
                    ? 'border-slate-300 bg-white focus:border-emerald-500'
                    : Number(ans.item3Kb.trim()) === variant.item3.kbAnswer
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-rose-500 bg-rose-50 text-rose-800'
                }`}
              />
              <span className="text-sm font-medium text-slate-600">KB</span>
            </div>
            {checked && <p className="mt-2 text-xs text-emerald-800">{variant.item3.kbExplanation}</p>}
          </div>
        </div>
      </section>

      {/* ITEM 4: Adrese IPv4 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">
            4. Convertiți adresele binare IPv4 în formă zecimală (câte un octet în fiecare căsuță)
          </h3>
          <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {checked ? `${scores.s4} / 12 p.` : '12 puncte'}
          </span>
        </div>

        <div className="space-y-3">
          {variant.item4.map((ip, idx) => (
            <div key={idx} className="grid items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-3.5 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-1.5 font-mono text-xs font-bold tracking-wide text-slate-800 sm:flex sm:flex-wrap sm:gap-2 sm:text-sm lg:col-span-6">
                {ip.binaryOctets.map((oct, ok) => (
                  <span key={ok} className="rounded bg-white px-2 py-1 text-center border border-slate-200">
                    {oct}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 lg:col-span-6">
                {[0, 1, 2, 3].map((k) => {
                  const ok = ans.item4[idx][k].trim() === String(ip.decimalOctets[k]);
                  return (
                    <div key={k} className="flex items-center gap-1">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={3}
                        value={ans.item4[idx][k]}
                        onChange={(e) => {
                          const next = ans.item4.map((r) => [...r]);
                          next[idx][k] = e.target.value.replace(/[^0-9]/g, '');
                          setAns({ ...ans, item4: next });
                        }}
                        placeholder="0-255"
                        className={`w-[58px] rounded-lg border py-1.5 text-center font-mono text-xs font-bold outline-none sm:w-16 sm:text-sm ${
                          !checked
                            ? 'border-slate-300 bg-white focus:border-emerald-500'
                            : ok
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                              : 'border-rose-500 bg-rose-50 text-rose-800'
                        }`}
                      />
                      {k < 3 && <span className="font-bold text-slate-400">.</span>}
                    </div>
                  );
                })}
                {checked && (
                  <span className="ml-1 font-mono text-xs font-semibold text-slate-500">
                    ({ip.decimalOctets.join('.')})
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ITEM 5: Cod 8-bit + conversii fracționare */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            5. Coduri alfanumerice și sisteme de numerație (numere fracționare)
          </h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {checked ? `${scores.s5} / 8 p.` : '8 puncte'}
          </span>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <label className="mb-2 block text-sm font-medium text-slate-800">
              <strong>a)</strong> {variant.item5.codeQuestion}
            </label>
            <input
              type="text"
              value={ans.item5Code}
              onChange={(e) => setAns({ ...ans, item5Code: e.target.value })}
              placeholder="ex: ASCII / UTF-8 / EBCDIC"
              className={`w-full max-w-sm rounded-lg border px-3 py-2 text-sm font-semibold outline-none ${
                !checked
                  ? 'border-slate-300 bg-white focus:border-emerald-500'
                  : variant.item5.acceptedCodes.some((c) => ans.item5Code.toLowerCase().replace(/\s+/g, '').includes(c.replace(/-/g, '')))
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : 'border-rose-500 bg-rose-50 text-rose-800'
              }`}
            />
            {checked && (
              <p className="mt-1.5 text-xs text-slate-600">
                Răspunsuri acceptate: <strong>ASCII extins, UTF-8, EBCDIC, ANSI</strong>.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-3 text-sm font-medium text-slate-800">
              <strong>b)</strong> Asociați fiecare număr din coloana A cu numărul egal din coloana B:
            </p>
            <div className="space-y-3">
              {variant.item5.pairs.map((pair, idx) => {
                const targetVal = `${pair.correctRight}_${pair.correctBase}`;
                const ok = ans.item5Pairs[idx] === targetVal;
                return (
                  <div key={idx} className="grid items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:grid-cols-12">
                    <div className="font-mono text-base font-bold text-slate-900 sm:col-span-4">
                      {pair.left}<sub>{pair.leftBase}</sub>
                    </div>
                    <div className="sm:col-span-8">
                      <select
                        value={ans.item5Pairs[idx]}
                        onChange={(e) => {
                          const next = [...ans.item5Pairs];
                          next[idx] = e.target.value;
                          setAns({ ...ans, item5Pairs: next });
                        }}
                        className={`w-full rounded-lg border px-3 py-2 font-mono text-sm font-semibold outline-none ${
                          !checked
                            ? 'border-slate-300 bg-slate-50 focus:border-emerald-500'
                            : ok
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                              : 'border-rose-500 bg-rose-50 text-rose-800'
                        }`}
                      >
                        <option value="">Alege numărul egal din coloana B...</option>
                        {variant.item5.rightOptions.map((opt, okIdx) => (
                          <option key={okIdx} value={`${opt.val}_${opt.base}`}>
                            {opt.val} în baza {opt.base}
                          </option>
                        ))}
                      </select>
                      {checked && !ok && (
                        <p className="mt-1 text-xs text-rose-700">
                          Corect: <strong>{pair.correctRight}</strong> (baza {pair.correctBase}) — {pair.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ITEM 6: Logică + Circuit SVG */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            6. Tabel de adevăr și evaluarea circuitului logic
          </h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {checked ? `${scores.s6} / 8 p.` : '8 puncte'}
          </span>
        </div>

        <div className="grid gap-6 xl:grid-cols-12">
          {/* a) Truth table */}
          <div className="xl:col-span-6">
            <p className="mb-2 text-sm font-semibold text-slate-800">
              a) Completați tabelul de adevăr pentru funcția:{' '}
              <span className="ml-1 rounded bg-indigo-50 px-2 py-0.5 font-mono text-indigo-800">
                {variant.item6.formulaDisplay}
              </span>
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full border-collapse text-center font-mono text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-800">
                    <th className="border-b border-r border-slate-200 px-2 py-2">x₁ x₂ x₃</th>
                    {variant.item6.colHeaders.map((h, ci) => (
                      <th key={ci} className="border-b border-r border-slate-200 px-2 py-2 last:border-r-0">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {variant.item6.rows.map((row, ri) => (
                    <tr key={ri} className="border-b border-slate-100 last:border-b-0">
                      <td className="border-r border-slate-200 bg-slate-50 py-1.5 font-bold text-slate-700">
                        {row.x1} {row.x2} {row.x3}
                      </td>
                      {[row.c2, row.c3, row.c4, row.y].map((exp, ci) => {
                        const val = ans.item6Table[ri][ci];
                        const ok = val.trim() === String(exp);
                        return (
                          <td key={ci} className="border-r border-slate-200 p-1 last:border-r-0">
                            <input
                              type="text"
                              maxLength={1}
                              value={val}
                              onChange={(e) => {
                                const next = ans.item6Table.map((r) => [...r]);
                                next[ri][ci] = e.target.value.replace(/[^01]/g, '');
                                setAns({ ...ans, item6Table: next });
                              }}
                              className={`h-7 w-10 rounded border text-center font-mono text-xs font-bold outline-none ${
                                !checked
                                  ? 'border-slate-300 bg-white focus:border-emerald-500'
                                  : ok
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                                    : 'border-rose-500 bg-rose-50 text-rose-800'
                              }`}
                            />
                            {checked && !ok && (
                              <span className="ml-1 text-[10px] font-bold text-rose-600">{exp}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* b) SVG Circuit */}
          <div className="xl:col-span-6">
            <p className="mb-2 text-sm font-semibold text-slate-800">
              b) Determinați valorile de ieșire după fiecare poartă logică:
            </p>
            <LogicCircuitSvg
              inputs={variant.item6.circuit.inputs}
              g1={variant.item6.circuit.g1}
              g2={variant.item6.circuit.g2}
              g3={variant.item6.circuit.g3}
              values={ans.item6Circuit}
              onChange={(idx, v) => {
                const next: [string, string, string] = [...ans.item6Circuit] as [string, string, string];
                next[idx] = v;
                setAns({ ...ans, item6Circuit: next });
              }}
              checked={checked}
              expected={variant.item6.circuit.expected}
            />
            {checked && (
              <p className="mt-2 rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-900">
                <strong>Explicație:</strong> {variant.item6.circuit.explanation}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ITEM 7 (Item 8 din teză — pr1) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            7. Completați programul C++ <code>pr1</code> și determinați rezultatul execuției
          </h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {checked ? `${scores.s7} / 4 p.` : '4 puncte'}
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
            <strong>Problemele de programare C++ (Itemii 9 și 10)</strong> se rezolvă separat, pe platforma externă dedicată cu autoverificare.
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
          className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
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
