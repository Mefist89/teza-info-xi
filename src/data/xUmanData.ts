import type { XUmanVariant } from '@/lib/types';

// Clasa a X-a, Profil Umanist — Variantele I – X (exact 10 variante, fără problemele de programare 8–10)
export const X_UMAN_VARIANTS: XUmanVariant[] = [
  {
    "id": "x-uman-v1",
    "title": "Varianta I",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "-308",
        "answer": "int",
        "explanation": "-308 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "2.50",
        "answer": "float",
        "explanation": "2.50 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-0.101",
        "answer": "float",
        "explanation": "-0.101 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "true",
        "answer": "bool",
        "explanation": "true este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'g'",
        "answer": "char",
        "explanation": "'g' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "82",
        "answer": "int",
        "explanation": "82 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "Tipul de date int permite memorarea numerelor întregi.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Tipul de date bool are două valori posibile: true și false.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "c",
        "statement": "În C++, expresia 7 / 2 are valoarea 3.5.",
        "answer": "F",
        "note": "7 / 2 = 3 (împărțire întreagă)"
      },
      {
        "letter": "d",
        "statement": "Operatorii multiplicativi sunt *, / și %.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "e",
        "statement": "Operatorul % calculează restul împărțirii a două numere întregi.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "f",
        "statement": "Operatorii relaționali compară valori, iar rezultatul unei comparații este de tip bool.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Operatorul = verifică dacă două valori sunt egale.",
        "answer": "F",
        "note": "== verifică egalitatea; = atribuie"
      },
      {
        "letter": "h",
        "statement": "În expresiile aritmetice, adunarea are prioritate față de înmulțire.",
        "answer": "F",
        "note": "înmulțirea are prioritate mai mare"
      }
    ],
    "item3": {
      "decls": [
        "int a = 4, b = 8;",
        "float c = 4.0, d = 1.5;",
        "char q = 'a', z = 'c';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "12"
          ],
          "canonicalValue": "12",
          "explanation": "a+b → tip int, valoare 12"
        },
        {
          "expr": "a+2*b+3.5",
          "expectedType": "float",
          "acceptedValues": [
            "23.5",
            "23,5"
          ],
          "canonicalValue": "23.5",
          "explanation": "a+2*b+3.5 → tip float/double, valoare 23.5"
        },
        {
          "expr": "b/a+3",
          "expectedType": "int",
          "acceptedValues": [
            "5"
          ],
          "canonicalValue": "5",
          "explanation": "b/a+3 → tip int, valoare 5"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "true",
            "1"
          ],
          "canonicalValue": "true",
          "explanation": "q!=z → tip bool, valoare true (1)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c+d",
          "expectedType": "float",
          "acceptedValues": [
            "5.5",
            "5,5"
          ],
          "canonicalValue": "5.5",
          "explanation": "c+d → tip float, valoare 5.5"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "4"
          ],
          "canonicalValue": "4",
          "explanation": "a%b → tip int, valoare 4"
        },
        {
          "expr": "a==b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a==b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x̄₃ ∪ (x₁ ∩ x₂)",
      "col4Header": "x̄₃",
      "col5Header": "x₁∩x₂",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 1,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 6,
      "i": 3,
      "sequences": [
        {
          "lines": [
            "x = 3;",
            "if (n > 2) x = 5;"
          ],
          "expected": 5,
          "explanation": "6 > 2 este adevărat → x devine 5"
        },
        {
          "lines": [
            "x = 1;",
            "if (i > 4) x = 7;"
          ],
          "expected": 1,
          "explanation": "3 > 4 este fals → x rămâne 1"
        },
        {
          "lines": [
            "if (n == 5) x = 10;",
            "else x = 2;"
          ],
          "expected": 2,
          "explanation": "6 == 5 este fals → ramura else → x = 2"
        },
        {
          "lines": [
            "if (i < 2) x = 6;",
            "else x = 4;"
          ],
          "expected": 4,
          "explanation": "3 < 2 este fals → ramura else → x = 4"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(7.8)",
        "answer": 7
      },
      {
        "letter": "b",
        "expr": "round(7.49)",
        "answer": 7
      },
      {
        "letter": "c",
        "expr": "trunc(-3.7)",
        "answer": -3
      },
      {
        "letter": "d",
        "expr": "sqrt(16)",
        "answer": 4
      },
      {
        "letter": "e",
        "expr": "pow(5, 2)",
        "answer": 25
      },
      {
        "letter": "f",
        "expr": "abs(-12)",
        "answer": 12
      }
    ],
    "item7": {
      "v1": "x",
      "v2": "y",
      "requirement": "Fiind date două numere naturale x și y determinați valoarea care trebuie adunată la x pentru a obține dublul lui y.",
      "sampleV1": 5,
      "sampleV2": 12,
      "outputAnswer": 19,
      "multConst": 2,
      "multVar": "y",
      "subVar": "x",
      "canonicalExpr": "2 * y - x"
    }
  },
  {
    "id": "x-uman-v2",
    "title": "Varianta II",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "-25.25",
        "answer": "float",
        "explanation": "-25.25 are parte fracționară → float / double"
      },
      {
        "letter": "b",
        "value": "260",
        "answer": "int",
        "explanation": "260 este un număr întreg → int"
      },
      {
        "letter": "c",
        "value": "-0.01",
        "answer": "float",
        "explanation": "-0.01 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'/'",
        "answer": "char",
        "explanation": "'/' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "12.10",
        "answer": "float",
        "explanation": "12.10 are parte fracționară → float / double"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "Tipul de date float permite memorarea numerelor cu parte fracționară.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Tipul de date char este utilizat pentru memorarea unui singur caracter.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "c",
        "statement": "În C++, expresia 9 / 2 are valoarea 4.5.",
        "answer": "F",
        "note": "9 / 2 = 4 (împărțire întreagă)"
      },
      {
        "letter": "d",
        "statement": "Operatorul % poate fi aplicat operanzilor de tip double.",
        "answer": "F",
        "note": "% se aplică doar numerelor întregi"
      },
      {
        "letter": "e",
        "statement": "Operatorii *, / și % au aceeași prioritate.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "f",
        "statement": "Expresia 5 >= 5 are valoarea true.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Operatorul != verifică dacă două valori sunt egale.",
        "answer": "F",
        "note": "!= verifică dacă sunt diferite"
      },
      {
        "letter": "h",
        "statement": "Expresia 2 + 3 * 4 are valoarea 20.",
        "answer": "F",
        "note": "2 + 12 = 14"
      }
    ],
    "item3": {
      "decls": [
        "int a = 5, b = 10;",
        "float c = 6.0, d = 2.0;",
        "char q = 'a', z = 'a';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "15"
          ],
          "canonicalValue": "15",
          "explanation": "a+b → tip int, valoare 15"
        },
        {
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "25"
          ],
          "canonicalValue": "25",
          "explanation": "a+2*b → tip int, valoare 25"
        },
        {
          "expr": "b/a+3.5",
          "expectedType": "float",
          "acceptedValues": [
            "5.5",
            "5,5"
          ],
          "canonicalValue": "5.5",
          "explanation": "b/a+3.5 → tip float/double, valoare 5.5"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "q!=z → tip bool, valoare false (0)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c+d",
          "expectedType": "float",
          "acceptedValues": [
            "8.0",
            "8,0",
            "8"
          ],
          "canonicalValue": "8.0",
          "explanation": "c+d → tip float, valoare 8.0 (8)"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "5"
          ],
          "canonicalValue": "5",
          "explanation": "a%b → tip int, valoare 5"
        },
        {
          "expr": "a==b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a==b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x₁ ∪ (x̄₂ ∩ x₃)",
      "col4Header": "x̄₂",
      "col5Header": "x̄₂∩x₃",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 6,
      "i": 3,
      "sequences": [
        {
          "lines": [
            "x = 2;",
            "if (n > 4) x = 8;"
          ],
          "expected": 8,
          "explanation": "6 > 4 este adevărat → x devine 8"
        },
        {
          "lines": [
            "x = 5;",
            "if (i > 6) x = 9;"
          ],
          "expected": 5,
          "explanation": "3 > 6 este fals → x rămâne 5"
        },
        {
          "lines": [
            "if (n == 6) x = 7;",
            "else x = 1;"
          ],
          "expected": 7,
          "explanation": "6 == 6 este adevărat → x = 7"
        },
        {
          "lines": [
            "if (i < 3) x = 2;",
            "else x = 5;"
          ],
          "expected": 5,
          "explanation": "3 < 3 este fals → ramura else → x = 5"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(8.6)",
        "answer": 8
      },
      {
        "letter": "b",
        "expr": "round(6.72)",
        "answer": 7
      },
      {
        "letter": "c",
        "expr": "trunc(-4.9)",
        "answer": -4
      },
      {
        "letter": "d",
        "expr": "sqrt(25)",
        "answer": 5
      },
      {
        "letter": "e",
        "expr": "pow(4, 2)",
        "answer": 16
      },
      {
        "letter": "f",
        "expr": "abs(-15)",
        "answer": 15
      }
    ],
    "item7": {
      "v1": "x",
      "v2": "y",
      "requirement": "Fiind date două numere naturale x și y determinați valoarea care trebuie adunată la x pentru a obține triplul lui y.",
      "sampleV1": 5,
      "sampleV2": 12,
      "outputAnswer": 31,
      "multConst": 3,
      "multVar": "y",
      "subVar": "x",
      "canonicalExpr": "3 * y - x"
    }
  },
  {
    "id": "x-uman-v3",
    "title": "Varianta III",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "-145",
        "answer": "int",
        "explanation": "-145 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "3.75",
        "answer": "float",
        "explanation": "3.75 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-0.08",
        "answer": "float",
        "explanation": "-0.08 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'k'",
        "answer": "char",
        "explanation": "'k' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "94",
        "answer": "int",
        "explanation": "94 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "Tipul de date double permite memorarea numerelor reale cu precizie mai mare decât float.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Tipul de date int poate memora valori negative, zero și pozitive.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "c",
        "statement": "În C++, expresia 11 / 4 are valoarea 2.75.",
        "answer": "F",
        "note": "11/4=2"
      },
      {
        "letter": "d",
        "statement": "Operatorul % returnează câtul împărțirii întregi.",
        "answer": "F",
        "note": "% returnează restul"
      },
      {
        "letter": "e",
        "statement": "Expresia 10 % 3 are valoarea 1.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "f",
        "statement": "Operatorul == verifică egalitatea a două valori.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Instrucțiunea cin >> x; afișează valoarea variabilei x pe ecran.",
        "answer": "F",
        "note": "cin citește date"
      },
      {
        "letter": "h",
        "statement": "Expresia 4 + 2 * 5 are valoarea 14.",
        "answer": "A",
        "note": ""
      }
    ],
    "item3": {
      "decls": [
        "int a = 3, b = 9;",
        "float c = 3.5, d = 2.0;",
        "char q = 'b', z = 'd';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "12"
          ],
          "canonicalValue": "12",
          "explanation": "a+b → tip int, valoare 12"
        },
        {
          "expr": "a+2*b+1.5",
          "expectedType": "float",
          "acceptedValues": [
            "22.5",
            "22,5"
          ],
          "canonicalValue": "22.5",
          "explanation": "a+2*b+1.5 → tip float/double, valoare 22.5"
        },
        {
          "expr": "b/a+2",
          "expectedType": "int",
          "acceptedValues": [
            "5"
          ],
          "canonicalValue": "5",
          "explanation": "b/a+2 → tip int, valoare 5"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "true",
            "1"
          ],
          "canonicalValue": "true",
          "explanation": "q!=z → tip bool, valoare true (1)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c+d",
          "expectedType": "float",
          "acceptedValues": [
            "5.5",
            "5,5"
          ],
          "canonicalValue": "5.5",
          "explanation": "c+d → tip float, valoare 5.5"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "3"
          ],
          "canonicalValue": "3",
          "explanation": "a%b → tip int, valoare 3"
        },
        {
          "expr": "a==b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a==b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x̄₁ ∪ (x₂ ∩ x₃)",
      "col4Header": "x̄₁",
      "col5Header": "x₂∩x₃",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 1,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 8,
      "i": 2,
      "sequences": [
        {
          "lines": [
            "x = 4;",
            "if (n > 5) x = 9;"
          ],
          "expected": 9,
          "explanation": "Pentru n=8, i=2 → x = 9"
        },
        {
          "lines": [
            "x = 2;",
            "if (i > 5) x = 6;"
          ],
          "expected": 2,
          "explanation": "Pentru n=8, i=2 → x = 2"
        },
        {
          "lines": [
            "if (n == 8) x = 11;",
            "else x = 3;"
          ],
          "expected": 11,
          "explanation": "Pentru n=8, i=2 → x = 11"
        },
        {
          "lines": [
            "if (i < 2) x = 1;",
            "else x = 7;"
          ],
          "expected": 7,
          "explanation": "Pentru n=8, i=2 → x = 7"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(9.7)",
        "answer": 9
      },
      {
        "letter": "b",
        "expr": "round(5.38)",
        "answer": 5
      },
      {
        "letter": "c",
        "expr": "trunc(-2.8)",
        "answer": -2
      },
      {
        "letter": "d",
        "expr": "sqrt(36)",
        "answer": 6
      },
      {
        "letter": "e",
        "expr": "pow(3, 2)",
        "answer": 9
      },
      {
        "letter": "f",
        "expr": "abs(-18)",
        "answer": 18
      }
    ],
    "item7": {
      "v1": "x",
      "v2": "y",
      "requirement": "Fiind date două numere naturale x și y determinați valoarea care trebuie adunată la x pentru a obține de 4 ori valoarea lui y.",
      "sampleV1": 6,
      "sampleV2": 10,
      "outputAnswer": 34,
      "multConst": 4,
      "multVar": "y",
      "subVar": "x",
      "canonicalExpr": "4 * y - x"
    }
  },
  {
    "id": "x-uman-v4",
    "title": "Varianta IV",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "405",
        "answer": "int",
        "explanation": "405 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "-12.6",
        "answer": "float",
        "explanation": "-12.6 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "0.005",
        "answer": "float",
        "explanation": "0.005 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "true",
        "answer": "bool",
        "explanation": "true este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'m'",
        "answer": "char",
        "explanation": "'m' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "-78",
        "answer": "int",
        "explanation": "-78 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "O variabilă de tip bool poate lua valoarea true sau false.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Caracterul '5' poate fi stocat într-o variabilă de tip char.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "c",
        "statement": "În C++, expresia 15 / 2 are valoarea 7.5.",
        "answer": "F",
        "note": "15/2=7"
      },
      {
        "letter": "d",
        "statement": "Operatorul != verifică dacă două valori sunt diferite.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "e",
        "statement": "În C++, operatorul % se poate aplica numerelor de tip float.",
        "answer": "F",
        "note": "% doar pe int"
      },
      {
        "letter": "f",
        "statement": "Expresia 8 <= 8 are valoarea true.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Expresia 3 + 5 * 2 are valoarea 16.",
        "answer": "F",
        "note": "3+10=13"
      },
      {
        "letter": "h",
        "statement": "Instrucțiunea cout << \"Salut\"; afișează textul Salut pe ecran.",
        "answer": "A",
        "note": ""
      }
    ],
    "item3": {
      "decls": [
        "int a = 6, b = 12;",
        "float c = 5.0, d = 2.5;",
        "char q = 'x', z = 'x';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "18"
          ],
          "canonicalValue": "18",
          "explanation": "a+b → tip int, valoare 18"
        },
        {
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "30"
          ],
          "canonicalValue": "30",
          "explanation": "a+2*b → tip int, valoare 30"
        },
        {
          "expr": "b/a+2.5",
          "expectedType": "float",
          "acceptedValues": [
            "4.5",
            "4,5"
          ],
          "canonicalValue": "4.5",
          "explanation": "b/a+2.5 → tip float/double, valoare 4.5"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "q!=z → tip bool, valoare false (0)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c+d",
          "expectedType": "float",
          "acceptedValues": [
            "7.5",
            "7,5"
          ],
          "canonicalValue": "7.5",
          "explanation": "c+d → tip float, valoare 7.5"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "6"
          ],
          "canonicalValue": "6",
          "explanation": "a%b → tip int, valoare 6"
        },
        {
          "expr": "a==b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a==b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x₂ ∪ (x̄₁ ∩ x₃)",
      "col4Header": "x̄₁",
      "col5Header": "x̄₁∩x₃",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 5,
      "i": 4,
      "sequences": [
        {
          "lines": [
            "x = 1;",
            "if (n >= 5) x = 6;"
          ],
          "expected": 6,
          "explanation": "Pentru n=5, i=4 → x = 6"
        },
        {
          "lines": [
            "x = 3;",
            "if (i < 2) x = 9;"
          ],
          "expected": 3,
          "explanation": "Pentru n=5, i=4 → x = 3"
        },
        {
          "lines": [
            "if (n == 4) x = 12;",
            "else x = 5;"
          ],
          "expected": 5,
          "explanation": "Pentru n=5, i=4 → x = 5"
        },
        {
          "lines": [
            "if (i == 4) x = 8;",
            "else x = 2;"
          ],
          "expected": 8,
          "explanation": "Pentru n=5, i=4 → x = 8"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(6.9)",
        "answer": 6
      },
      {
        "letter": "b",
        "expr": "round(4.65)",
        "answer": 5
      },
      {
        "letter": "c",
        "expr": "trunc(-5.4)",
        "answer": -5
      },
      {
        "letter": "d",
        "expr": "sqrt(49)",
        "answer": 7
      },
      {
        "letter": "e",
        "expr": "pow(2, 4)",
        "answer": 16
      },
      {
        "letter": "f",
        "expr": "abs(-21)",
        "answer": 21
      }
    ],
    "item7": {
      "v1": "a",
      "v2": "b",
      "requirement": "Fiind date două numere naturale a și b determinați valoarea care trebuie adunată la a pentru a obține triplul lui b.",
      "sampleV1": 7,
      "sampleV2": 9,
      "outputAnswer": 20,
      "multConst": 3,
      "multVar": "b",
      "subVar": "a",
      "canonicalExpr": "3 * b - a"
    }
  },
  {
    "id": "x-uman-v5",
    "title": "Varianta V",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "-9.45",
        "answer": "float",
        "explanation": "-9.45 are parte fracționară → float / double"
      },
      {
        "letter": "b",
        "value": "1024",
        "answer": "int",
        "explanation": "1024 este un număr întreg → int"
      },
      {
        "letter": "c",
        "value": "-0.75",
        "answer": "float",
        "explanation": "-0.75 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'+'",
        "answer": "char",
        "explanation": "'+' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "0",
        "answer": "int",
        "explanation": "0 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "În C++, tipul char ocupă de obicei 1 octet în memorie.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Operatorii + și - au prioritate mai mare decât * și /.",
        "answer": "F",
        "note": "* și / au prioritate mai mare"
      },
      {
        "letter": "c",
        "statement": "Expresia 20 % 5 are valoarea 0.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "d",
        "statement": "În C++, expresia 5 / 2 are valoarea 2.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "e",
        "statement": "Operatorul && reprezintă conjuncția logică (ȘI).",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "f",
        "statement": "O instrucțiune if poate funcționa fără ramura else.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Expresia 4 == 6 are valoarea true.",
        "answer": "F",
        "note": "4 == 6 este false"
      },
      {
        "letter": "h",
        "statement": "În C++, valorile de tip char se scriu între ghilimele duble (\"a\").",
        "answer": "F",
        "note": "între apostroafe ('a')"
      }
    ],
    "item3": {
      "decls": [
        "int a = 4, b = 12;",
        "float c = 7.5, d = 2.5;",
        "char q = 'm', z = 'n';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "16"
          ],
          "canonicalValue": "16",
          "explanation": "a+b → tip int, valoare 16"
        },
        {
          "expr": "2*a+b",
          "expectedType": "int",
          "acceptedValues": [
            "20"
          ],
          "canonicalValue": "20",
          "explanation": "2*a+b → tip int, valoare 20"
        },
        {
          "expr": "b/a+1.5",
          "expectedType": "float",
          "acceptedValues": [
            "4.5",
            "4,5"
          ],
          "canonicalValue": "4.5",
          "explanation": "b/a+1.5 → tip float/double, valoare 4.5"
        },
        {
          "expr": "q==z",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "q==z → tip bool, valoare false (0)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c-d",
          "expectedType": "float",
          "acceptedValues": [
            "5.0",
            "5,0",
            "5"
          ],
          "canonicalValue": "5.0",
          "explanation": "c-d → tip float, valoare 5.0 (5)"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "4"
          ],
          "canonicalValue": "4",
          "explanation": "a%b → tip int, valoare 4"
        },
        {
          "expr": "a<b",
          "expectedType": "bool",
          "acceptedValues": [
            "true",
            "1"
          ],
          "canonicalValue": "true",
          "explanation": "a<b → tip bool, valoare true (1)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x̄₂ ∪ (x₁ ∩ x₃)",
      "col4Header": "x̄₂",
      "col5Header": "x₁∩x₃",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 1,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 10,
      "i": 5,
      "sequences": [
        {
          "lines": [
            "x = 0;",
            "if (n > 7) x = 4;"
          ],
          "expected": 4,
          "explanation": "Pentru n=10, i=5 → x = 4"
        },
        {
          "lines": [
            "x = 6;",
            "if (i == 3) x = 1;"
          ],
          "expected": 6,
          "explanation": "Pentru n=10, i=5 → x = 6"
        },
        {
          "lines": [
            "if (n < 10) x = 9;",
            "else x = 3;"
          ],
          "expected": 3,
          "explanation": "Pentru n=10, i=5 → x = 3"
        },
        {
          "lines": [
            "if (i >= 5) x = 12;",
            "else x = 8;"
          ],
          "expected": 12,
          "explanation": "Pentru n=10, i=5 → x = 12"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(11.3)",
        "answer": 11
      },
      {
        "letter": "b",
        "expr": "round(8.81)",
        "answer": 9
      },
      {
        "letter": "c",
        "expr": "trunc(-6.2)",
        "answer": -6
      },
      {
        "letter": "d",
        "expr": "sqrt(64)",
        "answer": 8
      },
      {
        "letter": "e",
        "expr": "pow(3, 3)",
        "answer": 27
      },
      {
        "letter": "f",
        "expr": "abs(-9)",
        "answer": 9
      }
    ],
    "item7": {
      "v1": "x",
      "v2": "y",
      "requirement": "Fiind date două numere naturale x și y determinați valoarea care trebuie adunată la x pentru a obține de 5 ori valoarea lui y.",
      "sampleV1": 8,
      "sampleV2": 7,
      "outputAnswer": 27,
      "multConst": 5,
      "multVar": "y",
      "subVar": "x",
      "canonicalExpr": "5 * y - x"
    }
  },
  {
    "id": "x-uman-v6",
    "title": "Varianta VI",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "73",
        "answer": "int",
        "explanation": "73 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "-4.12",
        "answer": "float",
        "explanation": "-4.12 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "8.05",
        "answer": "float",
        "explanation": "8.05 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "true",
        "answer": "bool",
        "explanation": "true este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'p'",
        "answer": "char",
        "explanation": "'p' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "-512",
        "answer": "int",
        "explanation": "-512 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "În C++, numele variabilelor pot începe cu o cifră (de exemplu, 2num).",
        "answer": "F",
        "note": "nu pot începe cu cifră"
      },
      {
        "letter": "b",
        "statement": "Tipul de date float stochează numere reale cu virgulă mobilă.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "c",
        "statement": "Expresia 13 % 4 are valoarea 1.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "d",
        "statement": "Operatorul || reprezintă disjuncția logică (SAU).",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "e",
        "statement": "În C++, expresia 10 / 4 are valoarea 2.5.",
        "answer": "F",
        "note": "10/4=2"
      },
      {
        "letter": "f",
        "statement": "Operatorul ! (negația logică) transformă true în false și invers.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Expresia (2 + 3) * 4 are valoarea 20.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "h",
        "statement": "Operatorul = compară două numere pentru egalitate.",
        "answer": "F",
        "note": "== compară; = atribuie"
      }
    ],
    "item3": {
      "decls": [
        "int a = 5, b = 15;",
        "float c = 8.0, d = 3.5;",
        "char q = 'k', z = 'k';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "20"
          ],
          "canonicalValue": "20",
          "explanation": "a+b → tip int, valoare 20"
        },
        {
          "expr": "a+2*b+0.5",
          "expectedType": "float",
          "acceptedValues": [
            "35.5",
            "35,5"
          ],
          "canonicalValue": "35.5",
          "explanation": "a+2*b+0.5 → tip float/double, valoare 35.5"
        },
        {
          "expr": "b/a+4",
          "expectedType": "int",
          "acceptedValues": [
            "7"
          ],
          "canonicalValue": "7",
          "explanation": "b/a+4 → tip int, valoare 7"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "q!=z → tip bool, valoare false (0)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c+d",
          "expectedType": "float",
          "acceptedValues": [
            "11.5",
            "11,5"
          ],
          "canonicalValue": "11.5",
          "explanation": "c+d → tip float, valoare 11.5"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "5"
          ],
          "canonicalValue": "5",
          "explanation": "a%b → tip int, valoare 5"
        },
        {
          "expr": "a>b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a>b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x₃ ∪ (x₁ ∩ x̄₂)",
      "col4Header": "x̄₂",
      "col5Header": "x₁∩x̄₂",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 4,
      "i": 7,
      "sequences": [
        {
          "lines": [
            "x = 5;",
            "if (n < 6) x = 10;"
          ],
          "expected": 10,
          "explanation": "Pentru n=4, i=7 → x = 10"
        },
        {
          "lines": [
            "x = 2;",
            "if (i <= 5) x = 8;"
          ],
          "expected": 2,
          "explanation": "Pentru n=4, i=7 → x = 2"
        },
        {
          "lines": [
            "if (n != 4) x = 1;",
            "else x = 6;"
          ],
          "expected": 6,
          "explanation": "Pentru n=4, i=7 → x = 6"
        },
        {
          "lines": [
            "if (i > 6) x = 14;",
            "else x = 3;"
          ],
          "expected": 14,
          "explanation": "Pentru n=4, i=7 → x = 14"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(12.9)",
        "answer": 12
      },
      {
        "letter": "b",
        "expr": "round(3.24)",
        "answer": 3
      },
      {
        "letter": "c",
        "expr": "trunc(-7.6)",
        "answer": -7
      },
      {
        "letter": "d",
        "expr": "sqrt(81)",
        "answer": 9
      },
      {
        "letter": "e",
        "expr": "pow(2, 5)",
        "answer": 32
      },
      {
        "letter": "f",
        "expr": "abs(-30)",
        "answer": 30
      }
    ],
    "item7": {
      "v1": "a",
      "v2": "b",
      "requirement": "Fiind date două numere naturale a și b determinați valoarea care trebuie scăzută din dublul lui a pentru a obține pe b.",
      "sampleV1": 15,
      "sampleV2": 11,
      "outputAnswer": 19,
      "multConst": 2,
      "multVar": "a",
      "subVar": "b",
      "canonicalExpr": "2 * a - b"
    }
  },
  {
    "id": "x-uman-v7",
    "title": "Varianta VII",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "-620",
        "answer": "int",
        "explanation": "-620 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "0.125",
        "answer": "float",
        "explanation": "0.125 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-19.8",
        "answer": "float",
        "explanation": "-19.8 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'#'",
        "answer": "char",
        "explanation": "'#' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "37",
        "answer": "int",
        "explanation": "37 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "În C++, instrucțiunile se termină de regulă cu caracterul punct și virgulă (;).",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "O variabilă de tip bool poate memora mai mult de două valori distincte.",
        "answer": "F",
        "note": "doar 2: true/false"
      },
      {
        "letter": "c",
        "statement": "Expresia 17 / 5 are valoarea 3.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "d",
        "statement": "Expresia 17 % 5 are valoarea 3.",
        "answer": "F",
        "note": "17%5=2"
      },
      {
        "letter": "e",
        "statement": "Operatorii relaționali sunt <, <=, >, >=, == și !=.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "f",
        "statement": "Instrucțiunea switch este o structură decizională cu ramificare multiplă.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Expresia 6 + 8 / 2 are valoarea 7.",
        "answer": "F",
        "note": "6+4=10"
      },
      {
        "letter": "h",
        "statement": "Pentru funcția sqrt() trebuie inclusă biblioteca <cmath>.",
        "answer": "A",
        "note": ""
      }
    ],
    "item3": {
      "decls": [
        "int a = 3, b = 15;",
        "float c = 4.5, d = 1.5;",
        "char q = 'r', z = 's';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "18"
          ],
          "canonicalValue": "18",
          "explanation": "a+b → tip int, valoare 18"
        },
        {
          "expr": "3*a+b",
          "expectedType": "int",
          "acceptedValues": [
            "24"
          ],
          "canonicalValue": "24",
          "explanation": "3*a+b → tip int, valoare 24"
        },
        {
          "expr": "b/a+0.5",
          "expectedType": "float",
          "acceptedValues": [
            "5.5",
            "5,5"
          ],
          "canonicalValue": "5.5",
          "explanation": "b/a+0.5 → tip float/double, valoare 5.5"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "true",
            "1"
          ],
          "canonicalValue": "true",
          "explanation": "q!=z → tip bool, valoare true (1)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c-d",
          "expectedType": "float",
          "acceptedValues": [
            "3.0",
            "3,0",
            "3"
          ],
          "canonicalValue": "3.0",
          "explanation": "c-d → tip float, valoare 3.0 (3)"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "3"
          ],
          "canonicalValue": "3",
          "explanation": "a%b → tip int, valoare 3"
        },
        {
          "expr": "a==b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a==b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x₁ ∪ (x₂ ∩ x̄₃)",
      "col4Header": "x̄₃",
      "col5Header": "x₂∩x̄₃",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 9,
      "i": 1,
      "sequences": [
        {
          "lines": [
            "x = 7;",
            "if (n > 10) x = 2;"
          ],
          "expected": 7,
          "explanation": "Pentru n=9, i=1 → x = 7"
        },
        {
          "lines": [
            "x = 3;",
            "if (i == 1) x = 9;"
          ],
          "expected": 9,
          "explanation": "Pentru n=9, i=1 → x = 9"
        },
        {
          "lines": [
            "if (n >= 9) x = 15;",
            "else x = 4;"
          ],
          "expected": 15,
          "explanation": "Pentru n=9, i=1 → x = 15"
        },
        {
          "lines": [
            "if (i > 0) x = 6;",
            "else x = 0;"
          ],
          "expected": 6,
          "explanation": "Pentru n=9, i=1 → x = 6"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(5.95)",
        "answer": 5
      },
      {
        "letter": "b",
        "expr": "round(9.72)",
        "answer": 10
      },
      {
        "letter": "c",
        "expr": "trunc(-8.3)",
        "answer": -8
      },
      {
        "letter": "d",
        "expr": "sqrt(100)",
        "answer": 10
      },
      {
        "letter": "e",
        "expr": "pow(6, 2)",
        "answer": 36
      },
      {
        "letter": "f",
        "expr": "abs(-24)",
        "answer": 24
      }
    ],
    "item7": {
      "v1": "m",
      "v2": "n",
      "requirement": "Fiind date două numere naturale m și n determinați valoarea care trebuie adunată la m pentru a obține de 4 ori valoarea lui n.",
      "sampleV1": 9,
      "sampleV2": 8,
      "outputAnswer": 23,
      "multConst": 4,
      "multVar": "n",
      "subVar": "m",
      "canonicalExpr": "4 * n - m"
    }
  },
  {
    "id": "x-uman-v8",
    "title": "Varianta VIII",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "19.99",
        "answer": "float",
        "explanation": "19.99 are parte fracționară → float / double"
      },
      {
        "letter": "b",
        "value": "-84",
        "answer": "int",
        "explanation": "-84 este un număr întreg → int"
      },
      {
        "letter": "c",
        "value": "-0.5",
        "answer": "float",
        "explanation": "-0.5 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "true",
        "answer": "bool",
        "explanation": "true este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'w'",
        "answer": "char",
        "explanation": "'w' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "500",
        "answer": "int",
        "explanation": "500 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "Tipul de date int nu poate memora numere cu parte fracționară.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Expresia 14 / 3 are valoarea 4.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "c",
        "statement": "Expresia 14 % 3 are valoarea 2.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "d",
        "statement": "Parantezele rotunde pot schimba ordinea efectuării operațiilor.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "e",
        "statement": "Expresia 7 != 7 are valoarea true.",
        "answer": "F",
        "note": "7 != 7 este false"
      },
      {
        "letter": "f",
        "statement": "În instrucțiunea switch, cuvântul cheie default tratează cazurile nespecificate.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Expresia 10 - 2 * 3 are valoarea 24.",
        "answer": "F",
        "note": "10-6=4"
      },
      {
        "letter": "h",
        "statement": "Funcția abs(-5) returnează valoarea -5.",
        "answer": "F",
        "note": "abs(-5)=5"
      }
    ],
    "item3": {
      "decls": [
        "int a = 4, b = 16;",
        "float c = 9.0, d = 2.5;",
        "char q = 'd', z = 'd';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "20"
          ],
          "canonicalValue": "20",
          "explanation": "a+b → tip int, valoare 20"
        },
        {
          "expr": "a+2*b+2.5",
          "expectedType": "float",
          "acceptedValues": [
            "38.5",
            "38,5"
          ],
          "canonicalValue": "38.5",
          "explanation": "a+2*b+2.5 → tip float/double, valoare 38.5"
        },
        {
          "expr": "b/a+2",
          "expectedType": "int",
          "acceptedValues": [
            "6"
          ],
          "canonicalValue": "6",
          "explanation": "b/a+2 → tip int, valoare 6"
        },
        {
          "expr": "q==z",
          "expectedType": "bool",
          "acceptedValues": [
            "true",
            "1"
          ],
          "canonicalValue": "true",
          "explanation": "q==z → tip bool, valoare true (1)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c+d",
          "expectedType": "float",
          "acceptedValues": [
            "11.5",
            "11,5"
          ],
          "canonicalValue": "11.5",
          "explanation": "c+d → tip float, valoare 11.5"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "4"
          ],
          "canonicalValue": "4",
          "explanation": "a%b → tip int, valoare 4"
        },
        {
          "expr": "a<b",
          "expectedType": "bool",
          "acceptedValues": [
            "true",
            "1"
          ],
          "canonicalValue": "true",
          "explanation": "a<b → tip bool, valoare true (1)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x₂ ∪ (x₁ ∩ x̄₃)",
      "col4Header": "x̄₃",
      "col5Header": "x₁∩x̄₃",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 3,
      "i": 8,
      "sequences": [
        {
          "lines": [
            "x = 2;",
            "if (n < 5) x = 11;"
          ],
          "expected": 11,
          "explanation": "Pentru n=3, i=8 → x = 11"
        },
        {
          "lines": [
            "x = 4;",
            "if (i < 4) x = 9;"
          ],
          "expected": 4,
          "explanation": "Pentru n=3, i=8 → x = 4"
        },
        {
          "lines": [
            "if (n == 3) x = 6;",
            "else x = 1;"
          ],
          "expected": 6,
          "explanation": "Pentru n=3, i=8 → x = 6"
        },
        {
          "lines": [
            "if (i == 7) x = 10;",
            "else x = 5;"
          ],
          "expected": 5,
          "explanation": "Pentru n=3, i=8 → x = 5"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(14.4)",
        "answer": 14
      },
      {
        "letter": "b",
        "expr": "round(6.18)",
        "answer": 6
      },
      {
        "letter": "c",
        "expr": "trunc(-1.9)",
        "answer": -1
      },
      {
        "letter": "d",
        "expr": "sqrt(121)",
        "answer": 11
      },
      {
        "letter": "e",
        "expr": "pow(7, 2)",
        "answer": 49
      },
      {
        "letter": "f",
        "expr": "abs(-42)",
        "answer": 42
      }
    ],
    "item7": {
      "v1": "x",
      "v2": "y",
      "requirement": "Fiind date două numere naturale x și y determinați valoarea care trebuie scăzută din triplul lui x pentru a obține pe y.",
      "sampleV1": 11,
      "sampleV2": 14,
      "outputAnswer": 19,
      "multConst": 3,
      "multVar": "x",
      "subVar": "y",
      "canonicalExpr": "3 * x - y"
    }
  },
  {
    "id": "x-uman-v9",
    "title": "Varianta IX",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "-1000",
        "answer": "int",
        "explanation": "-1000 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "7.25",
        "answer": "float",
        "explanation": "7.25 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-3.14",
        "answer": "float",
        "explanation": "-3.14 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'?'",
        "answer": "char",
        "explanation": "'?' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "64",
        "answer": "int",
        "explanation": "64 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "În C++, tipul int este utilizat pentru memorarea numerelor întregi.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Expresia 25 / 4 are valoarea 6.25.",
        "answer": "F",
        "note": "25/4=6"
      },
      {
        "letter": "c",
        "statement": "Expresia 25 % 4 are valoarea 1.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "d",
        "statement": "În C++, literele mari și mici sunt considerate identice în numele variabilelor.",
        "answer": "F",
        "note": "C++ este case-sensitive"
      },
      {
        "letter": "e",
        "statement": "Expresia 9 > 3 && 2 < 5 are valoarea true.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "f",
        "statement": "Operatorul / executat între doi operanzi int efectuează împărțire întreagă.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "g",
        "statement": "Expresia 12 / 3 + 2 are valoarea 6.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "h",
        "statement": "Instrucțiunea break în switch oprește executarea ramurilor următoare.",
        "answer": "A",
        "note": ""
      }
    ],
    "item3": {
      "decls": [
        "int a = 5, b = 20;",
        "float c = 6.5, d = 1.5;",
        "char q = 'p', z = 't';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "25"
          ],
          "canonicalValue": "25",
          "explanation": "a+b → tip int, valoare 25"
        },
        {
          "expr": "2*a+b",
          "expectedType": "int",
          "acceptedValues": [
            "30"
          ],
          "canonicalValue": "30",
          "explanation": "2*a+b → tip int, valoare 30"
        },
        {
          "expr": "b/a+2.5",
          "expectedType": "float",
          "acceptedValues": [
            "6.5",
            "6,5"
          ],
          "canonicalValue": "6.5",
          "explanation": "b/a+2.5 → tip float/double, valoare 6.5"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "true",
            "1"
          ],
          "canonicalValue": "true",
          "explanation": "q!=z → tip bool, valoare true (1)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c-d",
          "expectedType": "float",
          "acceptedValues": [
            "5.0",
            "5,0",
            "5"
          ],
          "canonicalValue": "5.0",
          "explanation": "c-d → tip float, valoare 5.0 (5)"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "5"
          ],
          "canonicalValue": "5",
          "explanation": "a%b → tip int, valoare 5"
        },
        {
          "expr": "a==b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a==b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = x₃ ∪ (x̄₁ ∩ x₂)",
      "col4Header": "x̄₁",
      "col5Header": "x̄₁∩x₂",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 1,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 1
        }
      ]
    },
    "item5": {
      "n": 12,
      "i": 6,
      "sequences": [
        {
          "lines": [
            "x = 8;",
            "if (n > 10) x = 15;"
          ],
          "expected": 15,
          "explanation": "Pentru n=12, i=6 → x = 15"
        },
        {
          "lines": [
            "x = 3;",
            "if (i > 9) x = 12;"
          ],
          "expected": 3,
          "explanation": "Pentru n=12, i=6 → x = 3"
        },
        {
          "lines": [
            "if (n == 12) x = 4;",
            "else x = 9;"
          ],
          "expected": 4,
          "explanation": "Pentru n=12, i=6 → x = 4"
        },
        {
          "lines": [
            "if (i <= 5) x = 7;",
            "else x = 2;"
          ],
          "expected": 2,
          "explanation": "Pentru n=12, i=6 → x = 2"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(3.85)",
        "answer": 3
      },
      {
        "letter": "b",
        "expr": "round(10.64)",
        "answer": 11
      },
      {
        "letter": "c",
        "expr": "trunc(-9.1)",
        "answer": -9
      },
      {
        "letter": "d",
        "expr": "sqrt(144)",
        "answer": 12
      },
      {
        "letter": "e",
        "expr": "pow(2, 3)",
        "answer": 8
      },
      {
        "letter": "f",
        "expr": "abs(-17)",
        "answer": 17
      }
    ],
    "item7": {
      "v1": "p",
      "v2": "q",
      "requirement": "Fiind date două numere naturale p și q determinați valoarea care trebuie adunată la p pentru a obține dublul lui q.",
      "sampleV1": 13,
      "sampleV2": 20,
      "outputAnswer": 27,
      "multConst": 2,
      "multVar": "q",
      "subVar": "p",
      "canonicalExpr": "2 * q - p"
    }
  },
  {
    "id": "x-uman-v10",
    "title": "Varianta X",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Umanist",
    "item1": [
      {
        "letter": "a",
        "value": "88",
        "answer": "int",
        "explanation": "88 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "-6.40",
        "answer": "float",
        "explanation": "-6.40 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "0.99",
        "answer": "float",
        "explanation": "0.99 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "true",
        "answer": "bool",
        "explanation": "true este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'r'",
        "answer": "char",
        "explanation": "'r' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "-256",
        "answer": "int",
        "explanation": "-256 este un număr întreg → int"
      }
    ],
    "item2": [
      {
        "letter": "a",
        "statement": "În C++, tipul double memorează numere reale cu virgulă mobilă.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "b",
        "statement": "Expresia 19 / 5 are valoarea 3.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "c",
        "statement": "Expresia 19 % 5 are valoarea 4.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "d",
        "statement": "Operatorul && returnează true doar dacă ambele condiții sunt adevărate.",
        "answer": "A",
        "note": ""
      },
      {
        "letter": "e",
        "statement": "Operatorul || returnează false dacă una dintre condiții este adevărată.",
        "answer": "F",
        "note": "returnează true"
      },
      {
        "letter": "f",
        "statement": "În C++, instrucțiunea else este obligatorie după fiecare if.",
        "answer": "F",
        "note": "else este opțional"
      },
      {
        "letter": "g",
        "statement": "Expresia 5 + 4 * 3 are valoarea 27.",
        "answer": "F",
        "note": "5+12=17"
      },
      {
        "letter": "h",
        "statement": "Funcția pow(2, 3) calculează 2 la puterea 3.",
        "answer": "A",
        "note": ""
      }
    ],
    "item3": {
      "decls": [
        "int a = 6, b = 18;",
        "float c = 10.5, d = 4.5;",
        "char q = 'z', z = 'z';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "24"
          ],
          "canonicalValue": "24",
          "explanation": "a+b → tip int, valoare 24"
        },
        {
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "42"
          ],
          "canonicalValue": "42",
          "explanation": "a+2*b → tip int, valoare 42"
        },
        {
          "expr": "b/a+1.5",
          "expectedType": "float",
          "acceptedValues": [
            "4.5",
            "4,5"
          ],
          "canonicalValue": "4.5",
          "explanation": "b/a+1.5 → tip float/double, valoare 4.5"
        },
        {
          "expr": "q!=z",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "q!=z → tip bool, valoare false (0)"
        },
        {
          "expr": "b%a",
          "expectedType": "int",
          "acceptedValues": [
            "0"
          ],
          "canonicalValue": "0",
          "explanation": "b%a → tip int, valoare 0"
        },
        {
          "expr": "c+d",
          "expectedType": "float",
          "acceptedValues": [
            "15.0",
            "15,0",
            "15"
          ],
          "canonicalValue": "15.0",
          "explanation": "c+d → tip float, valoare 15.0 (15)"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "6"
          ],
          "canonicalValue": "6",
          "explanation": "a%b → tip int, valoare 6"
        },
        {
          "expr": "a>b",
          "expectedType": "bool",
          "acceptedValues": [
            "false",
            "0"
          ],
          "canonicalValue": "false",
          "explanation": "a>b → tip bool, valoare false (0)"
        }
      ]
    },
    "item4": {
      "formulaDisplay": "y = (x₁ ∪ x₂) ∩ x̄₃",
      "col4Header": "x̄₃",
      "col5Header": "x₁∪x₂",
      "rows": [
        {
          "x1": 0,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 0,
          "y": 0
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 0,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 1,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 0,
          "x3": 1,
          "c4": 0,
          "c5": 1,
          "y": 0
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 0,
          "c4": 1,
          "c5": 1,
          "y": 1
        },
        {
          "x1": 1,
          "x2": 1,
          "x3": 1,
          "c4": 0,
          "c5": 1,
          "y": 0
        }
      ]
    },
    "item5": {
      "n": 7,
      "i": 9,
      "sequences": [
        {
          "lines": [
            "x = 1;",
            "if (n < 10) x = 5;"
          ],
          "expected": 5,
          "explanation": "Pentru n=7, i=9 → x = 5"
        },
        {
          "lines": [
            "x = 6;",
            "if (i == 8) x = 3;"
          ],
          "expected": 6,
          "explanation": "Pentru n=7, i=9 → x = 6"
        },
        {
          "lines": [
            "if (n > 7) x = 14;",
            "else x = 8;"
          ],
          "expected": 8,
          "explanation": "Pentru n=7, i=9 → x = 8"
        },
        {
          "lines": [
            "if (i >= 9) x = 11;",
            "else x = 2;"
          ],
          "expected": 11,
          "explanation": "Pentru n=7, i=9 → x = 11"
        }
      ]
    },
    "item6": [
      {
        "letter": "a",
        "expr": "trunc(15.2)",
        "answer": 15
      },
      {
        "letter": "b",
        "expr": "round(7.84)",
        "answer": 8
      },
      {
        "letter": "c",
        "expr": "trunc(-4.1)",
        "answer": -4
      },
      {
        "letter": "d",
        "expr": "sqrt(9)",
        "answer": 3
      },
      {
        "letter": "e",
        "expr": "pow(8, 2)",
        "answer": 64
      },
      {
        "letter": "f",
        "expr": "abs(-50)",
        "answer": 50
      }
    ],
    "item7": {
      "v1": "a",
      "v2": "b",
      "requirement": "Fiind date două numere naturale a și b determinați valoarea care trebuie scăzută din cvadruplul lui a (4 · a) pentru a obține pe b.",
      "sampleV1": 9,
      "sampleV2": 17,
      "outputAnswer": 19,
      "multConst": 4,
      "multVar": "a",
      "subVar": "b",
      "canonicalExpr": "4 * a - b"
    }
  }
];

export function generateRandomXUmanVariant(): XUmanVariant {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const v1 = pick(X_UMAN_VARIANTS);
  const v2 = pick(X_UMAN_VARIANTS);
  const v3 = pick(X_UMAN_VARIANTS);
  const v4 = pick(X_UMAN_VARIANTS);
  const v5 = pick(X_UMAN_VARIANTS);
  const v6 = pick(X_UMAN_VARIANTS);
  const v7 = pick(X_UMAN_VARIANTS);
  return {
    id: `x-uman-random-${Date.now()}`,
    title: 'Variantă aleatorie',
    subtitle: 'Combinație generată din Variantele I – X • Clasa a X-a, Profil Umanist',
    item1: v1.item1,
    item2: v2.item2,
    item3: v3.item3,
    item4: v4.item4,
    item5: v5.item5,
    item6: v6.item6,
    item7: v7.item7,
  };
}
