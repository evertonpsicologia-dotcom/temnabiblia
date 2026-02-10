import bibleJsonRaw from './acf-data';

// Type assertion para o JSON
const bibleJson = bibleJsonRaw as any[];

export interface Verse {
  number: number;
  text: string;
}

export interface Chapter {
  number: number;
  verses: Verse[];
}

export interface Book {
  id: string;
  name: string;
  abbrev: string;
  testament: 'old' | 'new';
  chapters: Chapter[];
}

// Nomes completos dos livros da Bíblia
const bookNames: { [key: string]: { name: string; testament: 'old' | 'new' } } = {
  'gn': { name: 'Gênesis', testament: 'old' },
  'ex': { name: 'Êxodo', testament: 'old' },
  'lv': { name: 'Levítico', testament: 'old' },
  'nm': { name: 'Números', testament: 'old' },
  'dt': { name: 'Deuteronômio', testament: 'old' },
  'js': { name: 'Josué', testament: 'old' },
  'jz': { name: 'Juízes', testament: 'old' },
  'rt': { name: 'Rute', testament: 'old' },
  '1sm': { name: '1 Samuel', testament: 'old' },
  '2sm': { name: '2 Samuel', testament: 'old' },
  '1rs': { name: '1 Reis', testament: 'old' },
  '2rs': { name: '2 Reis', testament: 'old' },
  '1cr': { name: '1 Crônicas', testament: 'old' },
  '2cr': { name: '2 Crônicas', testament: 'old' },
  'ed': { name: 'Esdras', testament: 'old' },
  'ne': { name: 'Neemias', testament: 'old' },
  'et': { name: 'Ester', testament: 'old' },
  'job': { name: 'Jó', testament: 'old' },
  'sl': { name: 'Salmos', testament: 'old' },
  'pv': { name: 'Provérbios', testament: 'old' },
  'ec': { name: 'Eclesiastes', testament: 'old' },
  'ct': { name: 'Cânticos', testament: 'old' },
  'is': { name: 'Isaías', testament: 'old' },
  'jr': { name: 'Jeremias', testament: 'old' },
  'lm': { name: 'Lamentações', testament: 'old' },
  'ez': { name: 'Ezequiel', testament: 'old' },
  'dn': { name: 'Daniel', testament: 'old' },
  'os': { name: 'Oséias', testament: 'old' },
  'jl': { name: 'Joel', testament: 'old' },
  'am': { name: 'Amós', testament: 'old' },
  'ob': { name: 'Obadias', testament: 'old' },
  'jn': { name: 'Jonas', testament: 'old' },
  'mq': { name: 'Miquéias', testament: 'old' },
  'na': { name: 'Naum', testament: 'old' },
  'hc': { name: 'Habacuque', testament: 'old' },
  'sf': { name: 'Sofonias', testament: 'old' },
  'ag': { name: 'Ageu', testament: 'old' },
  'zc': { name: 'Zacarias', testament: 'old' },
  'ml': { name: 'Malaquias', testament: 'old' },
  'mt': { name: 'Mateus', testament: 'new' },
  'mc': { name: 'Marcos', testament: 'new' },
  'lc': { name: 'Lucas', testament: 'new' },
  'jo': { name: 'João', testament: 'new' },
  'at': { name: 'Atos', testament: 'new' },
  'rm': { name: 'Romanos', testament: 'new' },
  '1co': { name: '1 Coríntios', testament: 'new' },
  '2co': { name: '2 Coríntios', testament: 'new' },
  'gl': { name: 'Gálatas', testament: 'new' },
  'ef': { name: 'Efésios', testament: 'new' },
  'fp': { name: 'Filipenses', testament: 'new' },
  'cl': { name: 'Colossenses', testament: 'new' },
  '1ts': { name: '1 Tessalonicenses', testament: 'new' },
  '2ts': { name: '2 Tessalonicenses', testament: 'new' },
  '1tm': { name: '1 Timóteo', testament: 'new' },
  '2tm': { name: '2 Timóteo', testament: 'new' },
  'tt': { name: 'Tito', testament: 'new' },
  'fm': { name: 'Filemom', testament: 'new' },
  'hb': { name: 'Hebreus', testament: 'new' },
  'tg': { name: 'Tiago', testament: 'new' },
  '1pe': { name: '1 Pedro', testament: 'new' },
  '2pe': { name: '2 Pedro', testament: 'new' },
  '1jo': { name: '1 João', testament: 'new' },
  '2jo': { name: '2 João', testament: 'new' },
  '3jo': { name: '3 João', testament: 'new' },
  'jd': { name: 'Judas', testament: 'new' },
  'ap': { name: 'Apocalipse', testament: 'new' },
};

// Processar o JSON
function processBook(bookData: any): Book {
  const abbrev = bookData.abbrev.toLowerCase();
  const bookInfo = bookNames[abbrev] || { name: bookData.abbrev, testament: 'old' };

  const chapters: Chapter[] = bookData.chapters.map((verses: string[], chapterIndex: number) => ({
    number: chapterIndex + 1,
    verses: verses.map((text: string, verseIndex: number) => ({
      number: verseIndex + 1,
      text: text
    }))
  }));

  return {
    id: abbrev,
    name: bookInfo.name,
    abbrev: bookData.abbrev.toUpperCase(),
    testament: bookInfo.testament,
    chapters
  };
}

// Carregar todos os livros
export const bibleData: Book[] = bibleJson.map(processBook);

// Funções helper
export function getBook(bookId: string): Book | undefined {
  return bibleData.find(book => book.id === bookId);
}

export function getChapter(bookId: string, chapterNum: number): Chapter | undefined {
  const book = getBook(bookId);
  return book?.chapters.find(ch => ch.number === chapterNum);
}

export function getAllBooks(): Book[] {
  return bibleData;
}""