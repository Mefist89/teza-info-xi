import type { CodeFillData, UmanVariant } from '@/lib/types';

function makePr1(arr: string, n: number, inputSample: number[]): CodeFillData {
  const sumAnswer = inputSample.reduce((a, b) => a + b, 0);
  return {
    arrName: arr,
    n,
    inputSample,
    sumAnswer,
    blanks: [
      { id: 'size', accepted: [String(n), `${n + 1}`, '10', '100'], canonical: String(n), hint: `Dimensiunea vectorului (ex: ${n})` },
      { id: 'varI', accepted: ['i'], canonical: 'i', hint: 'Contorul buclei: i' },
      { id: 'varS', accepted: ['S'], canonical: 'S', hint: 'Variabila pentru sumă: S' },
      { id: 'inc1', accepted: ['i++', '++i', 'i=i+1', 'i+=1'], canonical: 'i++', hint: 'Incrementarea: i++' },
      { id: 'cinEl', accepted: [`${arr}[i]`], canonical: `${arr}[i]`, hint: `Elementul citit: ${arr}[i]` },
      { id: 'cond2', accepted: [`i<${n}`, `i<=${n - 1}`], canonical: `i<${n}`, hint: `Condiția buclei: i<${n}` },
      { id: 'inc3', accepted: ['i++', '++i', 'i=i+1', 'i+=1'], canonical: 'i++', hint: 'Incrementarea: i++' },
      { id: 'sumAcc', accepted: ['S'], canonical: 'S', hint: 'Acumulatorul sumei: S' },
      { id: 'coutS', accepted: ['S'], canonical: 'S', hint: 'Variabila afișată: S' },
    ],
  };
}

