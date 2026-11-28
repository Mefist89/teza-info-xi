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
    <div className="relative mx-auto w-full max-w-[480px] rounded-xl border border-slate-200 bg-white p-3">
      <svg viewBox="0 0 480 280" className="w-full h-auto select-none">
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
          {/* X1 -> G1 */}
          <line x1="42" y1="58" x2="96" y2="58" />
          {/* X2 split */}
          <polyline points="42,144 64,144 64,92 96,92" />
          <circle cx="64" cy="144" r="3.5" fill="#0f172a" />
          {/* X2 -> G2 */}
          <polyline points="64,144 182,144 182,174 206,174" />
          {/* X3 -> NOT -> G2 */}
          <line x1="42" y1="214" x2="96" y2="214" />
          <line x1="156" y1="214" x2="206" y2="214" />

          {/* G1 -> G3 */}
          <line x1={g1.inv ? 156 : 146} y1="75" x2="328" y2="75" />
          {/* G2 -> G3 */}
          <polyline points={`${g2.inv ? 266 : 256},194 300,194 300,115 328,115`} />
          {/* G3 -> Y */}
          <line x1={g3.inv ? 388 : 378} y1="95" x2="444" y2="95" />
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
        <rect x="328" y="56" width="50" height="78" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
        <text x="353" y="101" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">{g3.sym}</text>
        {g3.inv && <circle cx="383" cy="95" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2" />}

        {/* Output pin Y */}
        <circle cx="448" cy="95" r="4" fill="#fff" stroke="#0f172a" strokeWidth="2" />
        <text x="458" y="101" fontSize="17" fontWeight="800" fill="#0f172a">Y</text>

        {/* Probe arrows */}
        <g stroke="#6366f1" strokeWidth="1.8" fill="none">
          <polyline points="175,75 186,44 218,44" />
          <polyline points="278,194 288,162 320,162" />
          <polyline points="402,95 412,62 444,62" />
        </g>

        {/* Interactive foreignObject inputs directly on probes */}
        <foreignObject x="186" y="12" width="44" height="32">
          <input
            type="text"
            maxLength={1}
            value={values[0]}
            onChange={(e) => onChange(0, e.target.value.replace(/[^01]/g, ''))}
            placeholder="?"
            className={`h-7 w-10 rounded-md border-2 text-center font-mono text-sm font-bold outline-none ${badgeStyle(0)}`}
          />
        </foreignObject>
        <foreignObject x="288" y="130" width="44" height="32">
          <input
            type="text"
            maxLength={1}
            value={values[1]}
            onChange={(e) => onChange(1, e.target.value.replace(/[^01]/g, ''))}
            placeholder="?"
            className={`h-7 w-10 rounded-md border-2 text-center font-mono text-sm font-bold outline-none ${badgeStyle(1)}`}
          />
        </foreignObject>
        <foreignObject x="404" y="28" width="44" height="32">
          <input
            type="text"
            maxLength={1}
            value={values[2]}
            onChange={(e) => onChange(2, e.target.value.replace(/[^01]/g, ''))}
            placeholder="?"
            className={`h-7 w-10 rounded-md border-2 text-center font-mono text-sm font-bold outline-none ${badgeStyle(2)}`}
          />
        </foreignObject>
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-xs text-slate-600">
        <span>
          Intrări: <strong className="font-mono text-indigo-700">X₁={x1}, X₂={x2}, X₃={x3}</strong>
        </span>
        <span>Introduceți <strong>0</strong> sau <strong>1</strong> în cele 3 căsuțe de pe schemă</span>
      </div>
    </div>
  );
}
