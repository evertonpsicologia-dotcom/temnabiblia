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
  
  export const bibleData: Book[] = [
    {
      id: 'genesis',
      name: 'Gênesis',
      abbrev: 'Gn',
      testament: 'old',
      chapters: [
        {
          number: 1,
          verses: [
            { number: 1, text: 'No princípio criou Deus os céus e a terra.' },
            { number: 2, text: 'E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.' },
            { number: 3, text: 'E disse Deus: Haja luz; e houve luz.' },
            { number: 4, text: 'E viu Deus que era boa a luz; e fez Deus separação entre a luz e as trevas.' },
            { number: 5, text: 'E Deus chamou à luz Dia; e às trevas chamou Noite. E foi a tarde e a manhã, o dia primeiro.' },
            { number: 6, text: 'E disse Deus: Haja uma expansão no meio das águas, e haja separação entre águas e águas.' },
            { number: 7, text: 'E fez Deus a expansão, e fez separação entre as águas que estavam debaixo da expansão e as águas que estavam sobre a expansão; e assim foi.' },
            { number: 8, text: 'E chamou Deus à expansão Céus, e foi a tarde e a manhã, o dia segundo.' },
            { number: 9, text: 'E disse Deus: Ajuntem-se as águas debaixo dos céus num lugar; e apareça a porção seca; e assim foi.' },
            { number: 10, text: 'E chamou Deus à porção seca Terra; e ao ajuntamento das águas chamou Mares; e viu Deus que era bom.' },
          ]
        }
      ]
    },
    {
      id: 'john',
      name: 'João',
      abbrev: 'Jo',
      testament: 'new',
      chapters: [
        {
          number: 3,
          verses: [
            { number: 1, text: 'E havia entre os fariseus um homem, chamado Nicodemos, príncipe dos judeus.' },
            { number: 2, text: 'Este foi ter de noite com Jesus, e disse-lhe: Rabi, bem sabemos que és Mestre, vindo de Deus; porque ninguém pode fazer estes sinais que tu fazes, se Deus não for com ele.' },
            { number: 3, text: 'Jesus respondeu, e disse-lhe: Na verdade, na verdade te digo que aquele que não nascer de novo, não pode ver o reino de Deus.' },
            { number: 16, text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.' },
            { number: 17, text: 'Porque Deus enviou o seu Filho ao mundo, não para que condenasse o mundo, mas para que o mundo fosse salvo por ele.' },
          ]
        }
      ]
    },
    {
      id: 'psalms',
      name: 'Salmos',
      abbrev: 'Sl',
      testament: 'old',
      chapters: [
        {
          number: 23,
          verses: [
            { number: 1, text: 'O Senhor é o meu pastor; nada me faltará.' },
            { number: 2, text: 'Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas.' },
            { number: 3, text: 'Refrigera a minha alma; guia-me pelas veredas da justiça, por amor do seu nome.' },
            { number: 4, text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam.' },
            { number: 5, text: 'Preparas uma mesa perante mim na presença dos meus inimigos, unges a minha cabeça com óleo, o meu cálice transborda.' },
            { number: 6, text: 'Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na casa do Senhor por longos dias.' },
          ]
        }
      ]
    }
  ];
  
  // Função helper para buscar livro
  export function getBook(bookId: string): Book | undefined {
    return bibleData.find(book => book.id === bookId);
  }
  
  // Função helper para buscar capítulo
  export function getChapter(bookId: string, chapterNum: number): Chapter | undefined {
    const book = getBook(bookId);
    return book?.chapters.find(ch => ch.number === chapterNum);
  }
  
  // Lista de todos os livros (para o menu de seleção)
  export function getAllBooks(): Book[] {
    return bibleData;
  }