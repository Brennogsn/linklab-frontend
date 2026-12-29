"use client";

import Link from "next/link";
import { Link2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const CLASSE_BOTAO =
  "bg-purple-600 hover:bg-purple-700 transition text-sm font-medium px-4 py-2 rounded-lg";

export default function Navbar() {
  const { usuario } = useAuth();

  return (
    <nav className="flex items-center justify-between px-4 sm:px-8 py-5 border-b border-white/10">
      <div className="flex items-center gap-2 font-semibold text-lg">
        <Link2 className="text-purple-500" size={22} />
        LinkLab
      </div>

      {usuario ? (
        <Link href="/dashboard" className={CLASSE_BOTAO}>
          Meu painel
        </Link>
      ) : (
        <div className="flex items-center gap-4">
          <Link href="/entrar" className="text-sm text-gray-300 hover:text-white transition">
            Entrar
          </Link>
          <Link href="/entrar?conta=nova" className={CLASSE_BOTAO}>
            Começar grátis
          </Link>
        </div>
      )}
    </nav>
  );
}
