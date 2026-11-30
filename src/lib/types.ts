export type ProfileType = 'uman' | 'real' | 'x-real' | 'x-uman' | 'xii-real' | 'xii-uman';

export interface DataTypeItem {
  label: string;
  displayType: 'scalar' | 'vector' | 'matrix';
  values: string[] | string[][];
  category: 'simplu' | 'structurat';
  baseType: 'int' | 'float' | 'bool' | 'char';
  explanation: string;
}

export interface ArraySizeItem {
  code: string;
  answer: number;
  explanation: string;
}

export interface StringTraceItem {
  codeLines: string[];
  answer: string;
  explanation: string;
}

export interface InfoCalcData {
  // Partea a) codificare mesaje: 2^k >= N
  messagesCount: number;
  messagesLabel: string;
  bitsAnswer: number;
  bitsExplanation: string;
  // Partea b) imagine digitală: W x H pixeli, L niveluri -> KB
  width: number;
  height: number;
  levels: number;
  kbAnswer: number;
  kbExplanation: string;
}

export interface ConversionItem {
  prompt: string;
  baseFrom: number;
  baseTo: number;
  answer: string;
  explanation: string;
}

export interface CodeFillData {
  arrName: string;
  n: number;
  inputSample: number[];
  sumAnswer: number;
  // 8 spații libere în ordinea apariției în pr1
  blanks: {
    id: string;
    accepted: string[];
    canonical: string;
    hint: string;
  }[];
}

export interface VectorTraceItem {
  label: string;
  codeLines: string[];
  expected: number[];
  explanation: string;
}

export interface IpItem {
  binaryOctets: string[];
  decimalOctets: number[];
}

export interface RadixMatchData {
  codeQuestion: string;
  acceptedCodes: string[];
  pairs: {
    left: string;
    leftBase: string;
    correctRight: string;
    correctBase: string;
    explanation: string;
  }[];
  rightOptions: { val: string; base: string }[];
}

export interface LogicTaskData {
  // a) Tabel de adevăr (8 linii)
  formulaDisplay: string; // HTML/JSX-friendly identifier
  exprKey: 'v1' | 'v2' | 'v3' | 'v4' | 'v5';
  colHeaders: [string, string, string, string]; // col 2..5 (col 1 e x1 x2 x3)
  rows: {
    x1: 0 | 1;
    x2: 0 | 1;
    x3: 0 | 1;
    c2: 0 | 1;
    c3: 0 | 1;
    c4: 0 | 1;
    y: 0 | 1;
  }[];
  // b) Circuit logic
  circuit: {
    inputs: [0 | 1, 0 | 1, 0 | 1];
    g1: { sym: '1' | '&'; inv: boolean };
    g2: { sym: '1' | '&'; inv: boolean };
    g3: { sym: '1' | '&'; inv: boolean };
    expected: [0 | 1, 0 | 1, 0 | 1]; // [outG1, outG2, Y]
    explanation: string;
  };
}

export interface UmanVariant {
  id: string;
  title: string;
  subtitle: string;
  item1: DataTypeItem[]; // 8 subpuncte (8 p.)
  item2: ArraySizeItem[]; // 4 subpuncte (6 p.)
  item3: StringTraceItem[]; // 4 subpuncte (8 p.)
  item4: InfoCalcData; // a + b (6 p.)
  item5: ConversionItem[]; // 3 binar->zecimal (6 p.)
  item6: ConversionItem[]; // 3 zecimal->binar (6 p.)
  item7: CodeFillData; // program pr1 (8 p.)
}

export interface RealVariant {
  id: string;
  title: string;
  subtitle: string;
  item1: DataTypeItem[]; // 4 subpuncte (4 p.)
  item2: VectorTraceItem[]; // 4 secvențe v[5] (8 p.)
  item3: InfoCalcData; // a + b (12 p.)
  item4: IpItem[]; // 3 adrese IPv4 (12 p.)
  item5: RadixMatchData; // cod 8-bit + 3 conversii fracționare (8 p.)
  item6: LogicTaskData; // tabel de adevăr + circuit (8 p.)
  item7: CodeFillData; // program pr1 (4 p.) — numerotat 8 în teză, dar fără itemul de desen pe hârtie
}

