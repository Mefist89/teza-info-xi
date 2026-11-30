import type {
  AccessDatabase,
  AccessDataType,
  AccessQbeColumnSpec,
  AccessQueryItem,
  AccessSortOp,
  AccessTotalOp,
  AccessVariant,
} from '@/lib/types';

// ============================================================================
// 5 BAZE DE DATE ORIGINALE MS ACCESS (distincte de tezele reale de la examen)
// ============================================================================

interface DbMeta {
  db: AccessDatabase;
  // Semantic field handles for clean, zero-bug query construction
  onePk: string;
  oneCat: string; // Short Text on 1-side (e.g. NumeAutor / DenumireCat / ...)
  oneMoney: string; // Currency on 1-side (e.g. PretEditie / TaxaLivrare / TarifConsult / PretSejur / Cotizatie)
  manyPk: string; // Short Text PK on ∞-side (e.g. CodCarte c1..c5)
  manyText1: string; // Main name/title on ∞-side
  manyText2: string; // Secondary text on ∞-side (e.g. Gen / Brand / Prenume / Oras / Prenume)
  manyDate: string; // Date/Time on ∞-side
  manyNum: string; // Number on ∞-side (Pagini / Stoc / Varsta / Nopti / Punctaj)
  manyBool: string; // Yes/No on ∞-side
  manyOle: string; // OLE Object on ∞-side
  manyLink: string; // Hyperlink on ∞-side
  manyFk: string; // FK Number on ∞-side
  // Domain-realistic pools for queries
  oneCatValues: [string, string, string, string];
  manyText2Values: [string, string, string, string];
  manyPkSamples: [string, string, string, string];
  fkIds: [number, number, number, number];
  linkDomain: string; // e.g. ".ro" or "@gmail.com"
  numLabel: string; // e.g. "număr de pagini" / "stoc" / "vârsta" / "număr de nopți" / "punctaj"
  numUnit: string; // e.g. "pagini" / "bucăți" / "ani" / "nopți" / "puncte"
  numLow: number;
  numMid: number;
  numHigh: number;
  moneyLow: number;
  moneyMid: number;
  moneyHigh: number;
  boolTruePhrase: string;
  boolFalsePhrase: string;
  entityPlural: string; // e.g. "cărțile" / "produsele" / "pacienții" / "rezervările" / "sportivii"
  exactDate: [number, number, number];
  letter1: string;
  letter2: string;
  letter3: string;
  containsChar: string;
}