export const UMAN_VARIANTS: UmanVariant[] = [
  {
    id: 'uman-1',
    title: 'Varianta I (Teză model)',
    subtitle: '48 puncte teoretice și trasare cod (fără problemele de elaborare C++)',
    item1: [
      { label: 'a', displayType: 'scalar', values: ['138'], category: 'simplu', baseType: 'int', explanation: '138 este o singură valoare numerică întreagă (tip simplu: int).' },
      { label: 'b', displayType: 'scalar', values: ['true'], category: 'simplu', baseType: 'bool', explanation: 'true este o constantă logică (tip simplu: bool).' },
      { label: 'c', displayType: 'scalar', values: ['3.14'], category: 'simplu', baseType: 'float', explanation: '3.14 este un număr real cu virgulă (tip simplu: float).' },
      { label: 'd', displayType: 'scalar', values: ["'B'"], category: 'simplu', baseType: 'char', explanation: "'B' este un singur caracter între apostrofuri (tip simplu: char)." },
      { label: 'e', displayType: 'scalar', values: ['Clasa a 11-a'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (string) — tip structurat format din date simple char.' },
      { label: 'f', displayType: 'vector', values: ['3.15', '2.14', '4.74', '4.4'], category: 'structurat', baseType: 'float', explanation: 'Tablou unidimensional (vector) — tip structurat cu elemente reale (float).' },
      { label: 'g', displayType: 'vector', values: ['12', '6', '231', '5'], category: 'structurat', baseType: 'int', explanation: 'Tablou unidimensional (vector) — tip structurat cu elemente întregi (int).' },
      { label: 'h', displayType: 'matrix', values: [['6', '8', '4', '6'], ['4', '5', '6', '8'], ['2', '4', '5', '6']], category: 'structurat', baseType: 'int', explanation: 'Tablou bidimensional (matrice 3×4) — tip structurat cu elemente întregi (int).' },
    ],
    item2: [
      { code: 'float a[20];', answer: 20, explanation: 'Tablou unidimensional cu 20 de componente.' },
      { code: 'int b[7];', answer: 7, explanation: 'Tablou unidimensional cu 7 componente.' },
      { code: 'bool c[5];', answer: 5, explanation: 'Tablou unidimensional cu 5 componente.' },
      { code: 'char m[4][5];', answer: 20, explanation: 'Tablou bidimensional cu 4 × 5 = 20 componente.' },
    ],
    item3: [
      { codeLines: ['s="sala"; s=s+"ta";', 'cout<<s;'], answer: 'salata', explanation: 'Concatenarea șirurilor "sala" + "ta" produce "salata".' },
      { codeLines: ['s="tabara";', 'cout<<s[0]<<s[2]<<s[s.length()-1];'], answer: 'tba', explanation: 's[0]=\'t\', s[2]=\'b\', s[5]=\'a\' ⇒ "tba".' },
      { codeLines: ['s="abc";', 'for (i=2; i>=0; i--) cout<<s[i];'], answer: 'cba', explanation: 'Parcurgere inversă: s[2]=\'c\', s[1]=\'b\', s[0]=\'a\' ⇒ "cba".' },
      { codeLines: ['s="ananas"; k=0;', 'for (i=0; i<s.length(); i++)', "    if (s[i]=='a') k++;", 'cout<<k<<endl;'], answer: '3', explanation: 'Litera \'a\' apare de 3 ori în "ananas".' },
    ],
    item4: {
      messagesCount: 12,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 4,
      bitsExplanation: 'Formula: 2^k ≥ N. Cum 2³ = 8 < 12 ≤ 2⁴ = 16, rezultă k = 4 biți.',
      width: 512,
      height: 512,
      levels: 16,
      kbAnswer: 128,
      kbExplanation: '16 = 2⁴ ⇒ 4 biți/pixel. V = 512×512×4 biți = 2⁹×2⁹×2² = 2²⁰ biți = 2¹⁷ B = 2⁷ KB = 128 KB.',
    },
    item5: [
      { prompt: '1010', baseFrom: 2, baseTo: 10, answer: '10', explanation: '1·8 + 0·4 + 1·2 + 0·1 = 10.' },
      { prompt: '111', baseFrom: 2, baseTo: 10, answer: '7', explanation: '1·4 + 1·2 + 1·1 = 7.' },
      { prompt: '1101', baseFrom: 2, baseTo: 10, answer: '13', explanation: '1·8 + 1·4 + 0·2 + 1·1 = 13.' },
    ],
    item6: [
      { prompt: '114', baseFrom: 10, baseTo: 2, answer: '1110010', explanation: '114 = 64 + 32 + 16 + 2 = (1110010)₂.' },
      { prompt: '121', baseFrom: 10, baseTo: 2, answer: '1111001', explanation: '121 = 64 + 32 + 16 + 8 + 1 = (1111001)₂.' },
      { prompt: '128', baseFrom: 10, baseTo: 2, answer: '10000000', explanation: '128 = 2⁷ = (10000000)₂.' },
    ],
    item7: makePr1('V', 5, [2, 4, 5, 6, 7]),
  },
  {
    id: 'uman-2',
    title: 'Varianta II',
    subtitle: '48 puncte teoretice și trasare cod (fără problemele de elaborare C++)',
    item1: [
      { label: 'a', displayType: 'scalar', values: ['245'], category: 'simplu', baseType: 'int', explanation: '245 este un număr întreg (tip simplu: int).' },
      { label: 'b', displayType: 'scalar', values: ['false'], category: 'simplu', baseType: 'bool', explanation: 'false este o valoare logică (tip simplu: bool).' },
      { label: 'c', displayType: 'scalar', values: ['7.25'], category: 'simplu', baseType: 'float', explanation: '7.25 este un număr real (tip simplu: float).' },
      { label: 'd', displayType: 'scalar', values: ["'M'"], category: 'simplu', baseType: 'char', explanation: "'M' este un caracter (tip simplu: char)." },
      { label: 'e', displayType: 'scalar', values: ['Informatica'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (string) — tip structurat format din char.' },
      { label: 'f', displayType: 'vector', values: ['1.5', '3.25', '6.8', '9.1'], category: 'structurat', baseType: 'float', explanation: 'Vector de numere reale (tip structurat, componente float).' },
      { label: 'g', displayType: 'vector', values: ['15', '8', '104', '3'], category: 'structurat', baseType: 'int', explanation: 'Vector de numere întregi (tip structurat, componente int).' },
      { label: 'h', displayType: 'matrix', values: [['3', '7', '5', '2'], ['9', '1', '4', '6'], ['8', '2', '3', '5']], category: 'structurat', baseType: 'int', explanation: 'Matrice 3×4 de numere întregi (tip structurat, componente int).' },
    ],
    item2: [
      { code: 'float x[15];', answer: 15, explanation: 'Vector cu 15 componente.' },
      { code: 'int y[9];', answer: 9, explanation: 'Vector cu 9 componente.' },
      { code: 'bool f[8];', answer: 8, explanation: 'Vector cu 8 componente.' },
      { code: 'char t[3][6];', answer: 18, explanation: 'Matrice cu 3 × 6 = 18 componente.' },
    ],
    item3: [
      { codeLines: ['s="masi"; s=s+"na";', 'cout<<s;'], answer: 'masina', explanation: '"masi" + "na" = "masina".' },
      { codeLines: ['s="soarele";', 'cout<<s[0]<<s[3]<<s[s.length()-1];'], answer: 'sre', explanation: 's[0]=\'s\', s[3]=\'r\', s[6]=\'e\' ⇒ "sre".' },
      { codeLines: ['s="xyz";', 'for (i=2; i>=0; i--) cout<<s[i];'], answer: 'zyx', explanation: 'Parcurgere inversă ⇒ "zyx".' },
      { codeLines: ['s="banana"; k=0;', 'for (i=0; i<s.length(); i++)', "    if (s[i]=='a') k++;", 'cout<<k<<endl;'], answer: '3', explanation: 'Litera \'a\' apare de 3 ori în "banana".' },
    ],
    item4: {
      messagesCount: 25,
      messagesLabel: 'aplicații diferite',
      bitsAnswer: 5,
      bitsExplanation: '2⁴ = 16 < 25 ≤ 2⁵ = 32 ⇒ k = 5 biți.',
      width: 256,
      height: 256,
      levels: 16,
      kbAnswer: 32,
      kbExplanation: '16 = 2⁴ ⇒ 4 biți/pixel. V = 2⁸×2⁸×2² = 2¹⁸ biți = 2¹⁵ B = 2⁵ KB = 32 KB.',
    },
    item5: [
      { prompt: '1100', baseFrom: 2, baseTo: 10, answer: '12', explanation: '8 + 4 = 12.' },
      { prompt: '101', baseFrom: 2, baseTo: 10, answer: '5', explanation: '4 + 1 = 5.' },
      { prompt: '1011', baseFrom: 2, baseTo: 10, answer: '11', explanation: '8 + 2 + 1 = 11.' },
    ],
    item6: [
      { prompt: '98', baseFrom: 10, baseTo: 2, answer: '1100010', explanation: '98 = 64 + 32 + 2 = (1100010)₂.' },
      { prompt: '105', baseFrom: 10, baseTo: 2, answer: '1101001', explanation: '105 = 64 + 32 + 8 + 1 = (1101001)₂.' },
      { prompt: '64', baseFrom: 10, baseTo: 2, answer: '1000000', explanation: '64 = 2⁶ = (1000000)₂.' },
    ],
    item7: makePr1('A', 6, [1, 3, 4, 5, 2, 5]),
  },
  {
    id: 'uman-3',
    title: 'Varianta III',
    subtitle: '48 puncte teoretice și trasare cod (fără problemele de elaborare C++)',
    item1: [
      { label: 'a', displayType: 'scalar', values: ['512'], category: 'simplu', baseType: 'int', explanation: '512 este întreg (simplu: int).' },
      { label: 'b', displayType: 'scalar', values: ['false'], category: 'simplu', baseType: 'bool', explanation: 'false este logic (simplu: bool).' },
      { label: 'c', displayType: 'scalar', values: ['9.81'], category: 'simplu', baseType: 'float', explanation: '9.81 este real (simplu: float).' },
      { label: 'd', displayType: 'scalar', values: ["'K'"], category: 'simplu', baseType: 'char', explanation: "'K' este caracter (simplu: char)." },
      { label: 'e', displayType: 'scalar', values: ['Liceul Teoretic'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, comp. char).' },
      { label: 'f', displayType: 'vector', values: ['2.5', '4.1', '7.35', '8.9'], category: 'structurat', baseType: 'float', explanation: 'Vector real (structurat, comp. float).' },
      { label: 'g', displayType: 'vector', values: ['24', '9', '140', '7'], category: 'structurat', baseType: 'int', explanation: 'Vector întreg (structurat, comp. int).' },
      { label: 'h', displayType: 'matrix', values: [['1', '5', '9', '3'], ['2', '6', '4', '8'], ['7', '3', '5', '1']], category: 'structurat', baseType: 'int', explanation: 'Matrice 3×4 (structurat, comp. int).' },
    ],
    item2: [
      { code: 'float a[12];', answer: 12, explanation: '12 componente.' },
      { code: 'int b[10];', answer: 10, explanation: '10 componente.' },
      { code: 'bool c[6];', answer: 6, explanation: '6 componente.' },
      { code: 'char m[5][6];', answer: 30, explanation: '5 × 6 = 30 componente.' },
    ],
    item3: [
      { codeLines: ['s="car"; s=s+"te";', 'cout<<s;'], answer: 'carte', explanation: '"car" + "te" = "carte".' },
      { codeLines: ['s="padure";', 'cout<<s[0]<<s[2]<<s[s.length()-1];'], answer: 'pde', explanation: 's[0]=\'p\', s[2]=\'d\', s[5]=\'e\' ⇒ "pde".' },
      { codeLines: ['s="123";', 'for (i=2; i>=0; i--) cout<<s[i];'], answer: '321', explanation: 'Parcurgere inversă ⇒ "321".' },
      { codeLines: ['s="eleve"; k=0;', 'for (i=0; i<s.length(); i++)', "    if (s[i]=='e') k++;", 'cout<<k<<endl;'], answer: '3', explanation: 'Litera \'e\' apare de 3 ori în "eleve".' },
    ],
    item4: {
      messagesCount: 20,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 5,
      bitsExplanation: '2⁴ = 16 < 20 ≤ 2⁵ = 32 ⇒ k = 5 biți.',
      width: 512,
      height: 256,
      levels: 16,
      kbAnswer: 64,
      kbExplanation: '16 = 2⁴ ⇒ 4 biți/pixel. V = 2⁹×2⁸×2² = 2¹⁹ biți = 2¹⁶ B = 2⁶ KB = 64 KB.',
    },
    item5: [
      { prompt: '1001', baseFrom: 2, baseTo: 10, answer: '9', explanation: '8 + 1 = 9.' },
      { prompt: '110', baseFrom: 2, baseTo: 10, answer: '6', explanation: '4 + 2 = 6.' },
      { prompt: '1110', baseFrom: 2, baseTo: 10, answer: '14', explanation: '8 + 4 + 2 = 14.' },
    ],
    item6: [
      { prompt: '75', baseFrom: 10, baseTo: 2, answer: '1001011', explanation: '75 = 64 + 8 + 2 + 1 = (1001011)₂.' },
      { prompt: '89', baseFrom: 10, baseTo: 2, answer: '1011001', explanation: '89 = 64 + 16 + 8 + 1 = (1011001)₂.' },
      { prompt: '96', baseFrom: 10, baseTo: 2, answer: '1100000', explanation: '96 = 64 + 32 = (1100000)₂.' },
    ],
    item7: makePr1('B', 4, [3, 5, 8, 4]),
  },
  {
    id: 'uman-4',
    title: 'Varianta IV',
    subtitle: '48 puncte teoretice și trasare cod (fără problemele de elaborare C++)',
    item1: [
      { label: 'a', displayType: 'scalar', values: ['76'], category: 'simplu', baseType: 'int', explanation: '76 este întreg (simplu: int).' },
      { label: 'b', displayType: 'scalar', values: ['true'], category: 'simplu', baseType: 'bool', explanation: 'true este logic (simplu: bool).' },
      { label: 'c', displayType: 'scalar', values: ['0.75'], category: 'simplu', baseType: 'float', explanation: '0.75 este real (simplu: float).' },
      { label: 'd', displayType: 'scalar', values: ["'R'"], category: 'simplu', baseType: 'char', explanation: "'R' este caracter (simplu: char)." },
      { label: 'e', displayType: 'scalar', values: ['Teza de iarna'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, comp. char).' },
      { label: 'f', displayType: 'vector', values: ['0.5', '1.75', '3.4', '5.2'], category: 'structurat', baseType: 'float', explanation: 'Vector real (structurat, comp. float).' },
      { label: 'g', displayType: 'vector', values: ['33', '14', '82', '9'], category: 'structurat', baseType: 'int', explanation: 'Vector întreg (structurat, comp. int).' },
      { label: 'h', displayType: 'matrix', values: [['2', '4', '6', '8'], ['1', '3', '5', '7'], ['9', '5', '3', '1']], category: 'structurat', baseType: 'int', explanation: 'Matrice 3×4 (structurat, comp. int).' },
    ],
    item2: [
      { code: 'float v[18];', answer: 18, explanation: '18 componente.' },
      { code: 'int k[11];', answer: 11, explanation: '11 componente.' },
      { code: 'bool p[4];', answer: 4, explanation: '4 componente.' },
      { code: 'char a[6][4];', answer: 24, explanation: '6 × 4 = 24 componente.' },
    ],
    item3: [
      { codeLines: ['s="sco"; s=s+"ala";', 'cout<<s;'], answer: 'scoala', explanation: '"sco" + "ala" = "scoala".' },
      { codeLines: ['s="vacanta";', 'cout<<s[0]<<s[2]<<s[s.length()-1];'], answer: 'vca', explanation: 's[0]=\'v\', s[2]=\'c\', s[6]=\'a\' ⇒ "vca".' },
      { codeLines: ['s="cod";', 'for (i=2; i>=0; i--) cout<<s[i];'], answer: 'doc', explanation: 'Parcurgere inversă ⇒ "doc".' },
      { codeLines: ['s="mamaia"; k=0;', 'for (i=0; i<s.length(); i++)', "    if (s[i]=='a') k++;", 'cout<<k<<endl;'], answer: '3', explanation: 'Litera \'a\' apare de 3 ori în "mamaia".' },
    ],
    item4: {
      messagesCount: 14,
      messagesLabel: 'browsere diferite',
      bitsAnswer: 4,
      bitsExplanation: '2³ = 8 < 14 ≤ 2⁴ = 16 ⇒ k = 4 biți.',
      width: 256,
      height: 256,
      levels: 256,
      kbAnswer: 64,
      kbExplanation: '256 = 2⁸ ⇒ 8 biți = 1 B/pixel. V = 2⁸×2⁸ B = 2¹⁶ B = 2⁶ KB = 64 KB.',
    },
    item5: [
      { prompt: '1011', baseFrom: 2, baseTo: 10, answer: '11', explanation: '8 + 2 + 1 = 11.' },
      { prompt: '100', baseFrom: 2, baseTo: 10, answer: '4', explanation: '4 = 4.' },
      { prompt: '1111', baseFrom: 2, baseTo: 10, answer: '15', explanation: '8 + 4 + 2 + 1 = 15.' },
    ],
    item6: [
      { prompt: '100', baseFrom: 10, baseTo: 2, answer: '1100100', explanation: '100 = 64 + 32 + 4 = (1100100)₂.' },
      { prompt: '117', baseFrom: 10, baseTo: 2, answer: '1110101', explanation: '117 = 64 + 32 + 16 + 4 + 1 = (1110101)₂.' },
      { prompt: '192', baseFrom: 10, baseTo: 2, answer: '11000000', explanation: '192 = 128 + 64 = (11000000)₂.' },
    ],
    item7: makePr1('X', 5, [3, 6, 2, 4, 5]),
  },
  {
    id: 'uman-5',
    title: 'Varianta V',
    subtitle: '48 puncte teoretice și trasare cod (fără problemele de elaborare C++)',
    item1: [
      { label: 'a', displayType: 'scalar', values: ['409'], category: 'simplu', baseType: 'int', explanation: '409 este întreg (simplu: int).' },
      { label: 'b', displayType: 'scalar', values: ['false'], category: 'simplu', baseType: 'bool', explanation: 'false este logic (simplu: bool).' },
      { label: 'c', displayType: 'scalar', values: ['5.62'], category: 'simplu', baseType: 'float', explanation: '5.62 este real (simplu: float).' },
      { label: 'd', displayType: 'scalar', values: ["'Z'"], category: 'simplu', baseType: 'char', explanation: "'Z' este caracter (simplu: char)." },
      { label: 'e', displayType: 'scalar', values: ['Sesiune de iarna'], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere (structurat, comp. char).' },
      { label: 'f', displayType: 'vector', values: ['4.2', '6.15', '1.8', '3.9'], category: 'structurat', baseType: 'float', explanation: 'Vector real (structurat, comp. float).' },
      { label: 'g', displayType: 'vector', values: ['18', '42', '7', '105'], category: 'structurat', baseType: 'int', explanation: 'Vector întreg (structurat, comp. int).' },
      { label: 'h', displayType: 'matrix', values: [['5', '2', '8', '1'], ['3', '9', '4', '6'], ['7', '1', '2', '8']], category: 'structurat', baseType: 'int', explanation: 'Matrice 3×4 (structurat, comp. int).' },
    ],
    item2: [
      { code: 'float p[25];', answer: 25, explanation: '25 componente.' },
      { code: 'int q[8];', answer: 8, explanation: '8 componente.' },
      { code: 'bool r[9];', answer: 9, explanation: '9 componente.' },
      { code: 'char s[4][7];', answer: 28, explanation: '4 × 7 = 28 componente.' },
    ],
    item3: [
      { codeLines: ['s="cai"; s=s+"et";', 'cout<<s;'], answer: 'caiet', explanation: '"cai" + "et" = "caiet".' },
      { codeLines: ['s="calator";', 'cout<<s[0]<<s[2]<<s[s.length()-1];'], answer: 'clr', explanation: 's[0]=\'c\', s[2]=\'l\', s[6]=\'r\' ⇒ "clr".' },
      { codeLines: ['s="nom";', 'for (i=2; i>=0; i--) cout<<s[i];'], answer: 'mon', explanation: 'Parcurgere inversă ⇒ "mon".' },
      { codeLines: ['s="acasa"; k=0;', 'for (i=0; i<s.length(); i++)', "    if (s[i]=='a') k++;", 'cout<<k<<endl;'], answer: '3', explanation: 'Litera \'a\' apare de 3 ori în "acasa".' },
    ],
    item4: {
      messagesCount: 30,
      messagesLabel: 'programe diferite',
      bitsAnswer: 5,
      bitsExplanation: '2⁴ = 16 < 30 ≤ 2⁵ = 32 ⇒ k = 5 biți.',
      width: 512,
      height: 512,
      levels: 4,
      kbAnswer: 64,
      kbExplanation: '4 = 2² ⇒ 2 biți/pixel. V = 2⁹×2⁹×2¹ = 2¹⁹ biți = 2¹⁶ B = 2⁶ KB = 64 KB.',
    },
    item5: [
      { prompt: '1110', baseFrom: 2, baseTo: 10, answer: '14', explanation: '8 + 4 + 2 = 14.' },
      { prompt: '101', baseFrom: 2, baseTo: 10, answer: '5', explanation: '4 + 1 = 5.' },
      { prompt: '1001', baseFrom: 2, baseTo: 10, answer: '9', explanation: '8 + 1 = 9.' },
    ],
    item6: [
      { prompt: '85', baseFrom: 10, baseTo: 2, answer: '1010101', explanation: '85 = 64 + 16 + 4 + 1 = (1010101)₂.' },
      { prompt: '110', baseFrom: 10, baseTo: 2, answer: '1101110', explanation: '110 = 64 + 32 + 8 + 4 + 2 = (1101110)₂.' },
      { prompt: '160', baseFrom: 10, baseTo: 2, answer: '10100000', explanation: '160 = 128 + 32 = (10100000)₂.' },
    ],
    item7: makePr1('M', 5, [1, 4, 6, 3, 8]),
  },
];

/** Generator aleatoriu pentru antrenament nelimitat (Profil Umanist) */
export function generateRandomUmanVariant(): UmanVariant {
  const randInt = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  const msgN = randInt(9, 60);
  const bits = Math.ceil(Math.log2(msgN));
  const imgCombos = [
    { w: 256, h: 256, l: 16, kb: 32 },
    { w: 512, h: 256, l: 16, kb: 64 },
    { w: 512, h: 512, l: 4, kb: 64 },
    { w: 512, h: 512, l: 16, kb: 128 },
    { w: 256, h: 256, l: 256, kb: 64 },
    { w: 128, h: 256, l: 16, kb: 16 },
  ];
  const img = pick(imgCombos);
  const bpp = Math.log2(img.l);

  const b1 = randInt(8, 15);
  const b2 = randInt(4, 7);
  const b3 = randInt(9, 15);

  const d1 = randInt(65, 125);
  const d2 = randInt(70, 127);
  const d3 = pick([64, 96, 128, 160, 192]);

  const concatPairs: [string, string][] = [['info', 'rmatica'], ['al', 'goritm'], ['ta', 'blou'], ['pro', 'gram'], ['va', 'canta']];
  const cp = pick(concatPairs);
  const idxWords = ['castel', 'planeta', 'monitor', 'tastatura', 'sistem'];
  const iw = pick(idxWords);
  const revWords = ['abc', 'cod', 'ram', 'bit', 'xml'];
  const rw = pick(revWords);
  const countWords: [string, string][] = [['ananas', 'a'], ['banana', 'a'], ['eleve', 'e'], ['acasa', 'a'], ['paralele', 'e']];
  const cw = pick(countWords);

  const arrName = pick(['V', 'A', 'B', 'X', 'T']);
  const prN = pick([4, 5, 6]);
  const sample = Array.from({ length: prN }, () => randInt(1, 9));

  const rA = randInt(8, 30);
  const rB = randInt(5, 15);
  const rC = randInt(4, 12);
  const rRows = randInt(3, 6);
  const rCols = randInt(4, 7);

  return {
    id: `uman-rand-${Date.now()}`,
    title: 'Test generat aleatoriu (Uman)',
    subtitle: 'Valori noi generate automat pentru antrenament nelimitat',
    item1: [
      { label: 'a', displayType: 'scalar', values: [String(randInt(50, 999))], category: 'simplu', baseType: 'int', explanation: 'Număr întreg — tip simplu (int).' },
      { label: 'b', displayType: 'scalar', values: [pick(['true', 'false'])], category: 'simplu', baseType: 'bool', explanation: 'Valoare logică — tip simplu (bool).' },
      { label: 'c', displayType: 'scalar', values: [`${randInt(1, 9)}.${randInt(11, 99)}`], category: 'simplu', baseType: 'float', explanation: 'Număr real — tip simplu (float).' },
      { label: 'd', displayType: 'scalar', values: [`'${pick(['A', 'C', 'D', 'F', 'P', 'T'])}'`], category: 'simplu', baseType: 'char', explanation: 'Un singur caracter — tip simplu (char).' },
      { label: 'e', displayType: 'scalar', values: [pick(['Clasa XI', 'Algoritm', 'Moldova', 'Examen'])], category: 'structurat', baseType: 'char', explanation: 'Șir de caractere — tip structurat, componente char.' },
      { label: 'f', displayType: 'vector', values: Array.from({ length: 4 }, () => `${randInt(1, 9)}.${randInt(1, 9)}`), category: 'structurat', baseType: 'float', explanation: 'Vector — tip structurat, componente reale (float).' },
      { label: 'g', displayType: 'vector', values: Array.from({ length: 4 }, () => String(randInt(2, 150))), category: 'structurat', baseType: 'int', explanation: 'Vector — tip structurat, componente întregi (int).' },
      { label: 'h', displayType: 'matrix', values: Array.from({ length: 3 }, () => Array.from({ length: 4 }, () => String(randInt(1, 9)))), category: 'structurat', baseType: 'int', explanation: 'Matrice 3×4 — tip structurat, componente întregi (int).' },
    ],
    item2: [
      { code: `float a[${rA}];`, answer: rA, explanation: `${rA} componente.` },
      { code: `int b[${rB}];`, answer: rB, explanation: `${rB} componente.` },
      { code: `bool c[${rC}];`, answer: rC, explanation: `${rC} componente.` },
      { code: `char m[${rRows}][${rCols}];`, answer: rRows * rCols, explanation: `${rRows} × ${rCols} = ${rRows * rCols} componente.` },
    ],
    item3: [
      { codeLines: [`s="${cp[0]}"; s=s+"${cp[1]}";`, 'cout<<s;'], answer: cp[0] + cp[1], explanation: `Concatenarea produce "${cp[0] + cp[1]}".` },
      { codeLines: [`s="${iw}";`, 'cout<<s[0]<<s[2]<<s[s.length()-1];'], answer: iw[0] + iw[2] + iw[iw.length - 1], explanation: `s[0]='${iw[0]}', s[2]='${iw[2]}', ultimul='${iw[iw.length - 1]}'.` },
      { codeLines: [`s="${rw}";`, 'for (i=2; i>=0; i--) cout<<s[i];'], answer: rw.split('').reverse().join(''), explanation: `Inversul lui "${rw}" este "${rw.split('').reverse().join('')}".` },
      { codeLines: [`s="${cw[0]}"; k=0;`, 'for (i=0; i<s.length(); i++)', `    if (s[i]=='${cw[1]}') k++;`, 'cout<<k<<endl;'], answer: String([...cw[0]].filter((c) => c === cw[1]).length), explanation: `Caracterul '${cw[1]}' apare de ${[...cw[0]].filter((c) => c === cw[1]).length} ori.` },
    ],
    item4: {
      messagesCount: msgN,
      messagesLabel: 'aplicații diferite',
      bitsAnswer: bits,
      bitsExplanation: `2^${bits - 1} = ${2 ** (bits - 1)} < ${msgN} ≤ 2^${bits} = ${2 ** bits} ⇒ k = ${bits} biți.`,
      width: img.w,
      height: img.h,
      levels: img.l,
      kbAnswer: img.kb,
      kbExplanation: `${img.l} = 2^${bpp} ⇒ ${bpp} biți/pixel. V = (${img.w}×${img.h}×${bpp}) / (8×1024) = ${img.kb} KB.`,
    },
    item5: [b1, b2, b3].map((val) => ({
      prompt: val.toString(2),
      baseFrom: 2,
      baseTo: 10,
      answer: String(val),
      explanation: `(${val.toString(2)})₂ = (${val})₁₀.`,
    })),
    item6: [d1, d2, d3].map((val) => ({
      prompt: String(val),
      baseFrom: 10,
      baseTo: 2,
      answer: val.toString(2),
      explanation: `(${val})₁₀ = (${val.toString(2)})₂.`,
    })),
    item7: makePr1(arrName, prN, sample),
  };
}
