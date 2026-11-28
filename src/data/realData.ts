import type { CodeFillData, LogicTaskData, RealVariant } from '@/lib/types';

function makePr1(arr: string, n: number, inputSample: number[]): CodeFillData {
  const sumAnswer = inputSample.reduce((a, b) => a + b, 0);
  return {
    arrName: arr,
    n,
    inputSample,
    sumAnswer,
    blanks: [
      { id: 'size', accepted: [String(n), `${n + 1}`, '10', '100'], canonical: String(n), hint: `Dimensiunea: ${n}` },
      { id: 'varI', accepted: ['i'], canonical: 'i', hint: 'Contorul: i' },
      { id: 'varS', accepted: ['S'], canonical: 'S', hint: 'Suma: S' },
      { id: 'inc1', accepted: ['i++', '++i', 'i=i+1', 'i+=1'], canonical: 'i++', hint: 'i++' },
      { id: 'cinEl', accepted: [`${arr}[i]`], canonical: `${arr}[i]`, hint: `${arr}[i]` },
      { id: 'cond2', accepted: [`i<${n}`, `i<=${n - 1}`], canonical: `i<${n}`, hint: `i<${n}` },
      { id: 'inc3', accepted: ['i++', '++i', 'i=i+1', 'i+=1'], canonical: 'i++', hint: 'i++' },
      { id: 'sumAcc', accepted: ['S'], canonical: 'S', hint: 'S' },
      { id: 'coutS', accepted: ['S'], canonical: 'S', hint: 'S' },
    ],
  };
}

function buildTruthRows(exprKey: LogicTaskData['exprKey']): LogicTaskData['rows'] {
  const rows: LogicTaskData['rows'] = [];
  for (let m = 0; m < 8; m++) {
    const x1 = ((m >> 2) & 1) as 0 | 1;
    const x2 = ((m >> 1) & 1) as 0 | 1;
    const x3 = (m & 1) as 0 | 1;
    let c2: 0 | 1 = 0;
    let c3: 0 | 1 = 0;
    let c4: 0 | 1 = 0;
    if (exprKey === 'v1') {
      // Y = x1·¬x2 ∨ ¬(x1·x3)
      c2 = (1 - x2) as 0 | 1;
      c3 = (x1 & c2) as 0 | 1;
      c4 = (1 - (x1 & x3)) as 0 | 1;
    } else if (exprKey === 'v2') {
      // Y = ¬x1·x2 ∨ ¬(x2·x3)
      c2 = (1 - x1) as 0 | 1;
      c3 = (c2 & x2) as 0 | 1;
      c4 = (1 - (x2 & x3)) as 0 | 1;
    } else if (exprKey === 'v3') {
      // Y = x1·¬x3 ∨ ¬(x1·x2)
      c2 = (1 - x3) as 0 | 1;
      c3 = (x1 & c2) as 0 | 1;
      c4 = (1 - (x1 & x2)) as 0 | 1;
    } else if (exprKey === 'v4') {
      // Y = ¬x2·x3 ∨ ¬(x1∨x3)
      c2 = (1 - x2) as 0 | 1;
      c3 = (c2 & x3) as 0 | 1;
      c4 = (1 - (x1 | x3)) as 0 | 1;
    } else {
      // v5: Y = x2·¬x3 ∨ ¬(x1·x2)
      c2 = (1 - x3) as 0 | 1;
      c3 = (x2 & c2) as 0 | 1;
      c4 = (1 - (x1 & x2)) as 0 | 1;
    }
    const y = (c3 | c4) as 0 | 1;
    rows.push({ x1, x2, x3, c2, c3, c4, y });
  }
  return rows;
}

