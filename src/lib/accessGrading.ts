import type {
  AccessQueryItem,
  AccessSortOp,
  AccessTotalOp,
  CriteriaRule,
} from './types';

export interface QbeColInput {
  field: string;
  table: string;
  total: AccessTotalOp;
  sort: AccessSortOp;
  show: boolean;
  criteria: string;
  orCriteria: string;
}

export interface QueryGradeResult {
  points: 0 | 1 | 2;
  issues: string[];
  colMatches: boolean[];
}

export function stripDiacritics(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[ăâ]/gi, 'a')
    .replace(/[î]/gi, 'i')
    .replace(/[șş]/gi, 's')
    .replace(/[țţ]/gi, 't');
}

function cleanQuotes(s: string): string {
  return s
    .replace(/[„“”«»]/g, '"')
    .replace(/[‘’`]/g, "'")
    .trim();
}

function normAtomText(s: string): string {
  let t = cleanQuotes(s).replace(/^=\s*/, '').trim();
  if (
    (t.startsWith('"') && t.endsWith('"') && t.length >= 2) ||
    (t.startsWith("'") && t.endsWith("'") && t.length >= 2)
  ) {
    t = t.slice(1, -1).trim();
  }
  return stripDiacritics(t).toLowerCase().replace(/\s+/g, ' ');
}

function splitTopLevelOr(s: string): string[] {
  return cleanQuotes(s)
    .split(/\s+or\s+/i)
    .map((x) => x.trim())
    .filter(Boolean);
}

function splitTopLevelAnd(s: string): string[] {
  return cleanQuotes(s)
    .split(/\s+and\s+/i)
    .map((x) => x.trim())
    .filter(Boolean);
}

function parseDateToken(
  raw: string,
  expectedD: number,
  expectedM: number,
  expectedY: number
): boolean {
  const s = cleanQuotes(raw).replace(/#/g, '').trim();
  // Match dd.mm.yyyy, dd/mm/yyyy, mm/dd/yyyy, yyyy-mm-dd
  let m = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (m) {
    const a = parseInt(m[1], 10);
    const b = parseInt(m[2], 10);
    const y = parseInt(m[3], 10);
    if (y !== expectedY) return false;
    // Accept both dd.mm.yyyy (Romanian) and mm/dd/yyyy (US Access format)
    return (a === expectedD && b === expectedM) || (a === expectedM && b === expectedD);
  }
  m = s.match(/^(\d{4})[./-](\d{1,2})[./-](\d{1,2})$/);
  if (m) {
    const y = parseInt(m[1], 10);
    const mo = parseInt(m[2], 10);
    const da = parseInt(m[3], 10);
    return y === expectedY && mo === expectedM && da === expectedD;
  }
  return false;
}

function parseNum(raw: string): number | null {
  const s = cleanQuotes(raw)
    .replace(/[$€£lei\s]/gi, '')
    .replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  const v = Number(s);
  return Number.isFinite(v) ? v : null;
}

function parseCmp(raw: string): { op: '<' | '<=' | '>' | '>=' | '='; rhs: string } | null {
  const s = cleanQuotes(raw);
  const m = s.match(/^(<=|>=|<|>|=)\s*(.+)$/);
  if (m) {
    return { op: m[1] as '<' | '<=' | '>' | '>=' | '=', rhs: m[2].trim() };
  }
  return { op: '=', rhs: s };
}

function matchEqText(combined: string, expectedValues: string[]): boolean {
  const expSet = expectedValues.map((v) => normAtomText(v)).sort();
  const cleaned = cleanQuotes(combined);

  // Check In (...)
  const inMatch = cleaned.match(/^in\s*\((.+)\)$/i);
  if (inMatch) {
    const parts = inMatch[1]
      .split(/[,;]/)
      .map((x) => normAtomText(x))
      .filter(Boolean)
      .sort();
    return parts.length === expSet.length && parts.every((v, i) => v === expSet[i]);
  }

  const parts = splitTopLevelOr(cleaned)
    .map((x) => normAtomText(x))
    .filter(Boolean)
    .sort();
  return parts.length === expSet.length && parts.every((v, i) => v === expSet[i]);
}

function matchLike(combined: string, expectedPatterns: string[]): boolean {
  const expSorted = expectedPatterns.map((p) => normAtomText(p)).sort();
  const parts = splitTopLevelOr(combined);
  if (parts.length !== expSorted.length) return false;
  const gotSorted = parts
    .map((p) => {
      const s = cleanQuotes(p).replace(/^like\s+/i, '').trim();
      return normAtomText(s);
    })
    .sort();
  return gotSorted.every((v, i) => v === expSorted[i]);
}

function matchBool(combined: string, expected: boolean): boolean {
  const s = stripDiacritics(cleanQuotes(combined))
    .toLowerCase()
    .replace(/^=\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (expected) {
    return ['true', 'yes', '-1', 'da', 'not false', 'not no', '<> false', '<> no', '<> 0'].includes(s);
  }
  return ['false', 'no', '0', 'nu', 'not true', 'not yes', '<> true', '<> yes', '<> -1'].includes(s);
}

function matchNumIn(combined: string, expectedVals: number[]): boolean {
  const expSorted = [...expectedVals].sort((a, b) => a - b);
  const cleaned = cleanQuotes(combined);
  const inMatch = cleaned.match(/^in\s*\((.+)\)$/i);
  const rawParts = inMatch
    ? inMatch[1].split(/[,;]/).map((x) => x.trim())
    : splitTopLevelOr(cleaned);
  const nums: number[] = [];
  for (const p of rawParts) {
    const c = parseCmp(p);
    if (!c || c.op !== '=') return false;
    const n = parseNum(c.rhs);
    if (n === null) return false;
    nums.push(n);
  }
  nums.sort((a, b) => a - b);
  return nums.length === expSorted.length && nums.every((v, i) => v === expSorted[i]);
}

export function matchCriteriaRule(
  criteriaRaw: string,
  orRaw: string,
  rule: CriteriaRule | null
): boolean {
  const c1 = cleanQuotes(criteriaRaw);
  const c2 = cleanQuotes(orRaw);

  if (!rule) {
    return c1 === '' && c2 === '';
  }
  if (c1 === '' && c2 === '') return false;

  // If student repeated exact same criterion on both Criteria and or: rows (valid Access style when another col uses or:)
  const bothSame = c1 !== '' && c2 !== '' && normAtomText(c1) === normAtomText(c2);
  const combined =
    bothSame ? c1 : c1 && c2 ? `${c1} Or ${c2}` : c1 || c2;

  switch (rule.kind) {
    case 'eqText':
      return matchEqText(combined, rule.values);

    case 'like':
      return matchLike(combined, rule.patterns);

    case 'numCmp': {
      if (c1 && c2 && !bothSame) return false;
      const parsed = parseCmp(combined);
      if (!parsed) return false;
      const val = parseNum(parsed.rhs);
      return val !== null && parsed.op === rule.op && Math.abs(val - rule.value) < 1e-6;
    }

    case 'numOrRange': {
      const parts = splitTopLevelOr(combined);
      if (parts.length !== 2) return false;
      const p0 = parseCmp(parts[0]);
      const p1 = parseCmp(parts[1]);
      if (!p0 || !p1) return false;
      const n0 = parseNum(p0.rhs);
      const n1 = parseNum(p1.rhs);
      if (n0 === null || n1 === null) return false;
      const checkOrder = (
        a: { op: string; v: number },
        b: { op: string; v: number }
      ) =>
        a.op === rule.lowOp &&
        Math.abs(a.v - rule.low) < 1e-6 &&
        b.op === rule.highOp &&
        Math.abs(b.v - rule.high) < 1e-6;
      return (
        checkOrder({ op: p0.op, v: n0 }, { op: p1.op, v: n1 }) ||
        checkOrder({ op: p1.op, v: n1 }, { op: p0.op, v: n0 })
      );
    }

    case 'numIn':
      return matchNumIn(combined, rule.values);

    case 'dateCmp': {
      if (c1 && c2 && !bothSame) return false;
      const parsed = parseCmp(combined);
      if (!parsed) return false;
      return (
        parsed.op === rule.op &&
        parseDateToken(parsed.rhs, rule.day, rule.month, rule.year)
      );
    }

    case 'dateBetween': {
      if (c1 && c2 && !bothSame) return false;
      const [d1, m1, y1] = rule.d1;
      const [d2, m2, y2] = rule.d2;
      // Check Between X And Y
      const btw = combined.match(/^between\s+(.+?)\s+and\s+(.+)$/i);
      if (btw) {
        return (
          parseDateToken(btw[1], d1, m1, y1) &&
          parseDateToken(btw[2], d2, m2, y2)
        );
      }
      // Check > d1 And < d2 (or >= / <=) in either order
      const parts = splitTopLevelAnd(combined);
      if (parts.length !== 2) return false;
      const p0 = parseCmp(parts[0]);
      const p1 = parseCmp(parts[1]);
      if (!p0 || !p1) return false;
      const isGtD1 = (p: { op: string; rhs: string }) =>
        (p.op === '>' || p.op === '>=') && parseDateToken(p.rhs, d1, m1, y1);
      const isLtD2 = (p: { op: string; rhs: string }) =>
        (p.op === '<' || p.op === '<=') && parseDateToken(p.rhs, d2, m2, y2);
      return (isGtD1(p0) && isLtD2(p1)) || (isGtD1(p1) && isLtD2(p0));
    }

    case 'dateOrRange': {
      const [bd, bm, by] = rule.before;
      const [ad, am, ay] = rule.after;
      const parts = splitTopLevelOr(combined);
      if (parts.length !== 2) return false;
      const p0 = parseCmp(parts[0]);
      const p1 = parseCmp(parts[1]);
      if (!p0 || !p1) return false;
      const isBefore = (p: { op: string; rhs: string }) =>
        (p.op === '<' || p.op === '<=') && parseDateToken(p.rhs, bd, bm, by);
      const isAfter = (p: { op: string; rhs: string }) =>
        (p.op === '>' || p.op === '>=') && parseDateToken(p.rhs, ad, am, ay);
      return (isBefore(p0) && isAfter(p1)) || (isBefore(p1) && isAfter(p0));
    }

    case 'bool':
      if (c1 && c2 && !bothSame) return false;
      return matchBool(combined, rule.value);
  }
}

export function gradeAccessQuery(
  query: AccessQueryItem,
  inputs: QbeColInput[]
): QueryGradeResult {
  const filled = inputs.filter((c) => c.field.trim() !== '');
  const expected = query.columns;
  const issues: string[] = [];

  if (filled.length === 0) {
    return {
      points: 0,
      issues: ['Nu ai completat niciun câmp în grila Design View.'],
      colMatches: expected.map(() => false),
    };
  }

  // Match each expected column to a filled column by field name (case-insensitive)
  const usedIdx = new Set<number>();
  let totalChecks = 0;
  let passedChecks = 0;
  let fieldsAndTablesOk = true;
  const colMatches: boolean[] = [];

  for (const exp of expected) {
    const idx = filled.findIndex(
      (f, i) =>
        !usedIdx.has(i) &&
        stripDiacritics(f.field).toLowerCase() === stripDiacritics(exp.field).toLowerCase()
    );

    if (idx === -1) {
      fieldsAndTablesOk = false;
      colMatches.push(false);
      issues.push(`Lipsește câmpul „${exp.field}” (${exp.table}).`);
      totalChecks += query.usesTotals ? 5 : 4;
      continue;
    }

    usedIdx.add(idx);
    const got = filled[idx];
    let colOk = true;

    // 1. Table check
    totalChecks += 1;
    if (
      stripDiacritics(got.table).toLowerCase() === stripDiacritics(exp.table).toLowerCase()
    ) {
      passedChecks += 1;
    } else {
      fieldsAndTablesOk = false;
      colOk = false;
      issues.push(`La „${exp.field}”: tabelul corect este „${exp.table}”.`);
    }

    // 2. Total check (when usesTotals)
    if (query.usesTotals) {
      totalChecks += 1;
      const expTot = exp.total || 'Group By';
      const gotTot = got.total;
      if (gotTot === expTot) {
        passedChecks += 1;
      } else {
        colOk = false;
        issues.push(`La „${exp.field}”: Total corect este „${expTot}”.`);
      }
    }

    // 3. Sort check
    totalChecks += 1;
    if (got.sort === exp.sort) {
      passedChecks += 1;
    } else {
      colOk = false;
      issues.push(
        exp.sort
          ? `La „${exp.field}”: lipsește sau e greșită sortarea (${exp.sort}).`
          : `La „${exp.field}”: nu trebuie setată sortare.`
      );
    }

    // 4. Show check
    totalChecks += 1;
    if (got.show === exp.show) {
      passedChecks += 1;
    } else {
      colOk = false;
      issues.push(
        exp.show
          ? `La „${exp.field}”: caseta Show trebuie bifată.`
          : `La „${exp.field}”: caseta Show trebuie DEBIFATĂ (câmpul filtrează, dar nu se afișează).`
      );
    }

    // 5. Criteria check
    totalChecks += 1;
    if (matchCriteriaRule(got.criteria, got.orCriteria, exp.criteria)) {
      passedChecks += 1;
    } else {
      colOk = false;
      issues.push(
        exp.criteria
          ? `La „${exp.field}”: criteriu incorect (exemplu valid: ${exp.canonicalCriteria}).`
          : `La „${exp.field}”: nu trebuia introdus niciun criteriu.`
      );
    }

    colMatches.push(colOk);
  }

  // Check for extra unexpected fields
  const extraFields = filled.filter((_, i) => !usedIdx.has(i));
  if (extraFields.length > 0) {
    fieldsAndTablesOk = false;
    issues.push(
      `Ai adăugat câmpuri în plus: ${extraFields.map((e) => e.field).join(', ')}.`
    );
  }

  if (issues.length === 0) {
    return { points: 2, issues: [], colMatches };
  }

  // Partial credit: 1p if all fields+tables match and at most 2 minor property mismatches (and >= 65% checks pass)
  const ratio = totalChecks > 0 ? passedChecks / totalChecks : 0;
  if (fieldsAndTablesOk && extraFields.length === 0 && ratio >= 0.65) {
    return { points: 1, issues, colMatches };
  }

  return { points: 0, issues, colMatches };
}
