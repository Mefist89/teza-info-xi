import type { XRealVariant } from '@/lib/types';

// Clasa a X-a, Profil Real — Variantele I – X (exact 10 variante, fără problemele de programare 8–10)
export const X_REAL_VARIANTS: XRealVariant[] = [
  {
    "id": "x-real-v1",
    "title": "Varianta I",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "-301",
        "answer": "int",
        "explanation": "-301 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "2.10",
        "answer": "float",
        "explanation": "2.10 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-0.001",
        "answer": "float",
        "explanation": "-0.001 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "true",
        "answer": "bool",
        "explanation": "true este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'a'",
        "answer": "char",
        "explanation": "'a' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "12",
        "answer": "int",
        "explanation": "12 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune sau operator din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "for",
          "correctRight": "Repetă o acțiune"
        },
        {
          "left": "=",
          "correctRight": "Atribuie unei variabile o valoare"
        },
        {
          "left": "==",
          "correctRight": "Compară două valori pentru egalitate"
        },
        {
          "left": "cin >>",
          "correctRight": "Citește date de la tastatură"
        },
        {
          "left": "cout <<",
          "correctRight": "Afișează date pe ecran"
        }
      ],
      "rightOptions": [
        "Citește date de la tastatură",
        "Compară două valori pentru egalitate",
        "Afișează date pe ecran",
        "Repetă o acțiune",
        "Atribuie unei variabile o valoare"
      ]
    },
    "item3": {
      "decls": [
        "int a = 2, b = 4;",
        "float c = 2.0, d = 1.0;",
        "char q = 'a', z = 'q';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "6"
          ],
          "canonicalValue": "6",
          "explanation": "a+b → tip int, valoare 6"
        },
        {
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "10"
          ],
          "canonicalValue": "10",
          "explanation": "a+2*b → tip int, valoare 10"
        },
        {
          "expr": "b/a+1.5",
          "expectedType": "float",
          "acceptedValues": [
            "3.5",
            "3,5"
          ],
          "canonicalValue": "3.5",
          "explanation": "b/a+1.5 → tip float/double, valoare 3.5"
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
            "3.0",
            "3,0",
            "3"
          ],
          "canonicalValue": "3.0",
          "explanation": "c+d → tip float, valoare 3.0 (3)"
        },
        {
          "expr": "a%b",
          "expectedType": "int",
          "acceptedValues": [
            "2"
          ],
          "canonicalValue": "2",
          "explanation": "a%b → tip int, valoare 2"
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
      "decl": "int a = 10, b = 1;",
      "tokens": [
        {
          "text": "sqrt",
          "boxIdx": 0
        },
        {
          "text": "("
        },
        {
          "text": "trunc",
          "boxIdx": 1,
          "prefilled": 1
        },
        {
          "text": "(9.9))"
        },
        {
          "text": "-",
          "boxIdx": 2
        },
        {
          "text": "a"
        },
        {
          "text": "/",
          "boxIdx": 3
        },
        {
          "text": "b"
        },
        {
          "text": "+",
          "boxIdx": 4
        },
        {
          "text": "1"
        },
        {
          "text": ">",
          "boxIdx": 5
        },
        {
          "text": "0"
        }
      ],
      "boxCount": 6,
      "deps": [
        [
          1,
          0
        ],
        [
          0,
          2
        ],
        [
          3,
          2
        ],
        [
          2,
          4
        ],
        [
          4,
          5
        ]
      ],
      "sampleOrder": [
        2,
        1,
        4,
        3,
        5,
        6
      ],
      "acceptedValues": [
        "false",
        "0"
      ],
      "canonicalValue": "false (0)",
      "explanation": "sqrt(trunc(9.9)) - 10/1 + 1 > 0 ⇒ sqrt(9) - 10 + 1 > 0 ⇒ 3 - 10 + 1 > 0 ⇒ -6 > 0 ⇒ false (0)."
    },
    "item6": {
      "m": 6,
      "n": 3,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '*';",
          "reps": 0,
          "explanation": "i=6; condiția 6 <= 3 este falsă de la început → 0 repetări"
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '*';",
          "reps": 4,
          "explanation": "i ia valorile 3, 4, 5, 6 → 4 repetări"
        },
        {
          "code": "for (i = n; i <= m; i = i + 2) cout << '*';",
          "reps": 2,
          "explanation": "i ia valorile 3, 5 (următorul 7 > 6) → 2 repetări"
        }
      ],
      "literal": "'*'",
      "literalType": "char"
    },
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
    "id": "x-real-v2",
    "title": "Varianta II",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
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
    "item2": {
      "prompt": "Asociați fiecare noțiune din coloana A cu descrierea corespunzătoare din coloana B.",
      "leftHeader": "Coloana A – Noțiunea",
      "rightHeader": "Coloana B – Descrierea",
      "pairs": [
        {
          "left": "1. Variabilă",
          "correctRight": "B. Reprezintă o zonă de memorie în care se păstrează o valoare"
        },
        {
          "left": "2. Operator relațional",
          "correctRight": "C. Compară două valori"
        },
        {
          "left": "3. Structură repetitivă",
          "correctRight": "A. Repetă instrucțiuni în funcție de o condiție"
        },
        {
          "left": "4. Test de primalitate",
          "correctRight": "D. Verifică dacă un număr este prim"
        },
        {
          "left": "5. Instrucțiune de atribuire",
          "correctRight": "E. Atribuie unei variabile o valoare"
        }
      ],
      "rightOptions": [
        "A. Repetă instrucțiuni în funcție de o condiție",
        "B. Reprezintă o zonă de memorie în care se păstrează o valoare",
        "C. Compară două valori",
        "D. Verifică dacă un număr este prim",
        "E. Atribuie unei variabile o valoare"
      ]
    },
    "item3": {
      "decls": [
        "int a = 4, b = 8;",
        "float c = 4.0, d = 2.0;",
        "char q = 'a', z = 'a';"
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
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "20"
          ],
          "canonicalValue": "20",
          "explanation": "a+2*b → tip int, valoare 20"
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
            "6.0",
            "6,0",
            "6"
          ],
          "canonicalValue": "6.0",
          "explanation": "c+d → tip float, valoare 6.0 (6)"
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
      "decl": null,
      "tokens": [
        {
          "text": "abs",
          "boxIdx": 0
        },
        {
          "text": "(-4)"
        },
        {
          "text": "+",
          "boxIdx": 1
        },
        {
          "text": "int",
          "boxIdx": 2
        },
        {
          "text": "((7"
        },
        {
          "text": "%",
          "boxIdx": 3
        },
        {
          "text": "2"
        },
        {
          "text": "==",
          "boxIdx": 4
        },
        {
          "text": "1)"
        },
        {
          "text": "&&",
          "boxIdx": 5
        },
        {
          "text": "(5"
        },
        {
          "text": ">",
          "boxIdx": 6
        },
        {
          "text": "2))"
        }
      ],
      "boxCount": 7,
      "deps": [
        [
          0,
          1
        ],
        [
          3,
          4
        ],
        [
          4,
          5
        ],
        [
          6,
          5
        ],
        [
          5,
          2
        ],
        [
          2,
          1
        ]
      ],
      "sampleOrder": [
        1,
        7,
        6,
        2,
        3,
        5,
        4
      ],
      "acceptedValues": [
        "5"
      ],
      "canonicalValue": "5",
      "explanation": "abs(-4) + int((7%2 == 1) && (5 > 2)) = 4 + int((1 == 1) && true) = 4 + int(true) = 4 + 1 = 5."
    },
    "item6": {
      "m": 8,
      "n": 2,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '*';",
          "reps": 0,
          "explanation": "i=8; condiția 8 <= 2 este falsă → 0 repetări"
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '*';",
          "reps": 7,
          "explanation": "i ia valorile 2, 3, 4, 5, 6, 7, 8 → 7 repetări"
        },
        {
          "code": "for (i = n; i <= m; i = i + 2) cout << '*';",
          "reps": 4,
          "explanation": "i ia valorile 2, 4, 6, 8 → 4 repetări"
        }
      ],
      "literal": "'*'",
      "literalType": "char"
    },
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
    "id": "x-real-v3",
    "title": "Varianta III",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "-412",
        "answer": "int",
        "explanation": "-412 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "3.25",
        "answer": "float",
        "explanation": "3.25 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-0.05",
        "answer": "float",
        "explanation": "-0.05 are parte fracționară → float / double"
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
        "value": "78",
        "answer": "int",
        "explanation": "78 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "if",
          "correctRight": "Execută o instrucțiune dacă o condiție este adevărată"
        },
        {
          "left": "%",
          "correctRight": "Calculează restul împărțirii întregi"
        },
        {
          "left": "&&",
          "correctRight": "Returnează true dacă ambele condiții sunt adevărate"
        },
        {
          "left": "!=",
          "correctRight": "Verifică dacă două valori sunt diferite"
        },
        {
          "left": "switch",
          "correctRight": "Selectează o ramură dintre mai multe cazuri"
        }
      ],
      "rightOptions": [
        "Calculează restul împărțirii întregi",
        "Selectează o ramură dintre mai multe cazuri",
        "Verifică dacă două valori sunt diferite",
        "Execută o instrucțiune dacă o condiție este adevărată",
        "Returnează true dacă ambele condiții sunt adevărate"
      ]
    },
    "item3": {
      "decls": [
        "int a = 3, b = 9;",
        "float c = 3.5, d = 1.5;",
        "char q = 'b', z = 'e';"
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
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "21"
          ],
          "canonicalValue": "21",
          "explanation": "a+2*b → tip int, valoare 21"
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
            "5.0",
            "5,0",
            "5"
          ],
          "canonicalValue": "5.0",
          "explanation": "c+d → tip float, valoare 5.0 (5)"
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
      "decl": "int a = 12, b = 3;",
      "tokens": [
        {
          "text": "sqrt",
          "boxIdx": 0
        },
        {
          "text": "("
        },
        {
          "text": "trunc",
          "boxIdx": 1,
          "prefilled": 1
        },
        {
          "text": "(16.8))"
        },
        {
          "text": "+",
          "boxIdx": 2
        },
        {
          "text": "a"
        },
        {
          "text": "/",
          "boxIdx": 3
        },
        {
          "text": "b"
        },
        {
          "text": "-",
          "boxIdx": 4
        },
        {
          "text": "5"
        },
        {
          "text": ">",
          "boxIdx": 5
        },
        {
          "text": "0"
        }
      ],
      "boxCount": 6,
      "deps": [
        [
          1,
          0
        ],
        [
          0,
          2
        ],
        [
          3,
          2
        ],
        [
          2,
          4
        ],
        [
          4,
          5
        ]
      ],
      "sampleOrder": [
        2,
        1,
        4,
        3,
        5,
        6
      ],
      "acceptedValues": [
        "true",
        "1"
      ],
      "canonicalValue": "true (1)",
      "explanation": "sqrt(16) + 12/3 - 5 > 0 ⇒ 4 + 4 - 5 > 0 ⇒ 3 > 0 ⇒ true (1)."
    },
    "item6": {
      "m": 7,
      "n": 3,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '#';",
          "reps": 0,
          "explanation": "Pentru m=7, n=3 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '#';",
          "reps": 5,
          "explanation": "Pentru m=7, n=3 bucla se execută de 5 ori."
        },
        {
          "code": "for (i = n; i <= m; i = i + 2) cout << '#';",
          "reps": 3,
          "explanation": "Pentru m=7, n=3 bucla se execută de 3 ori."
        }
      ],
      "literal": "'#'",
      "literalType": "char"
    },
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
    "id": "x-real-v4",
    "title": "Varianta IV",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "209",
        "answer": "int",
        "explanation": "209 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "-14.5",
        "answer": "float",
        "explanation": "-14.5 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "0.004",
        "answer": "float",
        "explanation": "0.004 are parte fracționară → float / double"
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
        "value": "-63",
        "answer": "int",
        "explanation": "-63 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "||",
          "correctRight": "Returnează true dacă cel puțin o condiție este adevărată"
        },
        {
          "left": "!",
          "correctRight": "Inversează valoarea logică (true ↔ false)"
        },
        {
          "left": "++",
          "correctRight": "Mărește valoarea unei variabile cu 1"
        },
        {
          "left": "sqrt()",
          "correctRight": "Calculează rădăcina pătrată a unui număr"
        },
        {
          "left": "int",
          "correctRight": "Tip de date pentru numere întregi"
        }
      ],
      "rightOptions": [
        "Tip de date pentru numere întregi",
        "Calculează rădăcina pătrată a unui număr",
        "Mărește valoarea unei variabile cu 1",
        "Returnează true dacă cel puțin o condiție este adevărată",
        "Inversează valoarea logică (true ↔ false)"
      ]
    },
    "item3": {
      "decls": [
        "int a = 5, b = 15;",
        "float c = 6.0, d = 2.5;",
        "char q = 'x', z = 'x';"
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
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "35"
          ],
          "canonicalValue": "35",
          "explanation": "a+2*b → tip int, valoare 35"
        },
        {
          "expr": "b/a+2.5",
          "expectedType": "float",
          "acceptedValues": [
            "5.5",
            "5,5"
          ],
          "canonicalValue": "5.5",
          "explanation": "b/a+2.5 → tip float/double, valoare 5.5"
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
            "8.5",
            "8,5"
          ],
          "canonicalValue": "8.5",
          "explanation": "c+d → tip float, valoare 8.5"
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
      "decl": "int a = 15, b = 4;",
      "tokens": [
        {
          "text": "abs",
          "boxIdx": 0
        },
        {
          "text": "( 3"
        },
        {
          "text": "-",
          "boxIdx": 1
        },
        {
          "text": "8 )"
        },
        {
          "text": "+",
          "boxIdx": 2
        },
        {
          "text": "a"
        },
        {
          "text": "%",
          "boxIdx": 3
        },
        {
          "text": "b"
        },
        {
          "text": "*",
          "boxIdx": 4
        },
        {
          "text": "2"
        },
        {
          "text": "==",
          "boxIdx": 5
        },
        {
          "text": "11"
        }
      ],
      "boxCount": 6,
      "deps": [
        [
          1,
          0
        ],
        [
          0,
          2
        ],
        [
          3,
          4
        ],
        [
          4,
          2
        ],
        [
          2,
          5
        ]
      ],
      "sampleOrder": [
        2,
        1,
        5,
        3,
        4,
        6
      ],
      "acceptedValues": [
        "true",
        "1"
      ],
      "canonicalValue": "true (1)",
      "explanation": "abs(-5) + (15 % 4) * 2 == 11 ⇒ 5 + 3 * 2 == 11 ⇒ 11 == 11 ⇒ true (1)."
    },
    "item6": {
      "m": 9,
      "n": 4,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '+';",
          "reps": 0,
          "explanation": "Pentru m=9, n=4 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '+';",
          "reps": 6,
          "explanation": "Pentru m=9, n=4 bucla se execută de 6 ori."
        },
        {
          "code": "for (i = n; i <= m; i = i + 2) cout << '+';",
          "reps": 3,
          "explanation": "Pentru m=9, n=4 bucla se execută de 3 ori."
        }
      ],
      "literal": "'+'",
      "literalType": "char"
    },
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
    "id": "x-real-v5",
    "title": "Varianta V",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "-8.75",
        "answer": "float",
        "explanation": "-8.75 are parte fracționară → float / double"
      },
      {
        "letter": "b",
        "value": "512",
        "answer": "int",
        "explanation": "512 este un număr întreg → int"
      },
      {
        "letter": "c",
        "value": "-0.25",
        "answer": "float",
        "explanation": "-0.25 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'p'",
        "answer": "char",
        "explanation": "'p' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "0",
        "answer": "int",
        "explanation": "0 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "float",
          "correctRight": "Tip de date pentru numere reale cu virgulă mobilă"
        },
        {
          "left": "bool",
          "correctRight": "Tip de date pentru valori logice (true / false)"
        },
        {
          "left": "char",
          "correctRight": "Tip de date pentru un singur caracter"
        },
        {
          "left": "abs()",
          "correctRight": "Returnează valoarea absolută (modulul) unui număr"
        },
        {
          "left": "break",
          "correctRight": "Oprește executarea unei ramuri switch sau a unei bucle"
        }
      ],
      "rightOptions": [
        "Oprește executarea unei ramuri switch sau a unei bucle",
        "Tip de date pentru un singur caracter",
        "Returnează valoarea absolută (modulul) unui număr",
        "Tip de date pentru valori logice (true / false)",
        "Tip de date pentru numere reale cu virgulă mobilă"
      ]
    },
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
      "decl": "int a = 9, b = 2;",
      "tokens": [
        {
          "text": "pow",
          "boxIdx": 0
        },
        {
          "text": "(2, 3)"
        },
        {
          "text": "-",
          "boxIdx": 1
        },
        {
          "text": "a"
        },
        {
          "text": "/",
          "boxIdx": 2
        },
        {
          "text": "b"
        },
        {
          "text": "+",
          "boxIdx": 3
        },
        {
          "text": "round",
          "boxIdx": 4
        },
        {
          "text": "(2.7)"
        }
      ],
      "boxCount": 5,
      "deps": [
        [
          0,
          1
        ],
        [
          2,
          1
        ],
        [
          1,
          3
        ],
        [
          4,
          3
        ]
      ],
      "sampleOrder": [
        1,
        4,
        2,
        5,
        3
      ],
      "acceptedValues": [
        "7"
      ],
      "canonicalValue": "7",
      "explanation": "pow(2,3) - 9/2 + round(2.7) = 8 - 4 + 3 = 7."
    },
    "item6": {
      "m": 10,
      "n": 4,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '*';",
          "reps": 0,
          "explanation": "Pentru m=10, n=4 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i < m; i++) cout << '*';",
          "reps": 6,
          "explanation": "Pentru m=10, n=4 bucla se execută de 6 ori."
        },
        {
          "code": "for (i = n; i <= m; i = i + 3) cout << '*';",
          "reps": 3,
          "explanation": "Pentru m=10, n=4 bucla se execută de 3 ori."
        }
      ],
      "literal": "false",
      "literalType": "bool"
    },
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
    "id": "x-real-v6",
    "title": "Varianta VI",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "95",
        "answer": "int",
        "explanation": "95 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "-3.14",
        "answer": "float",
        "explanation": "-3.14 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "6.02",
        "answer": "float",
        "explanation": "6.02 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "true",
        "answer": "bool",
        "explanation": "true este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'?'",
        "answer": "char",
        "explanation": "'?' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "-240",
        "answer": "int",
        "explanation": "-240 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "trunc()",
          "correctRight": "Elimină partea fracționară a unui număr real"
        },
        {
          "left": "round()",
          "correctRight": "Rotunjește un număr real la cel mai apropiat întreg"
        },
        {
          "left": "pow()",
          "correctRight": "Ridică un număr la o putere dată"
        },
        {
          "left": "+=",
          "correctRight": "Adaugă o valoare la variabila existentă"
        },
        {
          "left": "<=",
          "correctRight": "Verifică dacă prima valoare este mai mică sau egală cu a doua"
        }
      ],
      "rightOptions": [
        "Adaugă o valoare la variabila existentă",
        "Verifică dacă prima valoare este mai mică sau egală cu a doua",
        "Elimină partea fracționară a unui număr real",
        "Ridică un număr la o putere dată",
        "Rotunjește un număr real la cel mai apropiat întreg"
      ]
    },
    "item3": {
      "decls": [
        "int a = 5, b = 20;",
        "float c = 8.0, d = 3.5;",
        "char q = 'k', z = 'k';"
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
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "45"
          ],
          "canonicalValue": "45",
          "explanation": "a+2*b → tip int, valoare 45"
        },
        {
          "expr": "b/a+0.5",
          "expectedType": "float",
          "acceptedValues": [
            "4.5",
            "4,5"
          ],
          "canonicalValue": "4.5",
          "explanation": "b/a+0.5 → tip float/double, valoare 4.5"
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
      "decl": "int a = 14, b = 5;",
      "tokens": [
        {
          "text": "trunc",
          "boxIdx": 0
        },
        {
          "text": "(8.9)"
        },
        {
          "text": "+",
          "boxIdx": 1
        },
        {
          "text": "a"
        },
        {
          "text": "%",
          "boxIdx": 2
        },
        {
          "text": "b"
        },
        {
          "text": "*",
          "boxIdx": 3
        },
        {
          "text": "3"
        },
        {
          "text": "-",
          "boxIdx": 4
        },
        {
          "text": "sqrt",
          "boxIdx": 5
        },
        {
          "text": "(25)"
        }
      ],
      "boxCount": 6,
      "deps": [
        [
          0,
          1
        ],
        [
          2,
          3
        ],
        [
          3,
          1
        ],
        [
          1,
          4
        ],
        [
          5,
          4
        ]
      ],
      "sampleOrder": [
        1,
        4,
        2,
        3,
        6,
        5
      ],
      "acceptedValues": [
        "15"
      ],
      "canonicalValue": "15",
      "explanation": "trunc(8.9) + (14 % 5) * 3 - sqrt(25) = 8 + 4 * 3 - 5 = 8 + 12 - 5 = 15."
    },
    "item6": {
      "m": 8,
      "n": 3,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '@';",
          "reps": 0,
          "explanation": "Pentru m=8, n=3 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '@';",
          "reps": 6,
          "explanation": "Pentru m=8, n=3 bucla se execută de 6 ori."
        },
        {
          "code": "for (i = m; i >= n; i = i - 2) cout << '@';",
          "reps": 3,
          "explanation": "Pentru m=8, n=3 bucla se execută de 3 ori."
        }
      ],
      "literal": "3.5",
      "literalType": "float"
    },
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
    "id": "x-real-v7",
    "title": "Varianta VII",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "-715",
        "answer": "int",
        "explanation": "-715 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "0.125",
        "answer": "float",
        "explanation": "0.125 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-22.4",
        "answer": "float",
        "explanation": "-22.4 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'9'",
        "answer": "char",
        "explanation": "'9' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "44",
        "answer": "int",
        "explanation": "44 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "for",
          "correctRight": "Repetă un bloc de instrucțiuni de un număr determinat de ori"
        },
        {
          "left": "if-else",
          "correctRight": "Alege între două ramuri în funcție de o condiție"
        },
        {
          "left": "cin >>",
          "correctRight": "Citește date de la tastatură"
        },
        {
          "left": "cout <<",
          "correctRight": "Afișează date pe ecran"
        },
        {
          "left": "/",
          "correctRight": "Efectuează împărțirea (întreagă sau reală)"
        }
      ],
      "rightOptions": [
        "Afișează date pe ecran",
        "Efectuează împărțirea (întreagă sau reală)",
        "Alege între două ramuri în funcție de o condiție",
        "Repetă un bloc de instrucțiuni de un număr determinat de ori",
        "Citește date de la tastatură"
      ]
    },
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
      "decl": "int a = 20, b = 6;",
      "tokens": [
        {
          "text": "sqrt",
          "boxIdx": 0
        },
        {
          "text": "("
        },
        {
          "text": "abs",
          "boxIdx": 1
        },
        {
          "text": "( 7"
        },
        {
          "text": "-",
          "boxIdx": 2
        },
        {
          "text": "16 ))"
        },
        {
          "text": "+",
          "boxIdx": 3
        },
        {
          "text": "a"
        },
        {
          "text": "/",
          "boxIdx": 4
        },
        {
          "text": "b"
        },
        {
          "text": "*",
          "boxIdx": 5
        },
        {
          "text": "2"
        }
      ],
      "boxCount": 6,
      "deps": [
        [
          2,
          1
        ],
        [
          1,
          0
        ],
        [
          0,
          3
        ],
        [
          4,
          5
        ],
        [
          5,
          3
        ]
      ],
      "sampleOrder": [
        3,
        2,
        1,
        6,
        4,
        5
      ],
      "acceptedValues": [
        "9"
      ],
      "canonicalValue": "9",
      "explanation": "sqrt(abs(-9)) + (20/6)*2 = sqrt(9) + 3*2 = 3 + 6 = 9."
    },
    "item6": {
      "m": 11,
      "n": 5,
      "loops": [
        {
          "code": "for (i = m; i < n; i++) cout << '*';",
          "reps": 0,
          "explanation": "Pentru m=11, n=5 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '*';",
          "reps": 7,
          "explanation": "Pentru m=11, n=5 bucla se execută de 7 ori."
        },
        {
          "code": "for (i = n; i <= m; i = i + 2) cout << '*';",
          "reps": 4,
          "explanation": "Pentru m=11, n=5 bucla se execută de 4 ori."
        }
      ],
      "literal": "true",
      "literalType": "bool"
    },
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
    "id": "x-real-v8",
    "title": "Varianta VIII",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "18.50",
        "answer": "float",
        "explanation": "18.50 are parte fracționară → float / double"
      },
      {
        "letter": "b",
        "value": "-92",
        "answer": "int",
        "explanation": "-92 este un număr întreg → int"
      },
      {
        "letter": "c",
        "value": "-0.4",
        "answer": "float",
        "explanation": "-0.4 are parte fracționară → float / double"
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
        "value": "600",
        "answer": "int",
        "explanation": "600 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "=",
          "correctRight": "Atribuie o valoare unei variabile"
        },
        {
          "left": "==",
          "correctRight": "Compară două valori pentru egalitate"
        },
        {
          "left": ">",
          "correctRight": "Verifică dacă prima valoare este strict mai mare decât a doua"
        },
        {
          "left": "--",
          "correctRight": "Micșorează valoarea unei variabile cu 1"
        },
        {
          "left": "default",
          "correctRight": "Ramura implicită a instrucțiunii switch"
        }
      ],
      "rightOptions": [
        "Ramura implicită a instrucțiunii switch",
        "Verifică dacă prima valoare este strict mai mare decât a doua",
        "Micșorează valoarea unei variabile cu 1",
        "Atribuie o valoare unei variabile",
        "Compară două valori pentru egalitate"
      ]
    },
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
          "expr": "a+2*b",
          "expectedType": "int",
          "acceptedValues": [
            "36"
          ],
          "canonicalValue": "36",
          "explanation": "a+2*b → tip int, valoare 36"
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
      "decl": "int a = 11, b = 3;",
      "tokens": [
        {
          "text": "( a"
        },
        {
          "text": "%",
          "boxIdx": 0
        },
        {
          "text": "b"
        },
        {
          "text": "==",
          "boxIdx": 1
        },
        {
          "text": "2 )"
        },
        {
          "text": "&&",
          "boxIdx": 2
        },
        {
          "text": "("
        },
        {
          "text": "pow",
          "boxIdx": 3
        },
        {
          "text": "(3, 2)"
        },
        {
          "text": ">",
          "boxIdx": 4
        },
        {
          "text": "8 )"
        }
      ],
      "boxCount": 5,
      "deps": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          3,
          4
        ],
        [
          4,
          2
        ]
      ],
      "sampleOrder": [
        1,
        2,
        5,
        3,
        4
      ],
      "acceptedValues": [
        "true",
        "1"
      ],
      "canonicalValue": "true (1)",
      "explanation": "(11 % 3 == 2) && (pow(3,2) > 8) ⇒ (2 == 2) && (9 > 8) ⇒ true && true ⇒ true (1)."
    },
    "item6": {
      "m": 9,
      "n": 2,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '!';",
          "reps": 0,
          "explanation": "Pentru m=9, n=2 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i < m; i++) cout << '!';",
          "reps": 7,
          "explanation": "Pentru m=9, n=2 bucla se execută de 7 ori."
        },
        {
          "code": "for (i = n; i <= m; i = i + 2) cout << '!';",
          "reps": 4,
          "explanation": "Pentru m=9, n=2 bucla se execută de 4 ori."
        }
      ],
      "literal": "'!'",
      "literalType": "char"
    },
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
    "id": "x-real-v9",
    "title": "Varianta IX",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "-1250",
        "answer": "int",
        "explanation": "-1250 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "6.75",
        "answer": "float",
        "explanation": "6.75 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "-2.08",
        "answer": "float",
        "explanation": "-2.08 are parte fracționară → float / double"
      },
      {
        "letter": "d",
        "value": "false",
        "answer": "bool",
        "explanation": "false este o valoare logică → bool"
      },
      {
        "letter": "e",
        "value": "'%'",
        "answer": "char",
        "explanation": "'%' este un singur caracter între apostroafe → char"
      },
      {
        "letter": "f",
        "value": "53",
        "answer": "int",
        "explanation": "53 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "double",
          "correctRight": "Tip de date pentru numere reale cu precizie dublă"
        },
        {
          "left": "<cmath>",
          "correctRight": "Bibliotecă ce conține funcții matematice (sqrt, pow, abs)"
        },
        {
          "left": "endl",
          "correctRight": "Trece cursorul de afișare pe rândul următor"
        },
        {
          "left": ">=",
          "correctRight": "Verifică dacă prima valoare este mai mare sau egală cu a doua"
        },
        {
          "left": "*",
          "correctRight": "Operator de înmulțire"
        }
      ],
      "rightOptions": [
        "Bibliotecă ce conține funcții matematice (sqrt, pow, abs)",
        "Operator de înmulțire",
        "Trece cursorul de afișare pe rândul următor",
        "Tip de date pentru numere reale cu precizie dublă",
        "Verifică dacă prima valoare este mai mare sau egală cu a doua"
      ]
    },
    "item3": {
      "decls": [
        "int a = 5, b = 25;",
        "float c = 6.5, d = 1.5;",
        "char q = 'p', z = 't';"
      ],
      "exprs": [
        {
          "expr": "a+b",
          "expectedType": "int",
          "acceptedValues": [
            "30"
          ],
          "canonicalValue": "30",
          "explanation": "a+b → tip int, valoare 30"
        },
        {
          "expr": "2*a+b",
          "expectedType": "int",
          "acceptedValues": [
            "35"
          ],
          "canonicalValue": "35",
          "explanation": "2*a+b → tip int, valoare 35"
        },
        {
          "expr": "b/a+3.5",
          "expectedType": "float",
          "acceptedValues": [
            "8.5",
            "8,5"
          ],
          "canonicalValue": "8.5",
          "explanation": "b/a+3.5 → tip float/double, valoare 8.5"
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
      "decl": "int a = 18, b = 4;",
      "tokens": [
        {
          "text": "round",
          "boxIdx": 0
        },
        {
          "text": "(4.6)"
        },
        {
          "text": "*",
          "boxIdx": 1
        },
        {
          "text": "2"
        },
        {
          "text": "-",
          "boxIdx": 2
        },
        {
          "text": "a"
        },
        {
          "text": "/",
          "boxIdx": 3
        },
        {
          "text": "b"
        },
        {
          "text": "+",
          "boxIdx": 4
        },
        {
          "text": "a"
        },
        {
          "text": "%",
          "boxIdx": 5
        },
        {
          "text": "b"
        }
      ],
      "boxCount": 6,
      "deps": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          3,
          2
        ],
        [
          2,
          4
        ],
        [
          5,
          4
        ]
      ],
      "sampleOrder": [
        1,
        2,
        5,
        3,
        6,
        4
      ],
      "acceptedValues": [
        "8"
      ],
      "canonicalValue": "8",
      "explanation": "round(4.6)*2 - 18/4 + 18%4 = 5*2 - 4 + 2 = 10 - 4 + 2 = 8."
    },
    "item6": {
      "m": 12,
      "n": 6,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '*';",
          "reps": 0,
          "explanation": "Pentru m=12, n=6 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '*';",
          "reps": 7,
          "explanation": "Pentru m=12, n=6 bucla se execută de 7 ori."
        },
        {
          "code": "for (i = n; i <= m; i = i + 3) cout << '*';",
          "reps": 3,
          "explanation": "Pentru m=12, n=6 bucla se execută de 3 ori."
        }
      ],
      "literal": "-0.5",
      "literalType": "float"
    },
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
    "id": "x-real-v10",
    "title": "Varianta X",
    "subtitle": "Teză semestrială • Clasa a X-a, Profil Real",
    "item1": [
      {
        "letter": "a",
        "value": "104",
        "answer": "int",
        "explanation": "104 este un număr întreg → int"
      },
      {
        "letter": "b",
        "value": "-7.60",
        "answer": "float",
        "explanation": "-7.60 are parte fracționară → float / double"
      },
      {
        "letter": "c",
        "value": "0.75",
        "answer": "float",
        "explanation": "0.75 are parte fracționară → float / double"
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
        "value": "-320",
        "answer": "int",
        "explanation": "-320 este un număr întreg → int"
      }
    ],
    "item2": {
      "prompt": "Asociați fiecare instrucțiune, operator sau noțiune din coloana din stânga cu descrierea corespunzătoare din coloana din dreapta.",
      "leftHeader": "Instrucțiuni / operatori",
      "rightHeader": "Descrieri",
      "pairs": [
        {
          "left": "<iostream>",
          "correctRight": "Bibliotecă pentru operații de intrare/ieșire (cin, cout)"
        },
        {
          "left": "return 0;",
          "correctRight": "Încheie cu succes funcția main()"
        },
        {
          "left": "if",
          "correctRight": "Evaluează o condiție logică pentru a lua o decizie"
        },
        {
          "left": "else",
          "correctRight": "Ramura executată când condiția din if este falsă"
        },
        {
          "left": "%",
          "correctRight": "Calculează restul împărțirii a două numere întregi"
        }
      ],
      "rightOptions": [
        "Ramura executată când condiția din if este falsă",
        "Calculează restul împărțirii a două numere întregi",
        "Încheie cu succes funcția main()",
        "Bibliotecă pentru operații de intrare/ieșire (cin, cout)",
        "Evaluează o condiție logică pentru a lua o decizie"
      ]
    },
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
      "decl": "int a = 17, b = 5;",
      "tokens": [
        {
          "text": "abs",
          "boxIdx": 0
        },
        {
          "text": "( 4"
        },
        {
          "text": "-",
          "boxIdx": 1
        },
        {
          "text": "10 )"
        },
        {
          "text": "+",
          "boxIdx": 2
        },
        {
          "text": "a"
        },
        {
          "text": "/",
          "boxIdx": 3
        },
        {
          "text": "b"
        },
        {
          "text": "*",
          "boxIdx": 4
        },
        {
          "text": "2"
        },
        {
          "text": "<",
          "boxIdx": 5
        },
        {
          "text": "10"
        }
      ],
      "boxCount": 6,
      "deps": [
        [
          1,
          0
        ],
        [
          0,
          2
        ],
        [
          3,
          4
        ],
        [
          4,
          2
        ],
        [
          2,
          5
        ]
      ],
      "sampleOrder": [
        2,
        1,
        5,
        3,
        4,
        6
      ],
      "acceptedValues": [
        "false",
        "0"
      ],
      "canonicalValue": "false (0)",
      "explanation": "abs(-6) + (17/5)*2 < 10 ⇒ 6 + 3*2 < 10 ⇒ 12 < 10 ⇒ false (0)."
    },
    "item6": {
      "m": 10,
      "n": 3,
      "loops": [
        {
          "code": "for (i = m; i <= n; i++) cout << '*';",
          "reps": 0,
          "explanation": "Pentru m=10, n=3 bucla se execută de 0 ori."
        },
        {
          "code": "for (i = n; i <= m; i++) cout << '*';",
          "reps": 8,
          "explanation": "Pentru m=10, n=3 bucla se execută de 8 ori."
        },
        {
          "code": "for (i = m; i >= n; i = i - 3) cout << '*';",
          "reps": 3,
          "explanation": "Pentru m=10, n=3 bucla se execută de 3 ori."
        }
      ],
      "literal": "'7'",
      "literalType": "char"
    },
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

export function generateRandomXRealVariant(): XRealVariant {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const v1 = pick(X_REAL_VARIANTS);
  const v2 = pick(X_REAL_VARIANTS);
  const v3 = pick(X_REAL_VARIANTS);
  const v4 = pick(X_REAL_VARIANTS);
  const v5 = pick(X_REAL_VARIANTS);
  const v6 = pick(X_REAL_VARIANTS);
  const v7 = pick(X_REAL_VARIANTS);
  return {
    id: `x-real-random-${Date.now()}`,
    title: 'Variantă aleatorie',
    subtitle: 'Combinație generată din Variantele I – X • Clasa a X-a, Profil Real',
    item1: v1.item1,
    item2: v2.item2,
    item3: v3.item3,
    item4: v4.item4,
    item5: v5.item5,
    item6: v6.item6,
    item7: v7.item7,
  };
}