const DB_METAS: DbMeta[] = [
  // 1. BIBLIOTECĂ
  {
    db: {
      id: 'biblioteca',
      name: 'Bibliotecă Școlară',
      description: 'Bază de date cu edituri/autori și fondul de cărți disponibile.',
      joinField: 'IdAutor',
      oneTable: {
        name: 'Autori',
        pk: 'IdAutor',
        fields: [
          { name: 'IdAutor', type: 'AutoNumber', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'NumeAutor', type: 'Short Text', indexed: 'No' },
          { name: 'Tara', type: 'Short Text', indexed: 'No' },
          { name: 'TarifDrepturi', type: 'Currency', indexed: 'No' },
        ],
        sampleRows: [
          { IdAutor: '1', NumeAutor: 'Eminescu', Tara: 'Moldova', TarifDrepturi: '1200,00 MDL' },
          { IdAutor: '2', NumeAutor: 'Creanga', Tara: 'Romania', TarifDrepturi: '1450,00 MDL' },
          { IdAutor: '3', NumeAutor: 'Druță', Tara: 'Moldova', TarifDrepturi: '1650,00 MDL' },
          { IdAutor: '4', NumeAutor: 'Verne', Tara: 'Franta', TarifDrepturi: '1850,00 MDL' },
          { IdAutor: '5', NumeAutor: 'Doyle', Tara: 'Anglia', TarifDrepturi: '1320,00 MDL' },
        ],
      },
      manyTable: {
        name: 'Carti',
        pk: 'CodCarte',
        fk: 'IdAutor',
        fields: [
          { name: 'CodCarte', type: 'Short Text', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'Titlu', type: 'Short Text', indexed: 'No' },
          { name: 'Gen', type: 'Short Text', indexed: 'No' },
          { name: 'DataEditare', type: 'Date/Time', indexed: 'No' },
          { name: 'Pagini', type: 'Number', indexed: 'No' },
          { name: 'Disponibil', type: 'Yes/No', indexed: 'No' },
          { name: 'Coperta', type: 'OLE Object', indexed: 'No' },
          { name: 'LinkCatalog', type: 'Hyperlink', indexed: 'No' },
          { name: 'IdAutor', type: 'Number', indexed: 'Yes (Duplicates OK)', isFk: true },
        ],
        sampleRows: [
          { CodCarte: 'c1', Titlu: 'Amintiri', Gen: 'Roman', DataEditare: '15.03.2022', Pagini: '240', Disponibil: true, Coperta: 'Bitmap Image', LinkCatalog: 'https://bib.md/c1', IdAutor: '2' },
          { CodCarte: 'c2', Titlu: 'Luceafarul', Gen: 'Poezie', DataEditare: '10.06.2021', Pagini: '180', Disponibil: true, Coperta: 'Bitmap Image', LinkCatalog: 'https://bib.ro/c2', IdAutor: '1' },
          { CodCarte: 'c3', Titlu: 'Clopotnita', Gen: 'Roman', DataEditare: '22.09.2022', Pagini: '320', Disponibil: false, Coperta: 'Bitmap Image', LinkCatalog: 'https://bib.md/c3', IdAutor: '3' },
          { CodCarte: 'c4', Titlu: 'Insula', Gen: 'Aventura', DataEditare: '05.02.2023', Pagini: '410', Disponibil: true, Coperta: 'Bitmap Image', LinkCatalog: 'https://bib.ro/c4', IdAutor: '4' },
          { CodCarte: 'c5', Titlu: 'Baskerville', Gen: 'Istorie', DataEditare: '18.11.2021', Pagini: '295', Disponibil: false, Coperta: 'Bitmap Image', LinkCatalog: 'https://bib.md/c5', IdAutor: '5' },
        ],
      },
    },
    onePk: 'IdAutor',
    oneCat: 'NumeAutor',
    oneMoney: 'TarifDrepturi',
    manyPk: 'CodCarte',
    manyText1: 'Titlu',
    manyText2: 'Gen',
    manyDate: 'DataEditare',
    manyNum: 'Pagini',
    manyBool: 'Disponibil',
    manyOle: 'Coperta',
    manyLink: 'LinkCatalog',
    manyFk: 'IdAutor',
    oneCatValues: ['Eminescu', 'Creanga', 'Verne', 'Doyle'],
    manyText2Values: ['Roman', 'Poezie', 'Aventura', 'Istorie'],
    manyPkSamples: ['c1', 'c2', 'c4', 'c5'],
    fkIds: [1, 2, 3, 4],
    linkDomain: '.md',
    numLabel: 'numărul de pagini',
    numUnit: 'pagini',
    numLow: 200,
    numMid: 280,
    numHigh: 350,
    moneyLow: 1300,
    moneyMid: 1500,
    moneyHigh: 1750,
    boolTruePhrase: 'sunt disponibile',
    boolFalsePhrase: 'nu sunt disponibile',
    entityPlural: 'cărțile',
    exactDate: [15, 3, 2022],
    letter1: 'A',
    letter2: 'B',
    letter3: 'C',
    containsChar: 'a',
  },

  // 2. MAGAZIN ONLINE
  {
    db: {
      id: 'magazin',
      name: 'Magazin de Tehnică',
      description: 'Bază de date cu categorii de produse și articole din stoc.',
      joinField: 'IdCat',
      oneTable: {
        name: 'Categorii',
        pk: 'IdCat',
        fields: [
          { name: 'IdCat', type: 'AutoNumber', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'DenumireCat', type: 'Short Text', indexed: 'No' },
          { name: 'Garantie', type: 'Short Text', indexed: 'No' },
          { name: 'PretMediu', type: 'Currency', indexed: 'No' },
        ],
        sampleRows: [
          { IdCat: '1', DenumireCat: 'Laptop', Garantie: '24 luni', PretMediu: '14500,00 MDL' },
          { IdCat: '2', DenumireCat: 'Telefon', Garantie: '24 luni', PretMediu: '9800,00 MDL' },
          { IdCat: '3', DenumireCat: 'Audio', Garantie: '12 luni', PretMediu: '2400,00 MDL' },
          { IdCat: '4', DenumireCat: 'Monitor', Garantie: '36 luni', PretMediu: '5600,00 MDL' },
          { IdCat: '5', DenumireCat: 'Accesorii', Garantie: '12 luni', PretMediu: '850,00 MDL' },
        ],
      },
      manyTable: {
        name: 'Produse',
        pk: 'CodProd',
        fk: 'IdCat',
        fields: [
          { name: 'CodProd', type: 'Short Text', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'Denumire', type: 'Short Text', indexed: 'No' },
          { name: 'Brand', type: 'Short Text', indexed: 'No' },
          { name: 'DataStoc', type: 'Date/Time', indexed: 'No' },
          { name: 'Cantitate', type: 'Number', indexed: 'No' },
          { name: 'InPromotie', type: 'Yes/No', indexed: 'No' },
          { name: 'Imagine', type: 'OLE Object', indexed: 'No' },
          { name: 'PaginaWeb', type: 'Hyperlink', indexed: 'No' },
          { name: 'IdCat', type: 'Number', indexed: 'Yes (Duplicates OK)', isFk: true },
        ],
        sampleRows: [
          { CodProd: 'p1', Denumire: 'IdeaPad 5', Brand: 'Lenovo', DataStoc: '12.04.2022', Cantitate: '14', InPromotie: true, Imagine: 'Bitmap Image', PaginaWeb: 'https://shop.md/p1', IdCat: '1' },
          { CodProd: 'p2', Denumire: 'Galaxy S23', Brand: 'Samsung', DataStoc: '20.08.2022', Cantitate: '25', InPromotie: true, Imagine: 'Bitmap Image', PaginaWeb: 'https://shop.ro/p2', IdCat: '2' },
          { CodProd: 'p3', Denumire: 'AirPods', Brand: 'Apple', DataStoc: '03.11.2021', Cantitate: '8', InPromotie: false, Imagine: 'Bitmap Image', PaginaWeb: 'https://shop.md/p3', IdCat: '3' },
          { CodProd: 'p4', Denumire: 'UltraSharp', Brand: 'Dell', DataStoc: '19.01.2023', Cantitate: '6', InPromotie: false, Imagine: 'Bitmap Image', PaginaWeb: 'https://shop.ro/p4', IdCat: '4' },
          { CodProd: 'p5', Denumire: 'ThinkPad', Brand: 'Lenovo', DataStoc: '12.04.2022', Cantitate: '19', InPromotie: true, Imagine: 'Bitmap Image', PaginaWeb: 'https://shop.md/p5', IdCat: '1' },
        ],
      },
    },
    onePk: 'IdCat',
    oneCat: 'DenumireCat',
    oneMoney: 'PretMediu',
    manyPk: 'CodProd',
    manyText1: 'Denumire',
    manyText2: 'Brand',
    manyDate: 'DataStoc',
    manyNum: 'Cantitate',
    manyBool: 'InPromotie',
    manyOle: 'Imagine',
    manyLink: 'PaginaWeb',
    manyFk: 'IdCat',
    oneCatValues: ['Laptop', 'Telefon', 'Audio', 'Monitor'],
    manyText2Values: ['Lenovo', 'Samsung', 'Apple', 'Dell'],
    manyPkSamples: ['p1', 'p2', 'p4', 'p5'],
    fkIds: [1, 2, 3, 4],
    linkDomain: '.ro',
    numLabel: 'cantitatea în stoc',
    numUnit: 'unități',
    numLow: 10,
    numMid: 15,
    numHigh: 22,
    moneyLow: 2500,
    moneyMid: 6000,
    moneyHigh: 12000,
    boolTruePhrase: 'sunt în promoție',
    boolFalsePhrase: 'nu sunt în promoție',
    entityPlural: 'produsele',
    exactDate: [12, 4, 2022],
    letter1: 'A',
    letter2: 'G',
    letter3: 'L',
    containsChar: 'a',
  },

  // 3. CLINICĂ MEDICALĂ
  {
    db: {
      id: 'clinica',
      name: 'Clinică Medicală',
      description: 'Bază de date cu specialități medicale și fișele pacienților.',
      joinField: 'IdSpec',
      oneTable: {
        name: 'Specialitati',
        pk: 'IdSpec',
        fields: [
          { name: 'IdSpec', type: 'AutoNumber', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'DenumireSpec', type: 'Short Text', indexed: 'No' },
          { name: 'Cabinet', type: 'Short Text', indexed: 'No' },
          { name: 'TarifConsult', type: 'Currency', indexed: 'No' },
        ],
        sampleRows: [
          { IdSpec: '1', DenumireSpec: 'Cardiologie', Cabinet: 'C102', TarifConsult: '450,00 MDL' },
          { IdSpec: '2', DenumireSpec: 'Pediatrie', Cabinet: 'C105', TarifConsult: '350,00 MDL' },
          { IdSpec: '3', DenumireSpec: 'Neurologie', Cabinet: 'C201', TarifConsult: '520,00 MDL' },
          { IdSpec: '4', DenumireSpec: 'Oftalmologie', Cabinet: 'C204', TarifConsult: '400,00 MDL' },
          { IdSpec: '5', DenumireSpec: 'Dermatologie', Cabinet: 'C108', TarifConsult: '380,00 MDL' },
        ],
      },
      manyTable: {
        name: 'Pacienti',
        pk: 'CodPac',
        fk: 'IdSpec',
        fields: [
          { name: 'CodPac', type: 'Short Text', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'Nume', type: 'Short Text', indexed: 'No' },
          { name: 'Prenume', type: 'Short Text', indexed: 'No' },
          { name: 'DataVizita', type: 'Date/Time', indexed: 'No' },
          { name: 'Varsta', type: 'Number', indexed: 'No' },
          { name: 'Asigurat', type: 'Yes/No', indexed: 'No' },
          { name: 'FisaScanata', type: 'OLE Object', indexed: 'No' },
          { name: 'Email', type: 'Hyperlink', indexed: 'No' },
          { name: 'IdSpec', type: 'Number', indexed: 'Yes (Duplicates OK)', isFk: true },
        ],
        sampleRows: [
          { CodPac: 'm1', Nume: 'Balan', Prenume: 'Ana', DataVizita: '14.05.2022', Varsta: '34', Asigurat: true, FisaScanata: 'Bitmap Image', Email: 'ana.b@gmail.com', IdSpec: '1' },
          { CodPac: 'm2', Nume: 'Ceban', Prenume: 'Dan', DataVizita: '08.02.2022', Varsta: '12', Asigurat: true, FisaScanata: 'Bitmap Image', Email: 'dan.c@mail.md', IdSpec: '2' },
          { CodPac: 'm3', Nume: 'Duca', Prenume: 'Elena', DataVizita: '21.09.2022', Varsta: '56', Asigurat: false, FisaScanata: 'Bitmap Image', Email: 'elena@gmail.com', IdSpec: '3' },
          { CodPac: 'm4', Nume: 'Rusu', Prenume: 'Ion', DataVizita: '14.05.2022', Varsta: '41', Asigurat: true, FisaScanata: 'Bitmap Image', Email: 'ion.r@yahoo.com', IdSpec: '4' },
          { CodPac: 'm5', Nume: 'Moraru', Prenume: 'Maria', DataVizita: '10.01.2023', Varsta: '28', Asigurat: false, FisaScanata: 'Bitmap Image', Email: 'maria@gmail.com', IdSpec: '1' },
        ],
      },
    },
    onePk: 'IdSpec',
    oneCat: 'DenumireSpec',
    oneMoney: 'TarifConsult',
    manyPk: 'CodPac',
    manyText1: 'Nume',
    manyText2: 'Prenume',
    manyDate: 'DataVizita',
    manyNum: 'Varsta',
    manyBool: 'Asigurat',
    manyOle: 'FisaScanata',
    manyLink: 'Email',
    manyFk: 'IdSpec',
    oneCatValues: ['Cardiologie', 'Pediatrie', 'Neurologie', 'Oftalmologie'],
    manyText2Values: ['Ana', 'Dan', 'Elena', 'Ion'],
    manyPkSamples: ['m1', 'm2', 'm3', 'm5'],
    fkIds: [1, 2, 3, 4],
    linkDomain: '@gmail.com',
    numLabel: 'vârsta',
    numUnit: 'ani',
    numLow: 20,
    numMid: 35,
    numHigh: 50,
    moneyLow: 380,
    moneyMid: 430,
    moneyHigh: 490,
    boolTruePhrase: 'au poliță de asigurare (Asigurat)',
    boolFalsePhrase: 'nu sunt asigurați',
    entityPlural: 'pacienții',
    exactDate: [14, 5, 2022],
    letter1: 'B',
    letter2: 'C',
    letter3: 'C',
    containsChar: 'a',
  },

  // 4. AGENȚIE DE TURISM
  {
    db: {
      id: 'turism',
      name: 'Agenție de Turism',
      description: 'Bază de date cu destinații turistice și rezervările clienților.',
      joinField: 'IdDest',
      oneTable: {
        name: 'Destinatii',
        pk: 'IdDest',
        fields: [
          { name: 'IdDest', type: 'AutoNumber', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'Tara', type: 'Short Text', indexed: 'No' },
          { name: 'Oras', type: 'Short Text', indexed: 'No' },
          { name: 'PretSejur', type: 'Currency', indexed: 'No' },
        ],
        sampleRows: [
          { IdDest: '1', Tara: 'Grecia', Oras: 'Atena', PretSejur: '650,00 EUR' },
          { IdDest: '2', Tara: 'Italia', Oras: 'Roma', PretSejur: '820,00 EUR' },
          { IdDest: '3', Tara: 'Spania', Oras: 'Barcelona', PretSejur: '910,00 EUR' },
          { IdDest: '4', Tara: 'Austria', Oras: 'Viena', PretSejur: '540,00 EUR' },
          { IdDest: '5', Tara: 'Turcia', Oras: 'Antalya', PretSejur: '720,00 EUR' },
        ],
      },
      manyTable: {
        name: 'Rezervari',
        pk: 'CodRez',
        fk: 'IdDest',
        fields: [
          { name: 'CodRez', type: 'Short Text', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'Client', type: 'Short Text', indexed: 'No' },
          { name: 'Transport', type: 'Short Text', indexed: 'No' },
          { name: 'DataPlecare', type: 'Date/Time', indexed: 'No' },
          { name: 'Nopti', type: 'Number', indexed: 'No' },
          { name: 'AllInclusive', type: 'Yes/No', indexed: 'No' },
          { name: 'Voucher', type: 'OLE Object', indexed: 'No' },
          { name: 'EmailClient', type: 'Hyperlink', indexed: 'No' },
          { name: 'IdDest', type: 'Number', indexed: 'Yes (Duplicates OK)', isFk: true },
        ],
        sampleRows: [
          { CodRez: 'r1', Client: 'Albu', Transport: 'Avion', DataPlecare: '18.06.2022', Nopti: '7', AllInclusive: true, Voucher: 'Bitmap Image', EmailClient: 'albu@gmail.com', IdDest: '1' },
          { CodRez: 'r2', Client: 'Botnaru', Transport: 'Autocar', DataPlecare: '05.07.2022', Nopti: '5', AllInclusive: false, Voucher: 'Bitmap Image', EmailClient: 'botnaru@mail.md', IdDest: '2' },
          { CodRez: 'r3', Client: 'Cozma', Transport: 'Avion', DataPlecare: '18.06.2022', Nopti: '10', AllInclusive: true, Voucher: 'Bitmap Image', EmailClient: 'cozma@gmail.com', IdDest: '3' },
          { CodRez: 'r4', Client: 'Lungu', Transport: 'Tren', DataPlecare: '12.12.2022', Nopti: '4', AllInclusive: false, Voucher: 'Bitmap Image', EmailClient: 'lungu@yahoo.com', IdDest: '4' },
          { CodRez: 'r5', Client: 'Popa', Transport: 'Avion', DataPlecare: '25.08.2022', Nopti: '8', AllInclusive: true, Voucher: 'Bitmap Image', EmailClient: 'popa@gmail.com', IdDest: '5' },
        ],
      },
    },
    onePk: 'IdDest',
    oneCat: 'Tara',
    oneMoney: 'PretSejur',
    manyPk: 'CodRez',
    manyText1: 'Client',
    manyText2: 'Transport',
    manyDate: 'DataPlecare',
    manyNum: 'Nopti',
    manyBool: 'AllInclusive',
    manyOle: 'Voucher',
    manyLink: 'EmailClient',
    manyFk: 'IdDest',
    oneCatValues: ['Grecia', 'Italia', 'Spania', 'Austria'],
    manyText2Values: ['Avion', 'Autocar', 'Tren', 'Avion'],
    manyPkSamples: ['r1', 'r2', 'r4', 'r5'],
    fkIds: [1, 2, 3, 4],
    linkDomain: '@gmail.com',
    numLabel: 'numărul de nopți',
    numUnit: 'nopți',
    numLow: 5,
    numMid: 7,
    numHigh: 9,
    moneyLow: 600,
    moneyMid: 750,
    moneyHigh: 880,
    boolTruePhrase: 'au pachet AllInclusive',
    boolFalsePhrase: 'nu au AllInclusive',
    entityPlural: 'rezervările',
    exactDate: [18, 6, 2022],
    letter1: 'A',
    letter2: 'B',
    letter3: 'G',
    containsChar: 'a',
  },

  // 5. CLUB SPORTIV
  {
    db: {
      id: 'sport',
      name: 'Club Sportiv',
      description: 'Bază de date cu secții sportive și sportivii înscriși la competiții.',
      joinField: 'IdSectie',
      oneTable: {
        name: 'Sectii',
        pk: 'IdSectie',
        fields: [
          { name: 'IdSectie', type: 'AutoNumber', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'DenumireSectie', type: 'Short Text', indexed: 'No' },
          { name: 'Antrenor', type: 'Short Text', indexed: 'No' },
          { name: 'Cotizatie', type: 'Currency', indexed: 'No' },
        ],
        sampleRows: [
          { IdSectie: '1', DenumireSectie: 'Atletism', Antrenor: 'Sirbu', Cotizatie: '400,00 MDL' },
          { IdSectie: '2', DenumireSectie: 'Tenis', Antrenor: 'Gutu', Cotizatie: '650,00 MDL' },
          { IdSectie: '3', DenumireSectie: 'Natatie', Antrenor: 'Toma', Cotizatie: '550,00 MDL' },
          { IdSectie: '4', DenumireSectie: 'Sah', Antrenor: 'Vlas', Cotizatie: '300,00 MDL' },
          { IdSectie: '5', DenumireSectie: 'Baschet', Antrenor: 'Lupu', Cotizatie: '480,00 MDL' },
        ],
      },
      manyTable: {
        name: 'Sportivi',
        pk: 'CodSportiv',
        fk: 'IdSectie',
        fields: [
          { name: 'CodSportiv', type: 'Short Text', indexed: 'Yes (No Duplicates)', isPk: true },
          { name: 'Nume', type: 'Short Text', indexed: 'No' },
          { name: 'Prenume', type: 'Short Text', indexed: 'No' },
          { name: 'DataInscriere', type: 'Date/Time', indexed: 'No' },
          { name: 'Punctaj', type: 'Number', indexed: 'No' },
          { name: 'Legitimat', type: 'Yes/No', indexed: 'No' },
          { name: 'Foto', type: 'OLE Object', indexed: 'No' },
          { name: 'ContactEmail', type: 'Hyperlink', indexed: 'No' },
          { name: 'IdSectie', type: 'Number', indexed: 'Yes (Duplicates OK)', isFk: true },
        ],
        sampleRows: [
          { CodSportiv: 's1', Nume: 'Cibotari', Prenume: 'Vlad', DataInscriere: '10.03.2022', Punctaj: '88', Legitimat: true, Foto: 'Bitmap Image', ContactEmail: 'vlad@sport.md', IdSectie: '1' },
          { CodSportiv: 's2', Nume: 'Danila', Prenume: 'Sofia', DataInscriere: '22.05.2022', Punctaj: '95', Legitimat: true, Foto: 'Bitmap Image', ContactEmail: 'sofia@gmail.com', IdSectie: '2' },
          { CodSportiv: 's3', Nume: 'Enache', Prenume: 'Radu', DataInscriere: '10.03.2022', Punctaj: '72', Legitimat: false, Foto: 'Bitmap Image', ContactEmail: 'radu@sport.md', IdSectie: '3' },
          { CodSportiv: 's4', Nume: 'Ganea', Prenume: 'Ilinca', DataInscriere: '14.09.2021', Punctaj: '91', Legitimat: true, Foto: 'Bitmap Image', ContactEmail: 'ilinca@gmail.com', IdSectie: '4' },
          { CodSportiv: 's5', Nume: 'Munteanu', Prenume: 'Mihai', DataInscriere: '03.02.2023', Punctaj: '64', Legitimat: false, Foto: 'Bitmap Image', ContactEmail: 'mihai@sport.md', IdSectie: '2' },
        ],
      },
    },
    onePk: 'IdSectie',
    oneCat: 'DenumireSectie',
    oneMoney: 'Cotizatie',
    manyPk: 'CodSportiv',
    manyText1: 'Nume',
    manyText2: 'Prenume',
    manyDate: 'DataInscriere',
    manyNum: 'Punctaj',
    manyBool: 'Legitimat',
    manyOle: 'Foto',
    manyLink: 'ContactEmail',
    manyFk: 'IdSectie',
    oneCatValues: ['Atletism', 'Tenis', 'Natatie', 'Sah'],
    manyText2Values: ['Vlad', 'Sofia', 'Radu', 'Ilinca'],
    manyPkSamples: ['s1', 's2', 's4', 's5'],
    fkIds: [1, 2, 3, 4],
    linkDomain: '@sport.md',
    numLabel: 'punctajul',
    numUnit: 'puncte',
    numLow: 70,
    numMid: 82,
    numHigh: 90,
    moneyLow: 350,
    moneyMid: 480,
    moneyHigh: 600,
    boolTruePhrase: 'sunt legitimați',
    boolFalsePhrase: 'nu sunt legitimați',
    entityPlural: 'sportivii',
    exactDate: [10, 3, 2022],
    letter1: 'C',
    letter2: 'D',
    letter3: 'A',
    containsChar: 'a',
  },
];

