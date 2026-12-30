"use client";

import { Plus } from "lucide-react";
import { useDashboardModal } from "@/contexts/DashboardModalContext";

const BASE =
  "items-center justify-center gap-2 btn-roxo active:scale-95 text-white text-sm font-medium";

/** Abre o modal de encurtar link. `className` define posição, tamanho e o `display`. */
export default function BotaoNovoLink({
  className,
  aoClicar,
}: {
  className: string;
  aoClicar?: () => void;
}) {
  const { abrirModal } = useDashboardModal();

  return (
    <button
      onClick={() => {
        aoClicar?.();
        abrirModal();
      }}
      className={`${BASE} ${className}`}
    >
      <Plus size={16} />
      Novo Link
    </button>
  );
}