function evalCircuit(
  inputs: [0 | 1, 0 | 1, 0 | 1],
  g1: { sym: '1' | '&'; inv: boolean },
  g2: { sym: '1' | '&'; inv: boolean },
  g3: { sym: '1' | '&'; inv: boolean },
): [0 | 1, 0 | 1, 0 | 1] {
  const [x1, x2, x3] = inputs;
  const apply = (a: number, b: number, g: { sym: '1' | '&'; inv: boolean }): 0 | 1 => {
    const raw = g.sym === '1' ? (a | b) : (a & b);
    return (g.inv ? 1 - raw : raw) as 0 | 1;
  };
  const o1 = apply(x1, x2, g1);
  const nx3 = 1 - x3;
  const o2 = apply(x2, nx3, g2);
  const o3 = apply(o1, o2, g3);
  return [o1, o2, o3];
}

const ACCEPTED_8BIT_CODES = ['ascii', 'asciiextins', 'utf8', 'utf-8', 'ebcdic', 'ansi', 'iso-8859-1', 'windows-1252'];

export const REAL_VARIANTS: RealVariant[] = [
  {
    id: 'real-1',
    title: 'Varianta I (Teză model)',
    subtitle: '56 puncte cu autoverificare (fără desenul pe hârtie și problemele C++ 9–10)',
    item1: [
      { label: 'A', displayType: 'scalar', values: ['true'], category: 'simplu', baseType: 'bool', explanation: 'true este o singură valoare logică (simplu, bool).' },
      { label: 'B', displayType: 'scalar', values: ['Chișinău'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, celule de tip char).' },
      { label: 'C', displayType: 'vector', values: ['21.5', '19.0', '23.8', '18.2'], category: 'structurat', baseType: 'float', explanation: 'Tablou unidimensional (structurat, valori reale float).' },
      { label: 'D', displayType: 'matrix', values: [['8', '4', '2'], ['2', '4', '6']], category: 'structurat', baseType: 'int', explanation: 'Matrice 2×3 (structurat, valori întregi int).' },
    ],
    item2: [
      { label: 'A', codeLines: ['for (i=0; i<5; i++) v[i]=(i+1)*(i+1);'], expected: [1, 4, 9, 16, 25], explanation: 'Pătratele numerelor 1..5: 1, 4, 9, 16, 25.' },
      { label: 'B', codeLines: ['v[0]=1;', 'for (i=1; i<5; i++) v[i]=v[i-1]+i+1;'], expected: [1, 3, 6, 10, 15], explanation: 'v[1]=1+2=3, v[2]=3+3=6, v[3]=6+4=10, v[4]=10+5=15.' },
      { label: 'C', codeLines: ['for (i=0; i<5; i++)', '    if (i%2==1) v[i]=0;', '    else v[i]=i+1;'], expected: [1, 0, 3, 0, 5], explanation: 'Pe poziții impare (1, 3) se pune 0, iar pe pare (0, 2, 4) se pune i+1.' },
      { label: 'D', codeLines: ['for (i=0; i<5; i++) v[i]=8-2*i;'], expected: [8, 6, 4, 2, 0], explanation: '8-0=8, 8-2=6, 8-4=4, 8-6=2, 8-8=0.' },
    ],
    item3: {
      messagesCount: 56,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 6,
      bitsExplanation: '2⁵ = 32 < 56 ≤ 2⁶ = 64 ⇒ k = 6 biți.',
      width: 128,
      height: 64,
      levels: 64,
      kbAnswer: 6,
      kbExplanation: '64 = 2⁶ ⇒ 6 biți/pixel. V = 128×64×6 biți = 2⁷×2⁶×6 = 2¹³×6 biți = 6 KB.',
    },
    item4: [
      { binaryOctets: ['10000001', '01101100', '00001010', '11110011'], decimalOctets: [129, 108, 10, 243] },
      { binaryOctets: ['11000000', '10101000', '00000001', '00000001'], decimalOctets: [192, 168, 1, 1] },
      { binaryOctets: ['00001010', '00000000', '00000000', '00000001'], decimalOctets: [10, 0, 0, 1] },
    ],
    item5: {
      codeQuestion: 'Scrieți denumirea unui cod alfanumeric 8-pozițional utilizat pentru calculatoarele moderne:',
      acceptedCodes: ACCEPTED_8BIT_CODES,
      pairs: [
        { left: '(153,2)', leftBase: '8', correctRight: '(107,25)', correctBase: '10', explanation: '1·64 + 5·8 + 3 + 2·0,125 = 107,25.' },
        { left: '(124,75)', leftBase: '10', correctRight: '(174,6)', correctBase: '8', explanation: '124 = (174)₈, iar 0,75 = 6/8 ⇒ (174,6)₈.' },
        { left: '(5A,C)', leftBase: '16', correctRight: '(1011010,11)', correctBase: '2', explanation: '5=0101, A=1010, C=1100 ⇒ (1011010,11)₂.' },
      ],
      rightOptions: [
        { val: '(174,6)', base: '8' },
        { val: '(1011010,101)', base: '2' },
        { val: '(107,25)', base: '10' },
        { val: '(1011010,11)', base: '2' },
      ],
    },
    item6: {
      formulaDisplay: 'Y = x₁·¬x₂ ∨ ¬(x₁·x₃)',
      exprKey: 'v1',
      colHeaders: ['¬x₂', 'x₁·¬x₂', '¬(x₁·x₃)', 'Y'],
      rows: buildTruthRows('v1'),
      circuit: {
        inputs: [1, 0, 1],
        g1: { sym: '1', inv: false },
        g2: { sym: '&', inv: true },
        g3: { sym: '&', inv: false },
        expected: evalCircuit([1, 0, 1], { sym: '1', inv: false }, { sym: '&', inv: true }, { sym: '&', inv: false }),
        explanation: 'G1 (1∨0)=1; NOT(X₃=1)=0 ⇒ G2=¬(0∧0)=1; Y = 1∧1 = 1.',
      },
    },
    item7: makePr1('V', 5, [2, 4, 5, 6, 7]),
  },
  {
    id: 'real-2',
    title: 'Varianta II',
    subtitle: '56 puncte cu autoverificare (fără desenul pe hârtie și problemele C++ 9–10)',
    item1: [
      { label: 'A', displayType: 'scalar', values: ['false'], category: 'simplu', baseType: 'bool', explanation: 'false este valoare logică (simplu, bool).' },
      { label: 'B', displayType: 'scalar', values: ['Bălți'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, char).' },
      { label: 'C', displayType: 'vector', values: ['14.2', '16.5', '19.8', '12.0'], category: 'structurat', baseType: 'float', explanation: 'Vector real (structurat, float).' },
      { label: 'D', displayType: 'matrix', values: [['5', '9', '1'], ['7', '3', '4']], category: 'structurat', baseType: 'int', explanation: 'Matrice 2×3 (structurat, int).' },
    ],
    item2: [
      { label: 'A', codeLines: ['for (i=0; i<5; i++) v[i]=2*i+1;'], expected: [1, 3, 5, 7, 9], explanation: 'Numere impare consecutive: 1, 3, 5, 7, 9.' },
      { label: 'B', codeLines: ['v[0]=2;', 'for (i=1; i<5; i++) v[i]=v[i-1]+i;'], expected: [2, 3, 5, 8, 12], explanation: '2, 2+1=3, 3+2=5, 5+3=8, 8+4=12.' },
      { label: 'C', codeLines: ['for (i=0; i<5; i++)', '    if (i%2==0) v[i]=0;', '    else v[i]=i*2;'], expected: [0, 2, 0, 6, 0], explanation: 'Pe poziții pare: 0; pe impare: 1·2=2, 3·2=6.' },
      { label: 'D', codeLines: ['for (i=0; i<5; i++) v[i]=10-2*i;'], expected: [10, 8, 6, 4, 2], explanation: '10, 8, 6, 4, 2.' },
    ],
    item3: {
      messagesCount: 45,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 6,
      bitsExplanation: '2⁵ = 32 < 45 ≤ 2⁶ = 64 ⇒ k = 6 biți.',
      width: 256,
      height: 64,
      levels: 16,
      kbAnswer: 8,
      kbExplanation: '16 = 2⁴ ⇒ 4 biți/pixel. V = 2⁸×2⁶×2² = 2¹⁶ biți = 2¹³ B = 8 KB.',
    },
    item4: [
      { binaryOctets: ['10101100', '00010000', '00000101', '00001010'], decimalOctets: [172, 16, 5, 10] },
      { binaryOctets: ['11000000', '10101000', '00000000', '00011001'], decimalOctets: [192, 168, 0, 25] },
      { binaryOctets: ['01111111', '00000000', '00000000', '00000001'], decimalOctets: [127, 0, 0, 1] },
    ],
    item5: {
      codeQuestion: 'Scrieți denumirea unui cod alfanumeric 8-pozițional utilizat pentru calculatoarele moderne:',
      acceptedCodes: ACCEPTED_8BIT_CODES,
      pairs: [
        { left: '(145,4)', leftBase: '8', correctRight: '(101,5)', correctBase: '10', explanation: '1·64 + 4·8 + 5 + 4/8 = 101,5.' },
        { left: '(93,5)', leftBase: '10', correctRight: '(135,4)', correctBase: '8', explanation: '93 = 64+24+5 = (135)₈, 0,5 = 4/8 ⇒ (135,4)₈.' },
        { left: '(4B,8)', leftBase: '16', correctRight: '(1001011,1)', correctBase: '2', explanation: '4=0100, B=1011, 8=1000 ⇒ (1001011,1)₂.' },
      ],
      rightOptions: [
        { val: '(135,4)', base: '8' },
        { val: '(1001011,101)', base: '2' },
        { val: '(101,5)', base: '10' },
        { val: '(1001011,1)', base: '2' },
      ],
    },
    item6: {
      formulaDisplay: 'Y = ¬x₁·x₂ ∨ ¬(x₂·x₃)',
      exprKey: 'v2',
      colHeaders: ['¬x₁', '¬x₁·x₂', '¬(x₂·x₃)', 'Y'],
      rows: buildTruthRows('v2'),
      circuit: {
        inputs: [0, 1, 0],
        g1: { sym: '1', inv: false },
        g2: { sym: '&', inv: true },
        g3: { sym: '&', inv: false },
        expected: evalCircuit([0, 1, 0], { sym: '1', inv: false }, { sym: '&', inv: true }, { sym: '&', inv: false }),
        explanation: 'G1 (0∨1)=1; NOT(X₃=0)=1 ⇒ G2=¬(1∧1)=0; Y = 1∧0 = 0.',
      },
    },
    item7: makePr1('A', 6, [1, 3, 5, 2, 4, 5]),
  },
  {
    id: 'real-3',
    title: 'Varianta III',
    subtitle: '56 puncte cu autoverificare (fără desenul pe hârtie și problemele C++ 9–10)',
    item1: [
      { label: 'A', displayType: 'scalar', values: ['true'], category: 'simplu', baseType: 'bool', explanation: 'true este logic (simplu, bool).' },
      { label: 'B', displayType: 'scalar', values: ['Orhei'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, char).' },
      { label: 'C', displayType: 'vector', values: ['9.5', '11.2', '8.75', '10.0'], category: 'structurat', baseType: 'float', explanation: 'Vector real (structurat, float).' },
      { label: 'D', displayType: 'matrix', values: [['12', '6', '4'], ['8', '10', '2']], category: 'structurat', baseType: 'int', explanation: 'Matrice 2×3 (structurat, int).' },
    ],
    item2: [
      { label: 'A', codeLines: ['for (i=0; i<5; i++) v[i]=i*i+2;'], expected: [2, 3, 6, 11, 18], explanation: '0+2=2, 1+2=3, 4+2=6, 9+2=11, 16+2=18.' },
      { label: 'B', codeLines: ['v[0]=3;', 'for (i=1; i<5; i++) v[i]=v[i-1]+2*i;'], expected: [3, 5, 9, 15, 23], explanation: '3, 3+2=5, 5+4=9, 9+6=15, 15+8=23.' },
      { label: 'C', codeLines: ['for (i=0; i<5; i++)', '    if (i%2==1) v[i]=i;', '    else v[i]=10;'], expected: [10, 1, 10, 3, 10], explanation: 'Poziții pare: 10; impare: i (1 și 3).' },
      { label: 'D', codeLines: ['for (i=0; i<5; i++) v[i]=12-3*i;'], expected: [12, 9, 6, 3, 0], explanation: '12, 9, 6, 3, 0.' },
    ],
    item3: {
      messagesCount: 70,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 7,
      bitsExplanation: '2⁶ = 64 < 70 ≤ 2⁷ = 128 ⇒ k = 7 biți.',
      width: 256,
      height: 128,
      levels: 32,
      kbAnswer: 20,
      kbExplanation: '32 = 2⁵ ⇒ 5 biți/pixel. V = 2⁸×2⁷×5 = 2¹⁵×5 biți = 2¹²×5 B = 4×5 = 20 KB.',
    },
    item4: [
      { binaryOctets: ['10010110', '00110010', '00000100', '11001000'], decimalOctets: [150, 50, 4, 200] },
      { binaryOctets: ['11000000', '10101000', '00000010', '00001111'], decimalOctets: [192, 168, 2, 15] },
      { binaryOctets: ['00001010', '00000001', '00000000', '00000101'], decimalOctets: [10, 1, 0, 5] },
    ],
    item5: {
      codeQuestion: 'Scrieți denumirea unui cod alfanumeric 8-pozițional utilizat pentru calculatoarele moderne:',
      acceptedCodes: ACCEPTED_8BIT_CODES,
      pairs: [
        { left: '(132,6)', leftBase: '8', correctRight: '(90,75)', correctBase: '10', explanation: '64 + 24 + 2 + 6/8 = 90,75.' },
        { left: '(109,25)', leftBase: '10', correctRight: '(155,2)', correctBase: '8', explanation: '109 = (155)₈, 0,25 = 2/8 ⇒ (155,2)₈.' },
        { left: '(6C,4)', leftBase: '16', correctRight: '(1101100,01)', correctBase: '2', explanation: '6=0110, C=1100, 4=0100 ⇒ (1101100,01)₂.' },
      ],
      rightOptions: [
        { val: '(155,2)', base: '8' },
        { val: '(1101100,1)', base: '2' },
        { val: '(90,75)', base: '10' },
        { val: '(1101100,01)', base: '2' },
      ],
    },
    item6: {
      formulaDisplay: 'Y = x₁·¬x₃ ∨ ¬(x₁·x₂)',
      exprKey: 'v3',
      colHeaders: ['¬x₃', 'x₁·¬x₃', '¬(x₁·x₂)', 'Y'],
      rows: buildTruthRows('v3'),
      circuit: {
        inputs: [1, 1, 0],
        g1: { sym: '&', inv: true },
        g2: { sym: '1', inv: false },
        g3: { sym: '1', inv: false },
        expected: evalCircuit([1, 1, 0], { sym: '&', inv: true }, { sym: '1', inv: false }, { sym: '1', inv: false }),
        explanation: 'G1=¬(1∧1)=0; NOT(X₃=0)=1 ⇒ G2=(1∨1)=1; Y = 0∨1 = 1.',
      },
    },
    item7: makePr1('B', 4, [5, 3, 8, 4]),
  },
  {
    id: 'real-4',
    title: 'Varianta IV',
    subtitle: '56 puncte cu autoverificare (fără desenul pe hârtie și problemele C++ 9–10)',
    item1: [
      { label: 'A', displayType: 'scalar', values: ['false'], category: 'simplu', baseType: 'bool', explanation: 'false este logic (simplu, bool).' },
      { label: 'B', displayType: 'scalar', values: ['Cahul'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, char).' },
      { label: 'C', displayType: 'vector', values: ['3.14', '2.71', '1.41', '0.50'], category: 'structurat', baseType: 'float', explanation: 'Vector real (structurat, float).' },
      { label: 'D', displayType: 'matrix', values: [['1', '0', '5'], ['9', '4', '7']], category: 'structurat', baseType: 'int', explanation: 'Matrice 2×3 (structurat, int).' },
    ],
    item2: [
      { label: 'A', codeLines: ['for (i=0; i<5; i++) v[i]=3*i+2;'], expected: [2, 5, 8, 11, 14], explanation: '2, 5, 8, 11, 14.' },
      { label: 'B', codeLines: ['v[0]=1;', 'for (i=1; i<5; i++) v[i]=v[i-1]*2;'], expected: [1, 2, 4, 8, 16], explanation: 'Puterile lui 2: 1, 2, 4, 8, 16.' },
      { label: 'C', codeLines: ['for (i=0; i<5; i++)', '    if (i%2==0) v[i]=i+2;', '    else v[i]=1;'], expected: [2, 1, 4, 1, 6], explanation: 'Poziții pare: i+2 (2, 4, 6); impare: 1.' },
      { label: 'D', codeLines: ['for (i=0; i<5; i++) v[i]=15-3*i;'], expected: [15, 12, 9, 6, 3], explanation: '15, 12, 9, 6, 3.' },
    ],
    item3: {
      messagesCount: 100,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 7,
      bitsExplanation: '2⁶ = 64 < 100 ≤ 2⁷ = 128 ⇒ k = 7 biți.',
      width: 128,
      height: 128,
      levels: 256,
      kbAnswer: 16,
      kbExplanation: '256 = 2⁸ ⇒ 8 biți = 1 B/pixel. V = 2⁷×2⁷ B = 2¹⁴ B = 16 KB.',
    },
    item4: [
      { binaryOctets: ['10110100', '00001111', '01000000', '10000001'], decimalOctets: [180, 15, 64, 129] },
      { binaryOctets: ['11000000', '10101000', '00001010', '00000010'], decimalOctets: [192, 168, 10, 2] },
      { binaryOctets: ['00001010', '00000000', '00000011', '00000111'], decimalOctets: [10, 0, 3, 7] },
    ],
    item5: {
      codeQuestion: 'Scrieți denumirea unui cod alfanumeric 8-pozițional utilizat pentru calculatoarele moderne:',
      acceptedCodes: ACCEPTED_8BIT_CODES,
      pairs: [
        { left: '(164,2)', leftBase: '8', correctRight: '(116,25)', correctBase: '10', explanation: '64 + 48 + 4 + 2/8 = 116,25.' },
        { left: '(86,5)', leftBase: '10', correctRight: '(126,4)', correctBase: '8', explanation: '86 = (126)₈, 0,5 = 4/8 ⇒ (126,4)₈.' },
        { left: '(3D,C)', leftBase: '16', correctRight: '(111101,11)', correctBase: '2', explanation: '3=0011, D=1101, C=1100 ⇒ (111101,11)₂.' },
      ],
      rightOptions: [
        { val: '(126,4)', base: '8' },
        { val: '(111101,101)', base: '2' },
        { val: '(116,25)', base: '10' },
        { val: '(111101,11)', base: '2' },
      ],
    },
    item6: {
      formulaDisplay: 'Y = ¬x₂·x₃ ∨ ¬(x₁∨x₃)',
      exprKey: 'v4',
      colHeaders: ['¬x₂', '¬x₂·x₃', '¬(x₁∨x₃)', 'Y'],
      rows: buildTruthRows('v4'),
      circuit: {
        inputs: [0, 1, 1],
        g1: { sym: '1', inv: true },
        g2: { sym: '&', inv: false },
        g3: { sym: '1', inv: false },
        expected: evalCircuit([0, 1, 1], { sym: '1', inv: true }, { sym: '&', inv: false }, { sym: '1', inv: false }),
        explanation: 'G1=¬(0∨1)=0; NOT(X₃=1)=0 ⇒ G2=(1∧0)=0; Y = 0∨0 = 0.',
      },
    },
    item7: makePr1('X', 5, [4, 1, 6, 3, 8]),
  },
  {
    id: 'real-5',
    title: 'Varianta V',
    subtitle: '56 puncte cu autoverificare (fără desenul pe hârtie și problemele C++ 9–10)',
    item1: [
      { label: 'A', displayType: 'scalar', values: ['true'], category: 'simplu', baseType: 'bool', explanation: 'true este logic (simplu, bool).' },
      { label: 'B', displayType: 'scalar', values: ['Soroca'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, char).' },
      { label: 'C', displayType: 'vector', values: ['10.5', '12.8', '15.0', '11.4'], category: 'structurat', baseType: 'float', explanation: 'Vector real (structurat, float).' },
      { label: 'D', displayType: 'matrix', values: [['3', '6', '9'], ['2', '4', '8']], category: 'structurat', baseType: 'int', explanation: 'Matrice 2×3 (structurat, int).' },
    ],
    item2: [
      { label: 'A', codeLines: ['for (i=0; i<5; i++) v[i]=(i+2)*2;'], expected: [4, 6, 8, 10, 12], explanation: '4, 6, 8, 10, 12.' },
      { label: 'B', codeLines: ['v[0]=5;', 'for (i=1; i<5; i++) v[i]=v[i-1]+3;'], expected: [5, 8, 11, 14, 17], explanation: 'Progresie aritmetică cu rația 3: 5, 8, 11, 14, 17.' },
      { label: 'C', codeLines: ['for (i=0; i<5; i++)', '    if (i%2==1) v[i]=5;', '    else v[i]=i*2;'], expected: [0, 5, 4, 5, 8], explanation: 'Poziții impare: 5; pare: 0, 4, 8.' },
      { label: 'D', codeLines: ['for (i=0; i<5; i++) v[i]=9-2*i;'], expected: [9, 7, 5, 3, 1], explanation: '9, 7, 5, 3, 1.' },
    ],
    item3: {
      messagesCount: 30,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 5,
      bitsExplanation: '2⁴ = 16 < 30 ≤ 2⁵ = 32 ⇒ k = 5 biți.',
      width: 256,
      height: 256,
      levels: 8,
      kbAnswer: 24,
      kbExplanation: '8 = 2³ ⇒ 3 biți/pixel. V = 2⁸×2⁸×3 = 2¹⁶×3 biți = 2¹³×3 B = 8×3 = 24 KB.',
    },
    item4: [
      { binaryOctets: ['11010010', '00100001', '00001100', '00111111'], decimalOctets: [210, 33, 12, 63] },
      { binaryOctets: ['11000000', '10101000', '00000101', '00001010'], decimalOctets: [192, 168, 5, 10] },
      { binaryOctets: ['00001010', '00000010', '00000001', '00000011'], decimalOctets: [10, 2, 1, 3] },
    ],
    item5: {
      codeQuestion: 'Scrieți denumirea unui cod alfanumeric 8-pozițional utilizat pentru calculatoarele moderne:',
      acceptedCodes: ACCEPTED_8BIT_CODES,
      pairs: [
        { left: '(127,4)', leftBase: '8', correctRight: '(87,5)', correctBase: '10', explanation: '64 + 16 + 7 + 4/8 = 87,5.' },
        { left: '(115,75)', leftBase: '10', correctRight: '(163,6)', correctBase: '8', explanation: '115 = (163)₈, 0,75 = 6/8 ⇒ (163,6)₈.' },
        { left: '(7E,8)', leftBase: '16', correctRight: '(1111110,1)', correctBase: '2', explanation: '7=0111, E=1110, 8=1000 ⇒ (1111110,1)₂.' },
      ],
      rightOptions: [
        { val: '(163,6)', base: '8' },
        { val: '(1111110,11)', base: '2' },
        { val: '(87,5)', base: '10' },
        { val: '(1111110,1)', base: '2' },
      ],
    },
    item6: {
      formulaDisplay: 'Y = x₂·¬x₃ ∨ ¬(x₁·x₂)',
      exprKey: 'v5',
      colHeaders: ['¬x₃', 'x₂·¬x₃', '¬(x₁·x₂)', 'Y'],
      rows: buildTruthRows('v5'),
      circuit: {
        inputs: [1, 0, 0],
        g1: { sym: '1', inv: false },
        g2: { sym: '&', inv: true },
        g3: { sym: '&', inv: true },
        expected: evalCircuit([1, 0, 0], { sym: '1', inv: false }, { sym: '&', inv: true }, { sym: '&', inv: true }),
        explanation: 'G1=(1∨0)=1; NOT(X₃=0)=1 ⇒ G2=¬(0∧1)=1; Y = ¬(1∧1) = 0.',
      },
    },
    item7: makePr1('M', 5, [3, 7, 2, 5, 6]),
  },
];

/** Generator aleatoriu pentru antrenament nelimitat (Profil Real) */
export function generateRandomRealVariant(): RealVariant {
  const randInt = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const base = pick(REAL_VARIANTS);

  const msgN = randInt(18, 120);
  const bits = Math.ceil(Math.log2(msgN));
  const imgCombos = [
    { w: 128, h: 64, l: 64, kb: 6 },
    { w: 256, h: 64, l: 16, kb: 8 },
    { w: 256, h: 128, l: 32, kb: 20 },
    { w: 128, h: 128, l: 256, kb: 16 },
    { w: 256, h: 256, l: 8, kb: 24 },
  ];
  const img = pick(imgCombos);
  const bpp = Math.log2(img.l);

  const makeIp = () => {
    const octs = [randInt(10, 223), randInt(0, 255), randInt(0, 128), randInt(1, 254)];
    return {
      binaryOctets: octs.map((o) => o.toString(2).padStart(8, '0')),
      decimalOctets: octs,
    };
  };

  const cInputs: [0 | 1, 0 | 1, 0 | 1] = [pick([0, 1]), pick([0, 1]), pick([0, 1])];
  const g1 = { sym: pick(['1', '&'] as const), inv: pick([true, false]) };
  const g2 = { sym: pick(['1', '&'] as const), inv: pick([true, false]) };
  const g3 = { sym: pick(['1', '&'] as const), inv: pick([true, false]) };
  const exp = evalCircuit(cInputs, g1, g2, g3);

  const arrName = pick(['V', 'A', 'B', 'X', 'M']);
  const prN = pick([4, 5, 6]);
  const sample = Array.from({ length: prN }, () => randInt(1, 9));

  const aMult = randInt(2, 4);
  const aAdd = randInt(1, 3);
  const dStart = randInt(10, 16);
  const dStep = pick([2, 3]);

  return {
    ...base,
    id: `real-rand-${Date.now()}`,
    title: 'Test generat aleatoriu (Real)',
    subtitle: 'Valori noi generate automat pentru antrenament nelimitat',
    item2: [
      { label: 'A', codeLines: [`for (i=0; i<5; i++) v[i]=${aMult}*i+${aAdd};`], expected: [0, 1, 2, 3, 4].map((i) => aMult * i + aAdd), explanation: `Se substituie i=0..4 în ${aMult}*i+${aAdd}.` },
      base.item2[1],
      base.item2[2],
      { label: 'D', codeLines: [`for (i=0; i<5; i++) v[i]=${dStart}-${dStep}*i;`], expected: [0, 1, 2, 3, 4].map((i) => dStart - dStep * i), explanation: `Se scade pasul ${dStep} pornind de la ${dStart}.` },
    ],
    item3: {
      messagesCount: msgN,
      messagesLabel: 'browsere diferite',
      bitsAnswer: bits,
      bitsExplanation: `2^${bits - 1} = ${2 ** (bits - 1)} < ${msgN} ≤ 2^${bits} = ${2 ** bits} ⇒ k = ${bits} biți.`,
      width: img.w,
      height: img.h,
      levels: img.l,
      kbAnswer: img.kb,
      kbExplanation: `${img.l} = 2^${bpp} ⇒ ${bpp} biți/pixel. V = (${img.w}×${img.h}×${bpp}) / (8×1024) = ${img.kb} KB.`,
    },
    item4: [makeIp(), makeIp(), makeIp()],
    item6: {
      ...base.item6,
      circuit: {
        inputs: cInputs,
        g1,
        g2,
        g3,
        expected: exp,
        explanation: `G1=${exp[0]}, NOT(X₃)=${1 - cInputs[2]} ⇒ G2=${exp[1]}, ieșirea finală Y=${exp[2]}.`,
      },
    },
    item7: makePr1(arrName, prN, sample),
  };
}
