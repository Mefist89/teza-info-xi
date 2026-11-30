'use client';

import { useState } from 'react';
import { Database, KeyRound, Link2, Table2, ChevronDown, ChevronUp } from 'lucide-react';
import type { AccessDatabase, AccessTableSchema } from '@/lib/types';

function TableBox({
  table,
  accent,
  sideLabel,
}: {
  table: AccessTableSchema;
  accent: 'blue' | 'rose';
  sideLabel: '1' | '∞';
}) {
  const headerBg = accent === 'blue' ? 'bg-blue-700' : 'bg-rose-700';
  return (
    <div className="min-w-[180px] flex-1 overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm">
      <div className={`flex items-center justify-between px-3 py-1.5 text-xs font-bold text-white ${headerBg}`}>
        <span className="flex items-center gap-1.5">
          <Table2 className="h-3.5 w-3.5" />
          {table.name}
        </span>
        <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[11px]">{sideLabel}</span>
      </div>
      <ul className="divide-y divide-slate-100 px-2.5 py-1.5 text-xs">
        {table.fields.map((f) => (
          <li key={f.name} className="flex items-center justify-between gap-2 py-1">
            <span className="flex items-center gap-1.5 font-mono font-medium text-slate-800">
              {f.isPk ? (
                <KeyRound className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-label="Cheie primară" />
              ) : f.isFk ? (
                <Link2 className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-label="Cheie externă" />
              ) : (
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-slate-300" />
              )}
              {f.name}
            </span>
            {f.isPk && (
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                PK
              </span>
            )}
            {f.isFk && (
              <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800">
                FK
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DatasheetTable({
  table,
  accent,
}: {
  table: AccessTableSchema;
  accent: 'blue' | 'rose';
}) {
  const badgeCls =
    accent === 'blue'
      ? 'bg-blue-50 text-blue-800 border-blue-200'
      : 'bg-rose-50 text-rose-800 border-rose-200';
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold ${badgeCls}`}>
          <Table2 className="h-3.5 w-3.5" />
          Tabelul {table.name}
        </span>
        <span className="text-xs text-slate-500">Datasheet View ({table.sampleRows.length} înregistrări)</span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-100 text-slate-700">
              {table.fields.map((f) => (
                <th key={f.name} className="whitespace-nowrap border-r border-slate-200 px-2.5 py-2 font-bold last:border-r-0">
                  <span className="inline-flex items-center gap-1">
                    {f.isPk && <KeyRound className="h-3 w-3 text-amber-500" />}
                    {f.name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {table.sampleRows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-50/70">
                {table.fields.map((f) => {
                  const val = row[f.name];
                  if (typeof val === 'boolean') {
                    return (
                      <td
                        key={f.name}
                        className="whitespace-nowrap border-r border-slate-100 px-2.5 py-1.5 text-center last:border-r-0"
                      >
                        <span
                          className={`inline-flex h-4 w-4 items-center justify-center rounded border text-[11px] font-bold ${
                            val
                              ? 'border-slate-700 bg-slate-800 text-white'
                              : 'border-slate-300 bg-white text-transparent'
                          }`}
                          aria-label={val ? 'Bifat' : 'Nebifat'}
                        >
                          ✓
                        </span>
                      </td>
                    );
                  }
                  const strVal = String(val ?? '');
                  const isLink = f.type === 'Hyperlink';
                  const isOle = f.type === 'OLE Object';
                  return (
                    <td
                      key={f.name}
                      className={`whitespace-nowrap border-r border-slate-100 px-2.5 py-1.5 last:border-r-0 ${
                        isLink
                          ? 'text-blue-600 underline'
                          : isOle
                          ? 'italic text-slate-500'
                          : 'text-slate-800'
                      }`}
                    >
                      {strVal}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AccessSchemaPreview({
  db,
  accent,
  defaultCollapsed = false,
}: {
  db: AccessDatabase;
  accent: 'blue' | 'rose';
  defaultCollapsed?: boolean;
}) {
  const [open, setOpen] = useState(!defaultCollapsed);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              accent === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-rose-100 text-rose-700'
            }`}
          >
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
              Baza de date MS Access: {db.name}
            </h2>
            <p className="text-xs text-slate-500">{db.description}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          {open ? (
            <>
              Ascunde tabelele <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Arată tabelele <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      {open && (
        <div className="mt-4 space-y-5">
          {/* Diagrama relației 1:∞ */}
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3 sm:p-4">
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Schema relației (Relationships: 1 — ∞ pe câmpul {db.joinField})
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <TableBox table={db.oneTable} accent={accent} sideLabel="1" />
              <div className="flex shrink-0 flex-row items-center justify-center gap-1.5 sm:flex-col">
                <span className="rounded-full bg-slate-200 px-2 py-0.5 font-mono text-xs font-extrabold text-slate-700">
                  1
                </span>
                <div className="h-0.5 w-8 bg-slate-400 sm:h-0.5 sm:w-12" />
                <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 shadow-xs ring-1 ring-slate-200">
                  {db.joinField}
                </span>
                <div className="h-0.5 w-8 bg-slate-400 sm:h-0.5 sm:w-12" />
                <span className="rounded-full bg-slate-200 px-2 py-0.5 font-mono text-xs font-extrabold text-slate-700">
                  ∞
                </span>
              </div>
              <TableBox table={db.manyTable} accent={accent} sideLabel="∞" />
            </div>
          </div>

          {/* Fragmente Datasheet View */}
          <div className="space-y-4">
            <DatasheetTable table={db.oneTable} accent={accent} />
            <DatasheetTable table={db.manyTable} accent={accent} />
          </div>
        </div>
      )}
    </section>
  );
}