// =========================================================================
// CLASA A X-A — PROFIL REAL (Items 1-7, 39 puncte cu autoverificare)
// =========================================================================
export type XBaseType = 'int' | 'float' | 'bool' | 'char';

export interface XRealConstItem {
  letter: string;
  value: string;
  answer: XBaseType;
  explanation: string;
}

export interface XRealMatchData {
  prompt: string;
  leftHeader: string;
  rightHeader: string;
  pairs: { left: string; correctRight: string }[];
  rightOptions: string[];
}

export interface XRealExprItem {
  expr: string;
  expectedType: 'int' | 'float' | 'bool';
  acceptedValues: string[];
  canonicalValue: string;
  explanation: string;
}

export interface XRealTruthTableData {
  formulaDisplay: string;
  col4Header: string;
  col5Header: string;
  rows: {
    x1: 0 | 1;
    x2: 0 | 1;
    x3: 0 | 1;
    c4: 0 | 1;
    c5: 0 | 1;
    y: 0 | 1;
  }[];
}

export interface XRealOpToken {
  text: string;
  /** Index of box (0..N-1) if this token has an order input box above it, else undefined */
  boxIdx?: number;
  /** Prefilled fixed order number (e.g. 1) if given in the test */
  prefilled?: number;
}

export interface XRealOpOrderData {
  decl?: string | null;
  tokens: XRealOpToken[];
  boxCount: number;
  /** Directed precedence constraints [u, v] meaning box u MUST execute before box v */
  deps: [number, number][];
  sampleOrder: number[];
  acceptedValues: string[];
  canonicalValue: string;
  explanation: string;
}

export interface XRealForLoopsData {
  m: number;
  n: number;
  loops: {
    code: string;
    reps: number;
    explanation: string;
  }[];
  literal: string;
  literalType: 'float' | 'char' | 'bool';
}

export interface XRealCodeFillData {
  v1: string;
  v2: string;
  requirement: string;
  sampleV1: number;
  sampleV2: number;
  outputAnswer: number;
  /** 5 blanks: [int_v1, cin_v2, mult_left, mult_right, sub_term] */
  multConst: number;
  multVar: string;
  subVar: string;
  canonicalExpr: string;
}

export interface XRealVariant {
  id: string;
  title: string;
  subtitle: string;
  item1: XRealConstItem[]; // 6 constante (3 p.)
  item2: XRealMatchData; // 5 asocieri (5 p.)
  item3: {
    decls: string[];
    exprs: XRealExprItem[]; // 8 expresii (8 p.)
  };
  item4: XRealTruthTableData; // tabel de adevăr 8 linii (8 p.)
  item5: XRealOpOrderData; // ordinea operațiilor + valoare (6 p.)
  item6: XRealForLoopsData; // 3 bucle for + tip literal (4 p.)
  item7: XRealCodeFillData; // completare cod C++ (5 p.)
}

// =========================================================================
// CLASA A X-A — PROFIL UMANIST (Items 1-7, 40 puncte cu autoverificare)
// =========================================================================
export interface XUmanTFItem {
  letter: string;
  statement: string;
  answer: 'A' | 'F';
  note?: string;
}

export interface XUmanIfTraceData {
  n: number;
  i: number;
  sequences: {
    lines: string[];
    expected: number;
    explanation: string;
  }[];
}

export interface XUmanCmathItem {
  letter: string;
  expr: string;
  answer: number;
}

export interface XUmanVariant {
  id: string;
  title: string;
  subtitle: string;
  item1: XRealConstItem[]; // 6 constante (3 p.)
  item2: XUmanTFItem[]; // 8 afirmații A/F (8 p.)
  item3: {
    decls: string[];
    exprs: XRealExprItem[]; // 8 expresii (8 p.)
  };
  item4: XRealTruthTableData; // tabel de adevăr 8 linii (6 p.)
  item5: XUmanIfTraceData; // 4 secvențe if/else (4 p.)
  item6: XUmanCmathItem[]; // 6 expresii <cmath> (6 p.)
  item7: XRealCodeFillData; // completare cod C++ (5 p.)
}

