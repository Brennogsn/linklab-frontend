"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Link2, LayoutDashboard, QrCode, BarChart3, Globe, Settings, Plus, X } from "lucide-react";
import { useDashboardModal } from "@/contexts/DashboardModalContext";

const ITENS_ATIVOS = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "QR Codes", icon: QrCode, href: "/dashboard/qrcodes" },
  { label: "Estatísticas", icon: BarChart3, href: "/dashboard/estatisticas" },
  { label: "Configurações", icon: Settings, href: "/dashboard/configuracoes" },
];

type SidebarProps = {
  /** No celular o menu é uma gaveta lateral; no computador fica sempre visível. */
  aberta: boolean;
  aoFechar: () => void;
};

export default function Sidebar({ aberta, aoFechar }: SidebarProps) {
  const { abrirModal } = useDashboardModal();
  const pathname = usePathname();

  useEffect(() => {
    if (!aberta) return;
    function fecharComEsc(e: KeyboardEvent) {
      if (e.key === "Escape") aoFechar();
    }
    document.addEventListener("keydown", fecharComEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", fecharComEsc);
      document.body.style.overflow = "";
    };
  }, [aberta, aoFechar]);

  return (
    <>
      {aberta && <div className="fixed inset-0 z-30 bg-black/60 md:hidden" onClick={aoFechar} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 md:static md:w-56 shrink-0 border-r border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a12] flex flex-col p-4 gap-1 overflow-y-auto transition-all duration-200 md:visible md:translate-x-0 ${
          aberta ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex items-center gap-2 font-semibold text-lg px-2 py-3 mb-2">
          <Link2 className="text-purple-500" size={20} />
          LinkLab
          <button
            onClick={aoFechar}
            className="md:hidden ml-auto w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition"
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </div>

        <button
          onClick={() => {
            aoFechar();
            abrirModal();
          }}
          className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 transition text-white text-sm font-medium px-3 py-2.5 md:py-2 rounded-lg mb-3"
        >
          <Plus size={16} />
          Novo Link
        </button>

        {ITENS_ATIVOS.map(({ label, icon: Icon, href }) => {
          const ativo = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={aoFechar}
              className={`flex items-center gap-3 px-3 py-2.5 md:py-2 rounded-lg text-sm transition ${
                ativo
                  ? "bg-purple-600/10 text-purple-600 dark:bg-purple-600/20 dark:text-purple-300 font-medium"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-gray-400 opacity-60 cursor-not-allowed">
          <Globe size={16} />
          Domínios (em breve)
        </div>
      </aside>
    </>
  );
}