// ============================================================================
// FUNCȚII ȘI OPERATORI STANDARD MS ACCESS (pentru 3c)
// ============================================================================
const ACCESS_FUNC_BANK: { left: string; desc: string }[] = [
  { left: 'Between', desc: 'Stabilește dacă o valoare numerică sau de tip dată aparține unui interval' },
  { left: 'Date()', desc: 'Afișează data curentă a sistemului' },
  { left: 'Max()', desc: 'Stabilește valoarea cea mai mare a unui câmp' },
  { left: 'Min()', desc: 'Stabilește valoarea cea mai mică a unui câmp' },
  { left: 'Avg()', desc: 'Calculează media aritmetică a valorilor unui câmp numeric' },
  { left: 'Count()', desc: 'Determină numărul de înregistrări (elemente) dintr-un grup sau tabel' },
  { left: 'Sum()', desc: 'Calculează suma valorilor numerice dintr-un câmp' },
  { left: 'Like', desc: 'Compară un șir de caractere cu un șablon folosind metacaractere (*, ?)' },
];

const REAL_DESIGN_COMP_BANK: {
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}[] = [
  {
    prompt: 'Bifați componenta din definirea unui câmp (Design View) care este obligatorie:',
    options: ['Data Type', 'Description'],
    correct: 'Data Type',
    explanation: 'La definirea unui câmp în Table Design View, Field Name și Data Type sunt obligatorii; Description este opțională.',
  },
  {
    prompt: 'Bifați componenta din definirea unui câmp (Design View) care este obligatorie:',
    options: ['Field Name', 'Description'],
    correct: 'Field Name',
    explanation: 'Numele câmpului (Field Name) și tipul de date (Data Type) sunt obligatorii; Description este doar un comentariu opțional.',
  },
  {
    prompt: 'Bifați componenta care stabilește unicitatea fiecărei înregistrări dintr-un tabel:',
    options: ['Primary Key', 'Caption'],
    correct: 'Primary Key',
    explanation: 'Cheia primară (Primary Key) identifică unic fiecare înregistrare și nu admite valori duplicate sau Null.',
  },
];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function fmtDate(d: [number, number, number]): string {
  const dd = String(d[0]).padStart(2, '0');
  const mm = String(d[1]).padStart(2, '0');
  return `${dd}.${mm}.${d[2]}`;
}

