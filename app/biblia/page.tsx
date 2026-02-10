"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getAllBooks, getChapter, Book, Chapter } from "../bible-loader";
import Link from "next/link";

export default function BibliaPage() {
  const { user } = useAuth();
  const books = getAllBooks();
  const versesContainerRef = useRef<HTMLDivElement | null>(null);

  // Estado
  const [selectedBookId, setSelectedBookId] = useState<string>("genesis");
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [currentChapter, setCurrentChapter] = useState<Chapter | undefined>();
  const [currentBook, setCurrentBook] = useState<Book | undefined>();
  const [collapsedOld, setCollapsedOld] = useState<boolean>(true);
  const [collapsedNew, setCollapsedNew] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [highlightedVerse, setHighlightedVerse] = useState<number | null>(null);
  const searchTimerRef = useRef<any>(null);
  const [bibleVersion, setBibleVersion] = useState<string>("ACF");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const versionNames: { [key: string]: string } = {
    ACF: "Almeida Corrigada Fiel",
    NVI: "Nova Versão Internacional",
    ARA: "Almeida Revista e Atualizada",
  };

  // Carregar capítulo quando mudar seleção
  useEffect(() => {
    const book = books.find(b => b.id === selectedBookId);
    const chapter = getChapter(selectedBookId, selectedChapter);
    
    setCurrentBook(book);
    setCurrentChapter(chapter);
  }, [selectedBookId, selectedChapter]);

  // Helpers para busca inteligente
  function normalizeText(t: string) {
    return t
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .replace(/\./g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchBook(query: string) {
    const q = normalizeText(query);
    // Try exact start match on name or abbrev or id
    const byName = books.find(
      b =>
        normalizeText(b.name).startsWith(q) ||
        normalizeText(b.abbrev).startsWith(q) ||
        b.id === q.replace(/\s+/g, "")
    );
    if (byName) return byName;

    // Try includes
    return books.find(
      b =>
        normalizeText(b.name).includes(q) ||
        normalizeText(b.abbrev).includes(q) ||
        b.id.includes(q.replace(/\s+/g, ""))
    );
  }

  function runSearch(query: string) {
    setHighlightedVerse(null);
    const q = query.trim();
    if (!q) return;

    // Patterns:
    // "lucas 22:62" OR "lucas 22 62" OR "1 tessal 3:2" OR "lucas 22" OR "22"
    const bookChapterVerse = q.match(/^(.+?)\s+(\d+)(?:[:\s]+(\d+))?$/);
    if (bookChapterVerse) {
      const bookPart = bookChapterVerse[1];
      const chapterNum = Number(bookChapterVerse[2]);
      const verseNum = bookChapterVerse[3] ? Number(bookChapterVerse[3]) : null;

      const book = matchBook(bookPart);
      if (book) {
        setSelectedBookId(book.id);
        setSelectedChapter(Math.max(1, chapterNum));
        // expand the relevant testament
        if (book.testament === "old") setCollapsedOld(false);
        else setCollapsedNew(false);
        if (verseNum) {
          // highlight after a tick when chapter loaded and scroll so the verse appears first
          setTimeout(() => {
            setHighlightedVerse(verseNum);
            const el = document.getElementById(`verse-${verseNum}`);
            if (el) {
              // scroll so the verse is at the top of the viewport (account for sticky header)
              const offset = 120;
              const y = el.getBoundingClientRect().top + window.scrollY - offset;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }, 100);
        }
        return;
      }
    }

    // If query is just a number and we have a current book, treat as chapter
    const onlyNum = q.match(/^(\d+)$/);
    if (onlyNum && currentBook) {
      const chap = Number(onlyNum[1]);
      setSelectedChapter(Math.max(1, chap));
      return;
    }

    // If query matches a book name/partial only
    const bookOnly = matchBook(q);
    if (bookOnly) {
      setSelectedBookId(bookOnly.id);
      setSelectedChapter(1);
      if (bookOnly.testament === "old") setCollapsedOld(false);
      else setCollapsedNew(false);
      return;
    }
  }

  // Mudar livro
  const handleBookChange = (bookId: string) => {
  const book = books.find(b => b.id === bookId);
  const firstChapter = book?.chapters[0]?.number || 1;
  
  setSelectedBookId(bookId);
  setSelectedChapter(firstChapter); // Carrega o primeiro capítulo disponível
};

  // Navegação de capítulos
  const goToPreviousChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
    }
  };

  const goToNextChapter = () => {
    const maxChapters = currentBook?.chapters.length || 1;
    if (selectedChapter < maxChapters) {
      setSelectedChapter(selectedChapter + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#EFEEE8]">
      {/* Header */}
      <header className="bg-[#FFFFFF] shadow-sm sticky top-0 z-10">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between flex-wrap">
                <div className="flex items-center">
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="md:hidden mr-2 p-2 rounded bg-[#FFFFFF] hover:bg-[#F5F5F5]"
                    aria-label="Abrir menu de livros"
                  >
                    <svg className="w-5 h-5 text-[#2D2D2D]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                  <Link href="/" className="text-2xl font-bold text-[#2D2D2D]">
                    TemNaBíblia
                  </Link>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  {user ? (
                    <span className="text-sm text-gray-600">{user.email}</span>
                  ) : (
                    <>
                      <span className="text-sm text-[#666666] mr-2">
                        Faça login para salvar versículos favoritos
                      </span>
                      <Link
                        href="/login"
                        className="px-4 py-2 bg-[#CD7643] text-white rounded-lg hover:bg-[#B86738] transition text-sm"
                      >
                        Fazer Login
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
      </header>

      {/* Mobile drawer for sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 bg-[#F5F5F0] p-4 overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#2D2D2D]">Livros da Bíblia</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded bg-[#FFFFFF] hover:bg-[#F5F5F5]"
                aria-label="Fechar menu de livros"
              >
                <svg className="w-4 h-4 text-[#2D2D2D]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mb-4">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
                  searchTimerRef.current = setTimeout(() => runSearch(e.target.value), 300);
                }}
                placeholder="Pesquisar livro, capítulo ou versículo (ex: lucas 22:62)"
                className="w-full px-3 py-2 border border-[#E5E5E5] rounded bg-[#FFFFFF] text-[#2D2D2D] focus:ring-2 focus:ring-[#CD7643] outline-none"
              />
            </div>

            <div className="mb-4">
              <button
                onClick={() => { setCollapsedOld(!collapsedOld); }}
                className="w-full text-left flex items-center justify-between px-1 py-2 font-medium text-[#666666] hover:text-[#2D2D2D]"
              >
                <span>Antigo Testamento</span>
                <span className="text-sm">{collapsedOld ? "+" : "−"}</span>
              </button>
              {!collapsedOld && (
                <div className="space-y-1 mt-2">
                  {books
                    .filter(book => book.testament === "old")
                    .map(book => (
                      <button
                        key={book.id}
                        onClick={() => { handleBookChange(book.id); setSidebarOpen(false); }}
                        className={`w-full text-left px-3 py-2 rounded transition ${
                          selectedBookId === book.id
                            ? "bg-[#E8E7DD] text-[#CD7643] font-medium"
                            : "hover:bg-[#F5F5F0] text-[#666666]"
                        }`}
                      >
                        {book.name}
                      </button>
                    ))}
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => { setCollapsedNew(!collapsedNew); }}
                className="w-full text-left flex items-center justify-between px-1 py-2 font-medium text-[#666666] hover:text-[#2D2D2D]"
              >
                <span>Novo Testamento</span>
                <span className="text-sm">{collapsedNew ? "+" : "−"}</span>
              </button>
              {!collapsedNew && (
                <div className="space-y-1 mt-2">
                  {books
                    .filter(book => book.testament === "new")
                    .map(book => (
                      <button
                        key={book.id}
                        onClick={() => { handleBookChange(book.id); setSidebarOpen(false); }}
                        className={`w-full text-left px-3 py-2 rounded transition ${
                          selectedBookId === book.id
                            ? "bg-[#E8E7DD] text-[#CD7643] font-medium"
                            : "hover:bg-[#F5F5F0] text-[#666666]"
                        }`}
                      >
                        {book.name}
                      </button>
                    ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Conteúdo Principal */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar - Seleção de Livro */}
          <aside className="hidden md:block lg:col-span-1 md:col-span-1">
            <div className="bg-[#F5F5F0] rounded-lg shadow p-4 md:sticky md:top-24">
              <h2 className="text-lg font-semibold text-[#2D2D2D] mb-2">
                Livros da Bíblia
              </h2>
              <div className="mb-4">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
                    searchTimerRef.current = setTimeout(() => runSearch(e.target.value), 300);
                  }}
                  placeholder="Pesquisar livro, capítulo ou versículo (ex: lucas 22:62)"
                  className="w-full px-3 py-2 border border-[#E5E5E5] rounded bg-[#FFFFFF] text-[#2D2D2D] focus:ring-2 focus:ring-[#CD7643] outline-none"
                />
              </div>
              
              {/* Antigo Testamento */}
              <div className="mb-4">
                <button
                  onClick={() => setCollapsedOld(!collapsedOld)}
                  className="w-full text-left flex items-center justify-between px-1 py-2 font-medium text-[#666666] hover:text-[#2D2D2D]"
                >
                  <span>Antigo Testamento</span>
                  <span className="text-sm">{collapsedOld ? "+" : "−"}</span>
                </button>
                {!collapsedOld && (
                  <div className="space-y-1 mt-2">
                    {books
                      .filter(book => book.testament === "old")
                      .map(book => (
                        <button
                          key={book.id}
                          onClick={() => handleBookChange(book.id)}
                          className={`w-full text-left px-3 py-2 rounded transition ${
                            selectedBookId === book.id
                              ? "bg-[#E8E7DD] text-[#CD7643] font-medium"
                              : "hover:bg-[#F5F5F0] text-[#666666]"
                          }`}
                        >
                          {book.name}
                        </button>
                      ))}
                  </div>
                )}
              </div>

              {/* Novo Testamento */}
              <div>
                <button
                  onClick={() => setCollapsedNew(!collapsedNew)}
                  className="w-full text-left flex items-center justify-between px-1 py-2 font-medium text-[#666666] hover:text-[#2D2D2D]"
                >
                  <span>Novo Testamento</span>
                  <span className="text-sm">{collapsedNew ? "+" : "−"}</span>
                </button>
                {!collapsedNew && (
                  <div className="space-y-1 mt-2">
                    {books
                      .filter(book => book.testament === "new")
                      .map(book => (
                        <button
                          key={book.id}
                          onClick={() => handleBookChange(book.id)}
                          className={`w-full text-left px-3 py-2 rounded transition ${
                            selectedBookId === book.id
                              ? "bg-[#E8E7DD] text-[#CD7643] font-medium"
                              : "hover:bg-[#F5F5F0] text-[#666666]"
                          }`}
                        >
                          {book.name}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Área de Leitura */}
          <main className="lg:col-span-3">
            <div className="bg-[#F5F5F0] rounded-lg shadow">
              {/* Cabeçalho do Capítulo */}
              <div className="border-b border-[#E5E5E5] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h1 className="text-3xl font-bold text-[#2D2D2D]">
                    {currentBook?.name} {selectedChapter}
                  </h1>
                  
                  <div className="flex items-center gap-2">
                    <span className="mr-2 text-lg font-bold text-[#2D2D2D] md:text-3xl">
                      <span className="inline md:hidden">{bibleVersion}</span>
                      <span className="hidden md:inline">
                        {bibleVersion} - {versionNames[bibleVersion] || ""}
                      </span>
                    </span>
                    <button
                      onClick={goToPreviousChapter}
                      disabled={selectedChapter === 1}
                      className="px-3 py-1 bg-[#F5F5F5] text-[#2D2D2D] rounded hover:bg-[#E5E5E5] disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      ← Anterior
                    </button>
                    
                    <select
                      value={selectedChapter}
                      onChange={(e) => setSelectedChapter(Number(e.target.value))}
                      className="px-3 py-1 border border-[#E5E5E5] rounded"
                    >
                      {currentBook?.chapters.map(ch => (
                        <option key={ch.number} value={ch.number}>
                          Cap. {ch.number}
                        </option>
                      ))}
                    </select>
                    
                    <button
                      onClick={goToNextChapter}
                      disabled={selectedChapter === currentBook?.chapters.length}
                      className="px-3 py-1 bg-[#F5F5F5] text-[#2D2D2D] rounded hover:bg-[#E5E5E5] disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      Próximo →
                    </button>
                  </div>
                </div>

                {/* mensagem de login movida para o header */}
              </div>

              {/* Versículos */}
              <div className="p-6">
                {currentChapter ? (
                    <div className="space-y-1 md:space-y-2">
                      {currentChapter.verses.map(verse => (
                        <div
                          id={`verse-${verse.number}`}
                          key={verse.number}
                          className={`flex gap-3 hover:bg-[#EFEEE8] p-2 rounded transition group ${
                            highlightedVerse === verse.number
                              ? "md:border-l-4 border-l-2 border-[#CD7643] bg-[#FFFFFF] pl-2"
                              : ""
                          }`}
                        >
                          <span className="text-[#CD7643] font-semibold text-sm flex-shrink-0 w-6 md:w-8">
                            {verse.number}
                          </span>
                          <p className="text-[#2D2D2D] leading-tight md:leading-snug">
                            {verse.text}
                          </p>
                          {user && (
                            <button className="opacity-0 group-hover:opacity-100 transition text-[#666666] hover:text-[#CD7643]">
                              ⭐
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                ) : (
                  <p className="text-gray-500 text-center py-12">
                    Capítulo não disponível (dados mockados)
                  </p>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}