export type ProfileType = 'uman' | 'real';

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
