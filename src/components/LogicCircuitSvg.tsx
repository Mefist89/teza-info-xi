'use client';

interface LogicCircuitSvgProps {
  inputs: [0 | 1, 0 | 1, 0 | 1];
  g1: { sym: '1' | '&'; inv: boolean };
  g2: { sym: '1' | '&'; inv: boolean };
  g3: { sym: '1' | '&'; inv: boolean };
  values: [string, string, string];
  onChange: (idx: 0 | 1 | 2, val: string) => void;
  checked: boolean;
  expected: [0 | 1, 0 | 1, 0 | 1];
}

export function LogicCircuitSvg({
  inputs,
  g1,
  g2,
  g3,
  values,
  onChange,
  checked,
  expected,
}: LogicCircuitSvgProps) {
  const [x1, x2, x3] = inputs;

  const badgeStyle = (idx: 0 | 1 | 2) => {
    if (!checked) return 'border-indigo-400 bg-white text-slate-900 focus:border-indigo-600';
    return values[idx].trim() === String(expected[idx])
      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
      : 'border-rose-500 bg-rose-50 text-rose-800';
  };

  return (
    <div className="mx-auto w-full max-w-[500px] rounded-xl border border-slate-200 bg-white p-3">
      <svg viewBox="0 0 490 275" className="h-auto w-full select-none">
        {/* Inputs labels & values */}
        <g fontFamily="Inter, sans-serif" fontSize="15" fontWeight="700" fill="#0f172a">
          <text x="8" y="64">X₁</text>
          <text x="34" y="45" fill="#4f46e5">{x1}</text>
          <circle cx="38" cy="58" r="4" fill="#fff" stroke="#0f172a" strokeWidth="2" />

          <text x="8" y="150">X₂</text>
          <text x="34" y="131" fill="#4f46e5">{x2}</text>
          <circle cx="38" cy="144" r="4" fill="#fff" stroke="#0f172a" strokeWidth="2" />

          <text x="8" y="220">X₃</text>
          <text x="34" y="201" fill="#4f46e5">{x3}</text>
          <circle cx="38" cy="214" r="4" fill="#fff" stroke="#0f172a" strokeWidth="2" />
        </g>

        {/* Wires */}
        <g fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="42" y1="58" x2="96" y2="58" />
          <polyline points="42,144 64,144 64,92 96,92" />
          <circle cx="64" cy="144" r="3.5" fill="#0f172a" />
          <polyline points="64,144 182,144 182,174 206,174" />
          <line x1="42" y1="214" x2="96" y2="214" />
          <line x1="156" y1="214" x2="206" y2="214" />

          <line x1={g1.inv ? 156 : 146} y1="75" x2="342" y2="75" />
          <polyline points={`${g2.inv ? 266 : 256},194 316,194 316,115 342,115`} />
          <line x1={g3.inv ? 402 : 392} y1="95" x2="454" y2="95" />
        </g>

        {/* Gate 1 */}
        <rect x="96" y="38" width="50" height="74" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
        <text x="121" y="80" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">{g1.sym}</text>
        {g1.inv && <circle cx="151" cy="75" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2" />}

        {/* NOT Gate on X3 */}
        <rect x="96" y="180" width="50" height="68" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
        <text x="121" y="220" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">1</text>
        <circle cx="151" cy="214" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2" />

        {/* Gate 2 */}
        <rect x="206" y="154" width="50" height="78" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
        <text x="231" y="199" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">{g2.sym}</text>
        {g2.inv && <circle cx="261" cy="194" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2" />}

        {/* Gate 3 */}
        <rect x="342" y="56" width="50" height="78" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
        <text x="367" y="101" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">{g3.sym}</text>
        {g3.inv && <circle cx="397" cy="95" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2" />}

        {/* Output pin Y */}
        <circle cx="458" cy="95" r="4" fill="#fff" stroke="#0f172a" strokeWidth="2" />
        <text x="468" y="101" fontSize="17" fontWeight="800" fill="#0f172a">Y</text>

        {/* Clear numbered probe markers A, B, Y (no tiny overlapping inputs inside SVG) */}
        <g>
          <line x1="184" y1="75" x2="184" y2="38" stroke="#4f46e5" strokeWidth="2" />
          <circle cx="184" cy="24" r="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
          <text x="184" y="29" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4338ca">1</text>

          <line x1="286" y1="194" x2="286" y2="232" stroke="#4f46e5" strokeWidth="2" />
          <circle cx="286" cy="246" r="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
          <text x="286" y="251" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4338ca">2</text>

          <line x1="424" y1="95" x2="424" y2="54" stroke="#4f46e5" strokeWidth="2" />
          <circle cx="424" cy="40" r="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
          <text x="424" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4338ca">Y</text>
        </g>
      </svg>

      {/* Touch-friendly inputs below the circuit (great on both mobile and desktop) */}
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
        {(
          [
            { idx: 0 as const, label: 'Ieșire ①' },
            { idx: 1 as const, label: 'Ieșire ②' },
            { idx: 2 as const, label: 'Final Y' },
          ]
        ).map((probe) => (
          <label key={probe.idx} className="flex flex-col items-center gap-1 rounded-lg bg-slate-50 p-2">
            <span className="text-xs font-bold text-indigo-700">{probe.label}</span>
            <input
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={values[probe.idx]}
              onChange={(e) => onChange(probe.idx, e.target.value.replace(/[^01]/g, ''))}
              placeholder="0 / 1"
              className={`h-10 w-full max-w-[72px] rounded-lg border-2 text-center font-mono text-base font-bold outline-none ${badgeStyle(probe.idx)}`}
            />
          </label>
        ))}
      </div>

      <div className="mt-2 text-center text-xs text-slate-600">
        Intrări: <strong className="font-mono text-indigo-700">X₁={x1}, X₂={x2}, X₃={x3}</strong>
      </div>
    </div>
  );
}