function fieldsOfType(db: AccessDatabase, type: AccessDataType): string[] {
  const all = [...db.oneTable.fields, ...db.manyTable.fields];
  return all.filter((f) => f.type === type).map((f) => f.name);
}

function col(spec: AccessQbeColumnSpec): AccessQbeColumnSpec {
  return spec;
}

// ============================================================================
// BUILDER: CLASA A XII-A — PROFIL REAL (26 puncte: 3a=4p, 3b=1p, 3c=3p, 3d=18p)
// ============================================================================
function buildRealVariant(
  dbIdx: number,
  seed: number,
  id: string,
  title: string,
  subtitle: string
): AccessVariant {
  const rng = mulberry32(seed);
  const m = DB_METAS[dbIdx % DB_METAS.length];
  const { db } = m;
  const T1 = db.oneTable.name;
  const T2 = db.manyTable.name;

  // 3a: 4 tipuri de date (4 x 1p = 4p)
  const realTypePool: AccessDataType[] = [
    'Yes/No',
    'OLE Object',
    'Hyperlink',
    'Date/Time',
    'AutoNumber',
    'Currency',
    'Number',
  ];
  const chosenTypes = shuffleWithRng(realTypePool, rng).slice(0, 4);
  const partA = chosenTypes.map((dt) => {
    const accepted = fieldsOfType(db, dt);
    return {
      dataType: dt,
      acceptedFields: accepted,
      explanation: `Câmp(uri) de tip ${dt}: ${accepted.join(', ')}.`,
    };
  });

  // 3b: 1 componentă obligatorie Design View (1p)
  const partBReal = REAL_DESIGN_COMP_BANK[seed % REAL_DESIGN_COMP_BANK.length];

  // 3c: 3 funcții/operatori standard (3 x 1p = 3p)
  const chosenFuncs = shuffleWithRng(ACCESS_FUNC_BANK, rng).slice(0, 3);
  const partC = {
    prompt:
      'Uniți fiecare funcție sau operator standard din stânga cu descrierea corespunzătoare din dreapta:',
    pairs: chosenFuncs.map((f) => ({ left: f.left, correctRight: f.desc })),
    rightOptions: shuffleWithRng(
      chosenFuncs.map((f) => f.desc),
      rng
    ),
  };

  // Pick randomized values within domain
  const [c0, c1, c2, c3] = m.oneCatValues;
  const [t2a, t2b] = m.manyText2Values;
  const numThresh = m.numLow + Math.floor(rng() * 3) * Math.max(1, Math.round((m.numMid - m.numLow) / 2));
  const afterDate: [number, number, number] = [10, 5 + Math.floor(rng() * 4), 2022];
  const aggChoice: { op: AccessTotalOp; ro: string } =
    seed % 2 === 0
      ? { op: 'Avg', ro: 'media valorilor' }
      : { op: 'Max', ro: 'valoarea maximă' };

  const queries: AccessQueryItem[] = [
    // Q1: 4 fields, 1 hidden (Show=false) + Or on 2 values + Desc sort
    {
      num: 1,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.oneCat}, ${m.manyText1}, ${m.manyText2} și ${m.manyNum};`,
        `va afișa datele numai din trei câmpuri: ${m.manyText1}, ${m.manyText2} și ${m.manyNum};`,
        `vor fi selectate numai înregistrările care au ${m.oneCat} egal cu ${c0} sau ${c1} (câmpul ${m.oneCat});`,
        `înregistrările vor fi sortate descendent după datele câmpului ${m.manyNum}.`,
      ],
      columns: [
        col({
          field: m.oneCat,
          table: T1,
          sort: '',
          show: false,
          criteria: { kind: 'eqText', values: [c0, c1] },
          canonicalCriteria: `"${c0}" Or "${c1}"`,
        }),
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyNum, table: T2, sort: 'Descending', show: true, criteria: null, canonicalCriteria: '' }),
      ],
      explanation: `Câmpul ${m.oneCat} are Show DEBIFAT și criteriul "${c0}" Or "${c1}"; sortare Descending pe ${m.manyNum}.`,
    },

    // Q2: 4 fields, boolean hidden (Show=false) + exact text + Asc sort
    {
      num: 2,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.oneCat}, ${m.manyText2} și ${m.manyBool};`,
        `va afișa datele numai din trei câmpuri: ${m.manyText1}, ${m.oneCat} și ${m.manyText2};`,
        `vor fi selectate numai ${m.entityPlural} care au ${m.oneCat} egal cu ${c1} (câmpul ${m.oneCat}) și care ${m.boolTruePhrase} (câmpul ${m.manyBool});`,
        `înregistrările vor fi sortate ascendent după datele câmpului ${m.manyText1}.`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: 'Ascending', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.oneCat,
          table: T1,
          sort: '',
          show: true,
          criteria: { kind: 'eqText', values: [c1] },
          canonicalCriteria: `"${c1}"`,
        }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyBool,
          table: T2,
          sort: '',
          show: false,
          criteria: { kind: 'bool', value: true },
          canonicalCriteria: 'True',
        }),
      ],
      explanation: `${m.manyBool} are Show DEBIFAT și criteriul True (sau Yes); ${m.oneCat} are "${c1}"; sortare Ascending pe ${m.manyText1}.`,
    },

    // Q3: 3 fields, Like "*a*", Asc sort by Date
    {
      num: 3,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.oneCat} și ${m.manyDate};`,
        `vor fi selectate numai înregistrările la care ${m.manyText1} conține litera '${m.containsChar}' (câmpul ${m.manyText1});`,
        `înregistrările vor fi sortate ascendent după datele câmpului ${m.manyDate}.`,
      ],
      columns: [
        col({
          field: m.manyText1,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'like', patterns: [`*${m.containsChar}*`] },
          canonicalCriteria: `Like "*${m.containsChar}*"`,
        }),
        col({ field: m.oneCat, table: T1, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyDate, table: T2, sort: 'Ascending', show: true, criteria: null, canonicalCriteria: '' }),
      ],
      explanation: `Pentru „conține litera '${m.containsChar}'” se folosește Like "*${m.containsChar}*"; sortare Ascending pe ${m.manyDate}.`,
    },

    // Q4: 4 fields, OLE hidden (Show=false), exact text + Hyperlink Like "*domain*", Desc sort
    {
      num: 4,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.oneCat}, ${m.manyText1}, ${m.manyOle} și ${m.manyLink};`,
        `va afișa datele numai din trei câmpuri: ${m.oneCat}, ${m.manyText1} și ${m.manyLink};`,
        `vor fi selectate numai înregistrările care au ${m.oneCat} egal cu ${c0} (câmpul ${m.oneCat}) și la care ${m.manyLink} conține „${m.linkDomain}” (câmpul ${m.manyLink});`,
        `înregistrările vor fi sortate descendent după datele câmpului ${m.manyText1}.`,
      ],
      columns: [
        col({
          field: m.oneCat,
          table: T1,
          sort: '',
          show: true,
          criteria: { kind: 'eqText', values: [c0] },
          canonicalCriteria: `"${c0}"`,
        }),
        col({ field: m.manyText1, table: T2, sort: 'Descending', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyOle, table: T2, sort: '', show: false, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyLink,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'like', patterns: [`*${m.linkDomain}*`] },
          canonicalCriteria: `Like "*${m.linkDomain}*"`,
        }),
      ],
      explanation: `${m.manyOle} are Show DEBIFAT; ${m.manyLink} folosește Like "*${m.linkDomain}*"; sortare Descending pe ${m.manyText1}.`,
    },

    // Q5: 4 fields, 1 hidden, exact Date
    {
      num: 5,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.oneCat} și ${m.manyDate};`,
        `va afișa datele numai din trei câmpuri: ${m.manyText1}, ${m.manyText2} și ${m.manyDate};`,
        `vor fi selectate numai înregistrările care au ${m.oneCat} egal cu ${c0} (câmpul ${m.oneCat}) și data exactă ${fmtDate(m.exactDate)} (câmpul ${m.manyDate});`,
        `înregistrările vor fi sortate ascendent după datele câmpului ${m.manyText1}.`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: 'Ascending', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.oneCat,
          table: T1,
          sort: '',
          show: false,
          criteria: { kind: 'eqText', values: [c0] },
          canonicalCriteria: `"${c0}"`,
        }),
        col({
          field: m.manyDate,
          table: T2,
          sort: '',
          show: true,
          criteria: {
            kind: 'dateCmp',
            op: '=',
            day: m.exactDate[0],
            month: m.exactDate[1],
            year: m.exactDate[2],
          },
          canonicalCriteria: `#${fmtDate(m.exactDate)}#`,
        }),
      ],
      explanation: `Data exactă se scrie #${fmtDate(m.exactDate)}# (sau = #${fmtDate(m.exactDate)}#); ${m.oneCat} are Show DEBIFAT.`,
    },

    // Q6: 4 fields, 1 hidden, Date after > #...#
    {
      num: 6,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.oneCat} și ${m.manyDate};`,
        `va afișa datele numai din trei câmpuri: ${m.manyText1}, ${m.manyText2} și ${m.manyDate};`,
        `vor fi selectate numai înregistrările care au ${m.oneCat} egal cu ${c2} (câmpul ${m.oneCat}) și data după ${fmtDate(afterDate)} (câmpul ${m.manyDate});`,
        `înregistrările vor fi sortate descendent după datele câmpului ${m.manyDate}.`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.oneCat,
          table: T1,
          sort: '',
          show: false,
          criteria: { kind: 'eqText', values: [c2] },
          canonicalCriteria: `"${c2}"`,
        }),
        col({
          field: m.manyDate,
          table: T2,
          sort: 'Descending',
          show: true,
          criteria: {
            kind: 'dateCmp',
            op: '>',
            day: afterDate[0],
            month: afterDate[1],
            year: afterDate[2],
          },
          canonicalCriteria: `> #${fmtDate(afterDate)}#`,
        }),
      ],
      explanation: `„După data ${fmtDate(afterDate)}” corespunde criteriului > #${fmtDate(afterDate)}#; ${m.oneCat} are Show DEBIFAT.`,
    },

    // Q7: 4 fields, 1 hidden (Or on 2 values), numeric >= threshold, Desc sort
    {
      num: 7,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.oneCat}, ${m.manyText1}, ${m.manyText2} și ${m.manyNum};`,
        `va afișa datele numai din trei câmpuri: ${m.manyText1}, ${m.manyText2} și ${m.manyNum};`,
        `vor fi selectate numai înregistrările care au ${m.oneCat} egal cu ${c1} sau ${c3} (câmpul ${m.oneCat}) și ${m.numLabel} mai mare sau egal cu ${numThresh} (câmpul ${m.manyNum});`,
        `înregistrările vor fi sortate descendent după datele câmpului ${m.manyNum}.`,
      ],
      columns: [
        col({
          field: m.oneCat,
          table: T1,
          sort: '',
          show: false,
          criteria: { kind: 'eqText', values: [c1, c3] },
          canonicalCriteria: `"${c1}" Or "${c3}"`,
        }),
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyNum,
          table: T2,
          sort: 'Descending',
          show: true,
          criteria: { kind: 'numCmp', op: '>=', value: numThresh },
          canonicalCriteria: `>= ${numThresh}`,
        }),
      ],
      explanation: `„Mai mare sau egal cu ${numThresh}” → >= ${numThresh}; ${m.oneCat} are Show DEBIFAT și criteriul "${c1}" Or "${c3}".`,
    },

    // Q8 (Totals): Group By + exact filter + Avg / Max
    {
      num: 8,
      usesTotals: true,
      bullets: [
        `va conține câmpurile ${m.oneCat} și ${m.manyNum} (cu rândul Totals activat);`,
        `vor fi selectate numai înregistrările care au ${m.oneCat} egal cu ${c0} (câmpul ${m.oneCat}) și se va calcula ${aggChoice.ro} pentru câmpul ${m.manyNum}.`,
      ],
      columns: [
        col({
          field: m.oneCat,
          table: T1,
          total: 'Group By',
          sort: '',
          show: true,
          criteria: { kind: 'eqText', values: [c0] },
          canonicalCriteria: `"${c0}"`,
        }),
        col({
          field: m.manyNum,
          table: T2,
          total: aggChoice.op,
          sort: '',
          show: true,
          criteria: null,
          canonicalCriteria: '',
        }),
      ],
      explanation: `Interogare de agregare (Totals): Group By pe ${m.oneCat} cu criteriul "${c0}" și ${aggChoice.op} pe ${m.manyNum}.`,
    },

    // Q9 (Totals): Count on PK + Group By with Or (2 values)
    {
      num: 9,
      usesTotals: true,
      bullets: [
        `va conține câmpurile ${m.manyPk} și ${m.oneCat} (cu rândul Totals activat);`,
        `va determina numărul de înregistrări (câmpul ${m.manyPk}) pentru fiecare din valorile ${c0} sau ${c2} (câmpul ${m.oneCat}).`,
      ],
      columns: [
        col({
          field: m.manyPk,
          table: T2,
          total: 'Count',
          sort: '',
          show: true,
          criteria: null,
          canonicalCriteria: '',
        }),
        col({
          field: m.oneCat,
          table: T1,
          total: 'Group By',
          sort: '',
          show: true,
          criteria: { kind: 'eqText', values: [c0, c2] },
          canonicalCriteria: `"${c0}" Or "${c2}"`,
        }),
      ],
      explanation: `Pentru numărarea înregistrărilor pe grupuri: Count pe ${m.manyPk} și Group By pe ${m.oneCat} cu criteriul "${c0}" Or "${c2}".`,
    },
  ];

  // Ensure unused variable warning doesn't happen
  void t2a;
  void t2b;

  return {
    id,
    profile: 'xii-real',
    title,
    subtitle,
    maxPoints: 26,
    db,
    partA,
    partBReal,
    partC,
    queries,
  };
}

// ============================================================================
// BUILDER: CLASA A XII-A — PROFIL UMANIST (34 p.: 3a=7p, 3b=4p, 3c=4p, 3d=1p, 3e=18p)
// ============================================================================
function buildUmanVariant(
  dbIdx: number,
  seed: number,
  id: string,
  title: string,
  subtitle: string
): AccessVariant {
  const rng = mulberry32(seed);
  const m = DB_METAS[dbIdx % DB_METAS.length];
  const { db } = m;
  const T1 = db.oneTable.name;
  const T2 = db.manyTable.name;

  // 3a: 7 tipuri de date (7 x 1p = 7p — exact ca în teza XII Uman!)
  const umanTypes: AccessDataType[] = shuffleWithRng(
    ['Yes/No', 'OLE Object', 'Date/Time', 'AutoNumber', 'Currency', 'Short Text', 'Number'],
    rng
  );
  const partA = umanTypes.map((dt) => {
    const accepted = fieldsOfType(db, dt);
    return {
      dataType: dt,
      acceptedFields: accepted,
      explanation: `Câmp(uri) de tip ${dt}: ${accepted.join(', ')}.`,
    };
  });

  // 3b: Proprietatea Indexed pentru 4 câmpuri din tabelul ∞ (4 x 1p = 4p)
  const indexedFields = shuffleWithRng(
    [
      {
        field: m.manyPk,
        correct: 'Yes (No Duplicates)' as const,
        explanation: `${m.manyPk} este cheie primară (Primary Key) → obligatoriu Yes (No Duplicates).`,
      },
      {
        field: m.manyFk,
        correct: 'Yes (Duplicates OK)' as const,
        explanation: `${m.manyFk} este cheie externă (Foreign Key, partea ∞ a relației 1:∞) → Yes (Duplicates OK).`,
      },
      {
        field: m.manyNum,
        correct: 'No' as const,
        explanation: `${m.manyNum} este un câmp numeric obișnuit, neindexat → No.`,
      },
      {
        field: m.manyOle,
        correct: 'No' as const,
        explanation: `${m.manyOle} este de tip OLE Object (nu se indexează în Access) → No.`,
      },
    ],
    rng
  );

  const partBUman = {
    prompt: `Asociați fiecare câmp din tabelul ${T2} cu valoarea corespunzătoare a proprietății Indexed (o valoare din dreapta poate fi utilizată de mai multe ori):`,
    fields: indexedFields,
  };

  // 3c: 4 funcții/operatori standard (4 x 1p = 4p)
  const chosenFuncs = shuffleWithRng(ACCESS_FUNC_BANK, rng).slice(0, 4);
  const partC = {
    prompt:
      'Asociați fiecare funcție sau operator standard din stânga cu descrierea corespunzătoare din dreapta:',
    pairs: chosenFuncs.map((f) => ({ left: f.left, correctRight: f.desc })),
    rightOptions: shuffleWithRng(
      chosenFuncs.map((f) => f.desc),
      rng
    ),
  };

  // 3d: 2 componente în zona de descriere a structurii tabelului (Design View) (2 x 0.5p = 1p)
  const distractor = seed % 2 === 0 ? 'Totals' : 'Criteria';
  const partDUman = {
    prompt:
      'Bifați două componente care se găsesc în zona pentru descrierea structurii tabelului (regimul Table Design View):',
    options: shuffleWithRng(['Field Name', 'Data Type', distractor], rng),
    correctSet: ['Field Name', 'Data Type'],
    explanation: `În Table Design View coloanele structurii sunt Field Name, Data Type și Description (${distractor} aparține grilei Query Design View).`,
  };

  // Varied thresholds & dates
  const dBefore1: [number, number, number] = [1, 1 + (seed % 3), 2023];
  const dAfter6: [number, number, number] = [10, 4 + (seed % 4), 2021];
  const dBetween1: [number, number, number] = [10, 5, 2021];
  const dBetween2: [number, number, number] = [1, 3 + (seed % 3), 2023];
  const dOrBefore: [number, number, number] = [15 + (seed % 5), 2, 2022];
  const dOrAfter: [number, number, number] = [10 + (seed % 5), 3, 2022];

  const [pk1, , pk3, pk4] = m.manyPkSamples;
  const fkPair: [number, number] =
    seed % 2 === 0 ? [m.fkIds[0], m.fkIds[2]] : [m.fkIds[1], m.fkIds[3]];
  const pkPair: [string, string] = seed % 2 === 0 ? [pk1, pk4] : [pk3, pk4];

  const sortDir1: AccessSortOp = 'Descending';

  const queries: AccessQueryItem[] = [
    // Q1: 3 fields, Like "L1*" Or Like "L2*", Date < #...#, Desc
    {
      num: 1,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2} și ${m.manyDate};`,
        `va afișa înregistrările la care ${m.manyText1} începe cu litera ${m.letter1} sau litera ${m.letter2} (câmpul ${m.manyText1}) și data este până la ${fmtDate(dBefore1)} (câmpul ${m.manyDate});`,
        `înregistrările vor fi sortate descendent după datele câmpului ${m.manyText1}.`,
      ],
      columns: [
        col({
          field: m.manyText1,
          table: T2,
          sort: sortDir1,
          show: true,
          criteria: { kind: 'like', patterns: [`${m.letter1}*`, `${m.letter2}*`] },
          canonicalCriteria: `Like "${m.letter1}*" Or Like "${m.letter2}*"`,
        }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyDate,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'dateCmp', op: '<', day: dBefore1[0], month: dBefore1[1], year: dBefore1[2] },
          canonicalCriteria: `< #${fmtDate(dBefore1)}#`,
        }),
      ],
      explanation: `Începe cu ${m.letter1} sau ${m.letter2} → Like "${m.letter1}*" Or Like "${m.letter2}*"; până la data → < #${fmtDate(dBefore1)}#.`,
    },

    // Q2: 3 fields, num > numLow, Desc
    {
      num: 2,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2} și ${m.manyNum};`,
        `va afișa înregistrările care au ${m.numLabel} mai mare decât ${m.numLow} ${m.numUnit} (câmpul ${m.manyNum});`,
        `înregistrările vor fi sortate descendent după datele câmpului ${m.manyText1}.`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: 'Descending', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyNum,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'numCmp', op: '>', value: m.numLow },
          canonicalCriteria: `> ${m.numLow}`,
        }),
      ],
      explanation: `Criteriu > ${m.numLow} pe ${m.manyNum} și sortare Descending pe ${m.manyText1}.`,
    },

    // Q3: 4 fields across both tables, Like "L3*" on T1.oneCat, num < numHigh, Asc by manyText2
    {
      num: 3,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.oneCat} și ${m.manyNum};`,
        `va afișa înregistrările la care ${m.oneCat} începe cu litera ${m.letter3} (câmpul ${m.oneCat}) și ${m.numLabel} este mai mic decât ${m.numHigh} ${m.numUnit} (câmpul ${m.manyNum});`,
        `înregistrările vor fi sortate ascendent după datele câmpului ${m.manyText2}.`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: 'Ascending', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.oneCat,
          table: T1,
          sort: '',
          show: true,
          criteria: { kind: 'like', patterns: [`${m.letter3}*`] },
          canonicalCriteria: `Like "${m.letter3}*"`,
        }),
        col({
          field: m.manyNum,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'numCmp', op: '<', value: m.numHigh },
          canonicalCriteria: `< ${m.numHigh}`,
        }),
      ],
      explanation: `${m.oneCat} provine din tabelul ${T1} cu Like "${m.letter3}*"; ${m.manyNum} < ${m.numHigh}; sortare Ascending pe ${m.manyText2}.`,
    },

    // Q4: 3 fields across both tables, Currency > moneyLow, Asc by Currency
    {
      num: 4,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2} și ${m.oneMoney};`,
        `va afișa înregistrările care au ${m.oneMoney} mai mare decât ${m.moneyLow} (câmpul ${m.oneMoney});`,
        `înregistrările vor fi sortate ascendent după datele câmpului ${m.oneMoney}.`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.oneMoney,
          table: T1,
          sort: 'Ascending',
          show: true,
          criteria: { kind: 'numCmp', op: '>', value: m.moneyLow },
          canonicalCriteria: `> ${m.moneyLow}`,
        }),
      ],
      explanation: `${m.oneMoney} aparține tabelului ${T1}, are criteriul > ${m.moneyLow} și sortare Ascending.`,
    },

    // Q5: 4 fields across both tables, Currency < moneyLow Or > moneyHigh + num > numLow, Desc by Currency
    {
      num: 5,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.manyNum} și ${m.oneMoney};`,
        `va afișa înregistrările care au ${m.oneMoney} mai mic decât ${m.moneyLow} sau mai mare decât ${m.moneyHigh} (câmpul ${m.oneMoney}) și ${m.numLabel} mai mare decât ${m.numLow} (câmpul ${m.manyNum});`,
        `înregistrările vor fi sortate descendent după datele câmpului ${m.oneMoney}.`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyNum,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'numCmp', op: '>', value: m.numLow },
          canonicalCriteria: `> ${m.numLow}`,
        }),
        col({
          field: m.oneMoney,
          table: T1,
          sort: 'Descending',
          show: true,
          criteria: {
            kind: 'numOrRange',
            lowOp: '<',
            low: m.moneyLow,
            highOp: '>',
            high: m.moneyHigh,
          },
          canonicalCriteria: `< ${m.moneyLow} Or > ${m.moneyHigh}`,
        }),
      ],
      explanation: `Interval disjunct pe ${m.oneMoney}: < ${m.moneyLow} Or > ${m.moneyHigh} (sortare Descending) și > ${m.numLow} pe ${m.manyNum}.`,
    },

    // Q6: 4 fields, Date > dAfter6 + Bool True
    {
      num: 6,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.manyDate} și ${m.manyBool};`,
        `va afișa înregistrările cu data după ${fmtDate(dAfter6)} (câmpul ${m.manyDate}) și care ${m.boolTruePhrase} (câmpul ${m.manyBool}).`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyDate,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'dateCmp', op: '>', day: dAfter6[0], month: dAfter6[1], year: dAfter6[2] },
          canonicalCriteria: `> #${fmtDate(dAfter6)}#`,
        }),
        col({
          field: m.manyBool,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'bool', value: true },
          canonicalCriteria: 'True',
        }),
      ],
      explanation: `Date după ${fmtDate(dAfter6)} → > #${fmtDate(dAfter6)}#; câmp Yes/No bifat → True (sau Yes).`,
    },

    // Q7: 4 fields, Date Between dBetween1 & dBetween2 + FK fk1 Or fk2
    {
      num: 7,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.manyDate} și ${m.manyFk};`,
        `va afișa înregistrările cu data după ${fmtDate(dBetween1)} și până la ${fmtDate(dBetween2)} (câmpul ${m.manyDate}) și care au ${m.manyFk} egal cu ${fkPair[0]} sau ${fkPair[1]} (câmpul ${m.manyFk}).`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyDate,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'dateBetween', d1: dBetween1, d2: dBetween2 },
          canonicalCriteria: `> #${fmtDate(dBetween1)}# And < #${fmtDate(dBetween2)}#`,
        }),
        col({
          field: m.manyFk,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'numIn', values: [fkPair[0], fkPair[1]] },
          canonicalCriteria: `${fkPair[0]} Or ${fkPair[1]}`,
        }),
      ],
      explanation: `Interval de date: > #${fmtDate(dBetween1)}# And < #${fmtDate(dBetween2)}# (sau Between); pe ${m.manyFk}: ${fkPair[0]} Or ${fkPair[1]}.`,
    },

    // Q8: 4 fields, Bool True + Date < dOrBefore Or > dOrAfter
    {
      num: 8,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.manyBool} și ${m.manyDate};`,
        `va afișa înregistrările care ${m.boolTruePhrase} (câmpul ${m.manyBool}) și care au data înainte de ${fmtDate(dOrBefore)} sau după ${fmtDate(dOrAfter)} (câmpul ${m.manyDate}).`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyBool,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'bool', value: true },
          canonicalCriteria: 'True',
        }),
        col({
          field: m.manyDate,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'dateOrRange', before: dOrBefore, after: dOrAfter },
          canonicalCriteria: `< #${fmtDate(dOrBefore)}# Or > #${fmtDate(dOrAfter)}#`,
        }),
      ],
      explanation: `Criteriu disjunct de date: < #${fmtDate(dOrBefore)}# Or > #${fmtDate(dOrAfter)}# și ${m.manyBool} = True.`,
    },

    // Q9: 4 fields, Bool False + PK pk1 Or pk2
    {
      num: 9,
      usesTotals: false,
      bullets: [
        `va conține câmpurile ${m.manyText1}, ${m.manyText2}, ${m.manyBool} și ${m.manyPk};`,
        `va afișa înregistrările care ${m.boolFalsePhrase} (câmpul ${m.manyBool}) și care au ${m.manyPk} egal cu ${pkPair[0]} sau ${pkPair[1]} (câmpul ${m.manyPk}).`,
      ],
      columns: [
        col({ field: m.manyText1, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({ field: m.manyText2, table: T2, sort: '', show: true, criteria: null, canonicalCriteria: '' }),
        col({
          field: m.manyBool,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'bool', value: false },
          canonicalCriteria: 'False',
        }),
        col({
          field: m.manyPk,
          table: T2,
          sort: '',
          show: true,
          criteria: { kind: 'eqText', values: [pkPair[0], pkPair[1]] },
          canonicalCriteria: `"${pkPair[0]}" Or "${pkPair[1]}"`,
        }),
      ],
      explanation: `Negație logică pe ${m.manyBool}: False (sau No / Not True); pe ${m.manyPk} (Short Text): "${pkPair[0]}" Or "${pkPair[1]}".`,
    },
  ];

  return {
    id,
    profile: 'xii-uman',
    title,
    subtitle,
    maxPoints: 34,
    db,
    partA,
    partBUman,
    partC,
    partDUman,
    queries,
  };
}

