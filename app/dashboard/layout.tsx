"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Loader2, Menu } from "lucide-react";
import BotaoNovoLink from "@/components/BotaoNovoLink";
import Sidebar from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardModalProvider } from "@/contexts/DashboardModalContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { usuario, carregando, semConexao, tentarNovamente, sair } = useAuth();
  const router = useRouter();
  const [menuAberto, setMenuAberto] = useState(false);
  const fecharMenu = useCallback(() => setMenuAberto(false), []);

  useEffect(() => {
    if (!carregando && !usuario && !semConexao) {
      router.replace("/entrar");
    }
  }, [carregando, usuario, semConexao, router]);

  if (!carregando && semConexao) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center bg-white dark:bg-[#0a0a12] text-gray-900 dark:text-white">
        <p className="text-sm">Não foi possível conectar ao servidor. Você continua conectado à sua conta.</p>
        <button
          onClick={tentarNovamente}
          className="bg-purple-600 hover:bg-purple-700 transition text-white text-sm font-medium px-5 py-2.5 rounded-lg"
        >
          Tentar de novo
        </button>
      </div>
    );
  }

  if (carregando || !usuario) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0a0a12]">
        <Loader2 className="animate-spin text-purple-500" size={28} />
      </div>
    );
  }

  return (
    <DashboardModalProvider>
      <div className="min-h-screen flex bg-white dark:bg-[#0a0a12] text-gray-900 dark:text-white transition-colors">
        <Sidebar aberta={menuAberto} aoFechar={fecharMenu} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="flex items-center gap-2 sm:gap-3 px-4 md:px-6 py-4 border-b border-gray-200 dark:border-white/10">
            <button
              onClick={() => setMenuAberto(true)}
              className="md:hidden w-9 h-9 shrink-0 flex items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/5 transition"
              aria-label="Abrir menu"
              aria-expanded={menuAberto}
            >
              <Menu size={18} />
            </button>
            <span className="text-sm text-gray-500 dark:text-gray-400 mr-auto min-w-0 truncate">
              Olá, {usuario.nome.split(" ")[0]}
            </span>
            <BotaoNovoLink className="flex h-9 px-3 rounded-lg shrink-0" />
            <ThemeToggle />
            <button
              onClick={sair}
              className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/5 transition"
              aria-label="Sair"
            >
              <LogOut size={16} />
            </button>
          </header>
          <main className="flex-1 p-4 pb-24 md:p-6 md:pb-28">{children}</main>
          {/* Continua visível quando a pessoa rola a página */}
          <BotaoNovoLink className="flex fixed right-4 md:right-8 bottom-[calc(1rem+env(safe-area-inset-bottom))] md:bottom-8 z-20 h-12 px-5 rounded-full shadow-lg shadow-purple-900/40" />
        </div>
      </div>
    </DashboardModalProvider>
  );
}
