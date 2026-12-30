"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import CampoBusca from "@/components/CampoBusca";
import { apiFetch, mensagemDeErro, textoCurto } from "@/lib/api";
import { plural } from "@/lib/plural";
import type { LinkAdmin, LinksAdminResponse } from "@/lib/types";
import { useBuscaAdmin } from "@/lib/useBuscaAdmin";

export default function LinksDoSitePage() {
  const { busca, setBusca, dados, erro, recarregar } =
    useBuscaAdmin<LinksAdminResponse>("/admin/links");
  const [enviando, setEnviando] = useState<string | null>(null);
  const [erroAcao, setErroAcao] = useState("");

  async function trocar(link: LinkAdmin) {
    setErroAcao("");
    setEnviando(link.codigo_curto);
    try {
      await apiFetch(`/admin/links/${link.codigo_curto}`, {
        method: "PATCH",
        body: JSON.stringify({ ativo: !link.ativo }),
      });
      recarregar();
    } catch (err) {
      setErroAcao(mensagemDeErro(err));
    } finally {
      setEnviando(null);
    }
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-1">Links do site</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
        Links de todas as contas. Um link desativado para de abrir, e dá para reativar depois.
      </p>

      <CampoBusca rotulo="Buscar por link, destino ou e-mail" valor={busca} aoMudar={setBusca} />

      {(erro || erroAcao) && <p className="mb-4 text-sm text-red-500">{erro || erroAcao}</p>}
      {!dados && !erro && <Loader2 className="animate-spin text-purple-500" size={24} />}

      {dados && (
        <>
          <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">
            {plural(dados.total, "link", "links")}
            {dados.total > dados.links.length && ` (mostrando os ${dados.links.length} mais novos)`}
          </p>
          {dados.links.length > 0 && (
            <ul className="border border-gray-200 dark:border-white/10 rounded-xl divide-y divide-gray-100 dark:divide-white/5">
              {dados.links.map((link) => (
                <li key={link.codigo_curto} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{textoCurto(link.codigo_curto)}</p>
                    {/* Sem link clicável: o destino pode ser justamente o suspeito */}
                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                      {link.url_original}
                    </p>
                    <p className="mt-1 truncate text-xs text-gray-500 dark:text-gray-400">
                      {!link.ativo && (
                        <span className="text-red-600 dark:text-red-400">desativado · </span>
                      )}
                      {plural(link.total_clicks, "clique", "cliques")} · {link.dono_email ?? "sem conta"}
                    </p>
                  </div>
                  <button
                    onClick={() => trocar(link)}
                    disabled={enviando !== null}
                    aria-label={`${link.ativo ? "Desativar" : "Reativar"} /${link.codigo_curto}`}
                    className="shrink-0 h-10 px-4 rounded-lg border border-gray-200 dark:border-white/10 text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition disabled:opacity-60"
                  >
                    {link.ativo ? "Desativar" : "Reativar"}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