// ============================================================================
// EXPORTS: 5 VARIANTE CURATE + GENERATOR ALEATORIU PENTRU REAL & UMAN
// ============================================================================

export const XII_REAL_VARIANTS: AccessVariant[] = DB_METAS.map((m, idx) =>
  buildRealVariant(
    idx,
    1201 + idx * 37,
    `xii-real-v${idx + 1}`,
    `Varianta ${idx + 1}`,
    `BD: ${m.db.name} (${m.db.oneTable.name} 1:∞ ${m.db.manyTable.name})`
  )
);

export const XII_UMAN_VARIANTS: AccessVariant[] = DB_METAS.map((m, idx) =>
  buildUmanVariant(
    idx,
    2201 + idx * 41,
    `xii-uman-v${idx + 1}`,
    `Varianta ${idx + 1}`,
    `BD: ${m.db.name} (${m.db.oneTable.name} 1:∞ ${m.db.manyTable.name})`
  )
);

export function generateXiiRealVariant(): AccessVariant {
  const seed = Math.floor(Date.now() % 100000) + Math.floor(Math.random() * 10000);
  const dbIdx = seed % DB_METAS.length;
  const m = DB_METAS[dbIdx];
  return buildRealVariant(
    dbIdx,
    seed,
    `xii-real-gen-${seed}`,
    'Varianta Generată',
    `BD: ${m.db.name} (${m.db.oneTable.name} 1:∞ ${m.db.manyTable.name})`
  );
}

export function generateXiiUmanVariant(): AccessVariant {
  const seed = Math.floor(Date.now() % 100000) + Math.floor(Math.random() * 10000);
  const dbIdx = seed % DB_METAS.length;
  const m = DB_METAS[dbIdx];
  return buildUmanVariant(
    dbIdx,
    seed,
    `xii-uman-gen-${seed}`,
    'Varianta Generată',
    `BD: ${m.db.name} (${m.db.oneTable.name} 1:∞ ${m.db.manyTable.name})`
  );
}
