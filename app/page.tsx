"use client";

import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";

export default function Home() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-[#2D2D2D] mb-4">
            TemNaBíblia
          </h1>
          <p className="text-lg md:text-xl text-[#666666]">
            Sua Bíblia Online - Leia, Estude e Compartilhe a Palavra de Deus
          </p>
        </header>

        {/* User Status */}
        <div className="max-w-2xl mx-auto bg-[#FFFFFF] rounded-lg shadow-lg p-8 mb-8">
          {user ? (
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-[#2D2D2D] mb-4">
                Bem-vindo, {user.email}!
              </h2>
              <p className="text-[#666666] mb-6">
                Você está logado e pode acessar todos os recursos.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/biblia"
                  className="px-4 md:px-6 py-2 md:py-3 bg-[#CD7643] text-white rounded-lg hover:bg-[#B86738] transition"
                >
                  Ler a Bíblia
                </Link>
                <button
                  onClick={logout}
                  className="px-4 md:px-6 py-2 md:py-3 bg-[#F5F5F5] text-[#2D2D2D] rounded-lg hover:bg-[#E5E5E5] transition"
                >
                  Sair
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-[#2D2D2D] mb-4">
                Comece a Explorar a Bíblia
              </h2>
              <p className="text-[#666666] mb-6">
                Faça login para acessar recursos premium ou continue como visitante.
              </p>
              <div className="flex gap-4 justify-center">
                <Link
                  href="/biblia"
                  className="px-6 py-3 bg-[#CD7643] text-white rounded-lg hover:bg-[#B86738] transition"
                >
                  Ler Gratuitamente
                </Link>
                <Link
                  href="/login"
                  className="px-6 py-3 bg-[#CD7643] text-white rounded-lg hover:bg-[#B86738] transition"
                >
                  Fazer Login
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2">
              📖 Leitura Gratuita
            </h3>
            <p className="text-gray-600">
              Acesse a Bíblia completa em múltiplas versões gratuitamente.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2">
              ⭐ Recursos Premium
            </h3>
            <p className="text-gray-600">
              Salve versículos, crie anotações e organize seus sermões.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2">
              ✍️ Gestão de Sermões
            </h3>
            <p className="text-gray-600">
              Crie, organize e arquive seus sermões e estudos bíblicos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}