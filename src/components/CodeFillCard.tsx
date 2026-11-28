'use client';

import type { CodeFillData } from '@/lib/types';
import { normalizeCode } from '@/lib/types';

export interface CodeFillAnswer {
  blanks: string[];
  arrName: string;
  sumValue: string;
}

interface Props {
  data: CodeFillData;
  value: CodeFillAnswer;
  onChange: (next: CodeFillAnswer) => void;
  checked: boolean;
}

export function CodeFillCard({ data, value, onChange, checked }: Props) {
  const setBlank = (i: number, v: string) => {
    const next = [...value.blanks];
    next[i] = v;
    onChange({ ...value, blanks: next });
  };

  const isBlankOk = (i: number) => {
    const norm = normalizeCode(value.blanks[i] || '');
    return data.blanks[i].accepted.some((a) => normalizeCode(a) === norm);
  };

  const inpClass = (ok: boolean, w = 'w-16') =>
    `inline-block ${w} rounded border px-1.5 py-0.5 font-mono text-sm font-semibold outline-none transition ${
      !checked
        ? 'border-indigo-300 bg-indigo-50/60 text-slate-900 focus:border-indigo-600 focus:bg-white'
        : ok
          ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
          : 'border-rose-500 bg-rose-100 text-rose-900'
    }`;

  const arrOk = normalizeCode(value.arrName) === data.arrName;
  const sumOk = value.sumValue.trim() === String(data.sumAnswer);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Code block */}
      <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-sm leading-8 text-slate-100 lg:col-span-7 overflow-x-auto">
        <div className="text-slate-400">// Program pr1</div>
        <div><span className="text-sky-400">#include</span> &lt;iostream&gt;</div>
        <div><span className="text-purple-400">using namespace</span> std;</div>
        <div><span className="text-purple-400">int</span> main() &#123;</div>
        <div className="pl-4">
          <span className="text-purple-400">int</span> {data.arrName}[
          <input value={value.blanks[0] || ''} onChange={(e) => setBlank(0, e.target.value)} className={inpClass(isBlankOk(0), 'w-12')} placeholder="..." />
          ];
        </div>
        <div className="pl-4">
          <span className="text-purple-400">int</span>{' '}
          <input value={value.blanks[1] || ''} onChange={(e) => setBlank(1, e.target.value)} className={inpClass(isBlankOk(1), 'w-10')} placeholder="..." />
          ,{' '}
          <input value={value.blanks[2] || ''} onChange={(e) => setBlank(2, e.target.value)} className={inpClass(isBlankOk(2), 'w-10')} placeholder="..." />
          =0;
        </div>
        <div className="pl-4 text-emerald-300">
          cout &lt;&lt; &quot;Dati {data.n} numere intregi:&quot; &lt;&lt; endl;
        </div>
        <div className="pl-4">
          <span className="text-purple-400">for</span> (i=0; i&lt;{data.n};{' '}
          <input value={value.blanks[3] || ''} onChange={(e) => setBlank(3, e.target.value)} className={inpClass(isBlankOk(3), 'w-14')} placeholder="..." />
          ) cin &gt;&gt;{' '}
          <input value={value.blanks[4] || ''} onChange={(e) => setBlank(4, e.target.value)} className={inpClass(isBlankOk(4), 'w-16')} placeholder="..." />
          ;
        </div>
        <div className="pl-4 text-emerald-300">cout &lt;&lt; &quot;Ati introdus:&quot; &lt;&lt; endl;</div>
        <div className="pl-4">
          <span className="text-purple-400">for</span> (i=0;{' '}
          <input value={value.blanks[5] || ''} onChange={(e) => setBlank(5, e.target.value)} className={inpClass(isBlankOk(5), 'w-14')} placeholder="..." />
          ; i++) cout &lt;&lt; {data.arrName}[i] &lt;&lt; &apos;  &apos;;
        </div>
        <div className="pl-4">cout &lt;&lt; endl;</div>
        <div className="pl-4">
          <span className="text-purple-400">for</span> (i=0; i&lt;{data.n};{' '}
          <input value={value.blanks[6] || ''} onChange={(e) => setBlank(6, e.target.value)} className={inpClass(isBlankOk(6), 'w-14')} placeholder="..." />
          ) S ={' '}
          <input value={value.blanks[7] || ''} onChange={(e) => setBlank(7, e.target.value)} className={inpClass(isBlankOk(7), 'w-10')} placeholder="..." />
          {' '}+ {data.arrName}[i];
        </div>
        <div className="pl-4">
          cout &lt;&lt; &quot;Suma= &quot; &lt;&lt;{' '}
          <input value={value.blanks[8] || ''} onChange={(e) => setBlank(8, e.target.value)} className={inpClass(isBlankOk(8), 'w-10')} placeholder="..." />
          ;
        </div>
        <div className="pl-4"><span className="text-purple-400">return</span> 0;</div>
        <div>&#125;</div>
      </div>

      {/* Sub-questions 2 & 3 */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              1. Completați cele 9 spații libere din programul <code>pr1</code> (în stânga).
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-800">
              2. Scrieți numele tabloului unidimensional utilizat în program:
            </label>
            <input
              type="text"
              value={value.arrName}
              onChange={(e) => onChange({ ...value, arrName: e.target.value })}
              placeholder="ex: V"
              className={`w-full rounded-lg border px-3 py-2 font-mono text-sm outline-none ${
                !checked
                  ? 'border-slate-300 bg-white focus:border-indigo-500'
                  : arrOk
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : 'border-rose-500 bg-rose-50 text-rose-900'
              }`}
            />
            {checked && !arrOk && (
              <p className="mt-1 text-xs font-medium text-rose-600">Răspuns corect: <code>{data.arrName}</code></p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-800">
              3. Ce valoare va fi afișată după <code>Suma=</code> pentru datele de intrare:
            </label>
            <div className="mb-2 rounded-lg bg-white px-3 py-1.5 font-mono text-sm font-bold text-indigo-700 border border-slate-200">
              {data.inputSample.join(' ')}
            </div>
            <input
              type="text"
              value={value.sumValue}
              onChange={(e) => onChange({ ...value, sumValue: e.target.value })}
              placeholder="Scrieți valoarea sumei..."
              className={`w-full rounded-lg border px-3 py-2 font-mono text-sm outline-none ${
                !checked
                  ? 'border-slate-300 bg-white focus:border-indigo-500'
                  : sumOk
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : 'border-rose-500 bg-rose-50 text-rose-900'
              }`}
            />
            {checked && !sumOk && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                Răspuns corect: <strong>{data.sumAnswer}</strong> ({data.inputSample.join(' + ')} = {data.sumAnswer})
              </p>
            )}
          </div>
        </div>

        {checked && (
          <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3 text-xs text-indigo-900">
            <strong>Soluție spații libere:</strong>{' '}
            <span className="font-mono">{data.blanks.map((b) => b.canonical).join('  |  ')}</span>
          </div>
        )}
      </div>
    </div>
  );
}