// =========================================================================
// CLASA A XII-A — MS ACCESS (Exercițiul 3: Real 26 p. / Uman 34 p.)
// =========================================================================
export type AccessDataType =
  | 'AutoNumber'
  | 'Short Text'
  | 'Number'
  | 'Currency'
  | 'Date/Time'
  | 'Yes/No'
  | 'OLE Object'
  | 'Hyperlink';

export type AccessIndexedValue =
  | 'Yes (No Duplicates)'
  | 'Yes (Duplicates OK)'
  | 'No';

export type AccessTotalOp =
  | ''
  | 'Group By'
  | 'Avg'
  | 'Count'
  | 'Sum'
  | 'Max'
  | 'Min'
  | 'Where';

export type AccessSortOp = '' | 'Ascending' | 'Descending';

export interface AccessFieldDef {
  name: string;
  type: AccessDataType;
  indexed: AccessIndexedValue;
  isPk?: boolean;
  isFk?: boolean;
}

export interface AccessTableSchema {
  name: string;
  pk: string;
  fk?: string;
  fields: AccessFieldDef[];
  sampleRows: Record<string, string | boolean>[];
}

export interface AccessDatabase {
  id: string;
  name: string;
  description: string;
  oneTable: AccessTableSchema;
  manyTable: AccessTableSchema;
  joinField: string;
}

export type CriteriaRule =
  | { kind: 'eqText'; values: string[] }
  | { kind: 'like'; patterns: string[] }
  | { kind: 'numCmp'; op: '>' | '>=' | '<' | '<=' | '='; value: number }
  | {
      kind: 'numOrRange';
      lowOp: '<' | '<=';
      low: number;
      highOp: '>' | '>=';
      high: number;
    }
  | { kind: 'numIn'; values: number[] }
  | {
      kind: 'dateCmp';
      op: '<' | '<=' | '>' | '>=' | '=';
      day: number;
      month: number;
      year: number;
    }
  | {
      kind: 'dateBetween';
      d1: [number, number, number];
      d2: [number, number, number];
    }
  | {
      kind: 'dateOrRange';
      before: [number, number, number];
      after: [number, number, number];
    }
  | { kind: 'bool'; value: boolean };

export interface AccessQbeColumnSpec {
  field: string;
  table: string;
  total?: AccessTotalOp;
  sort: AccessSortOp;
  show: boolean;
  criteria: CriteriaRule | null;
  canonicalCriteria: string;
}

export interface AccessQueryItem {
  num: number;
  bullets: string[];
  usesTotals: boolean;
  columns: AccessQbeColumnSpec[];
  explanation: string;
}

export interface AccessVariant {
  id: string;
  profile: 'xii-real' | 'xii-uman';
  title: string;
  subtitle: string;
  maxPoints: number;
  db: AccessDatabase;
  partA: {
    dataType: string;
    acceptedFields: string[];
    explanation: string;
  }[];
  partBReal?: {
    prompt: string;
    options: string[];
    correct: string;
    explanation: string;
  };
  partBUman?: {
    prompt: string;
    fields: {
      field: string;
      correct: AccessIndexedValue;
      explanation: string;
    }[];
  };
  partC: {
    prompt: string;
    pairs: { left: string; correctRight: string }[];
    rightOptions: string[];
  };
  partDUman?: {
    prompt: string;
    options: string[];
    correctSet: string[];
    explanation: string;
  };
  queries: AccessQueryItem[];
}

export function calcGrade(score: number, maxScore: number): number {
  if (maxScore <= 0) return 1;
  const pct = (score / maxScore) * 100;
  if (pct >= 92) return 10;
  if (pct >= 80) return 9;
  if (pct >= 66) return 8;
  if (pct >= 52) return 7;
  if (pct >= 39) return 6;
  if (pct >= 28) return 5;
  if (pct >= 19) return 4;
  if (pct >= 11) return 3;
  if (pct >= 5) return 2;
  return 1;
}

export function normalizeCode(s: string): string {
  return s.replace(/\s+/g, '').trim();
}
