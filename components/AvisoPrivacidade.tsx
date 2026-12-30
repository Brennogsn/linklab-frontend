"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gravarStorage, lerStorage } from "@/lib/storage";

const CHAVE = "linklab-aviso-visto";
const EVENTO = "linklab:aviso-visto";

function assinar(aoMudar: () => void) {
  window.addEventListener(EVENTO, aoMudar);
  return () => window.removeEventListener(EVENTO, aoMudar);
}

let fechado = false;
const jaViu = () => fechado || lerStorage("localStorage", CHAVE) !== null;

function fechar() {
  fechado = true;
  gravarStorage("localStorage", CHAVE, "1");
  window.dispatchEvent(new Event(EVENTO));
}

export default function AvisoPrivacidade() {
  const pathname = usePathname();
  const visto = useSyncExternalStore(assinar, jaViu, () => true);

  // No painel os botões ficam no rodapé, e na página de privacidade o texto completo já aparece
  if (visto || pathname === "/privacidade" || pathname.startsWith("/dashboard")) return null;

  return (
    <aside
      aria-label="Aviso de privacidade"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-xl flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-white/10 bg-[#15151f] p-4 text-sm text-gray-300 shadow-lg"
    >
      <p className="flex-1">
        Este site registra visitas por aparelho, sem saber quem você é.{" "}
        <Link href="/privacidade" className="text-purple-300 underline">
          Saiba mais ou desative
        </Link>
      </p>
      <button
        onClick={fechar}
        className="h-10 px-5 rounded-lg bg-purple-600 hover:bg-purple-700 transition font-medium text-white"
      >
        Entendi
      </button>
    </aside>
  );
}
