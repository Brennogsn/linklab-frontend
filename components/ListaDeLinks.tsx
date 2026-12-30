"use client";

import { useState } from "react";
import { Check, Copy, Pencil, X } from "lucide-react";
import { textoCurto, urlCurta } from "@/lib/api";
import { useCopiar } from "@/lib/useCopiar";
import type { LinkData } from "@/lib/types";
import { plural } from "@/lib/plural";
import BotaoNovoLink from "@/components/BotaoNovoLink";
import EditarLinkForm from "@/components/EditarLinkForm";
import Modal from "@/components/Modal";

const CLASSE_ACAO =
  "w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-300 hover:bg-gray-50 dark:hover:bg-white/5 transition";

export default function ListaDeLinks({ links }: { links: LinkData[] }) {
  const { copiar, estado } = useCopiar();
  const [emEdicao, setEmEdicao] = useState<LinkData | null>(null);

  return (
    <div className="border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
      <h2 className="px-4 py-3 text-sm font-semibold border-b border-gray-200 dark:border-white/10">
        Meus Links
      </h2>

      {links.length === 0 ? (
        <div className="p-8 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Você ainda não tem links. Que tal encurtar o primeiro?
          </p>
          <BotaoNovoLink className="flex px-4 py-2.5 rounded-lg" />
        </div>
      ) : (
        <ul className="divide-y divide-gray-100 dark:divide-white/5">
          {links.map((link) => (
            <li key={link.codigo_curto} className="flex items-center gap-2 px-4 py-3">
              <div className="min-w-0 flex-1">
                <a
                  href={urlCurta(link.codigo_curto)}
                  target="_blank"
                  rel="noreferrer"
                  className="block truncate text-sm font-medium text-purple-600 dark:text-purple-300 hover:underline"
                >
                  {textoCurto(link.codigo_curto)}
                </a>
                <p className="truncate text-xs text-gray-500 dark:text-gray-400">{link.url_original}</p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {plural(link.total_clicks, "clique", "cliques")} ·{" "}
                  {new Date(link.criado_em).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <button
                onClick={() => setEmEdicao(link)}
                className={CLASSE_ACAO}
                aria-label={`Editar /${link.codigo_curto}`}
              >
                <Pencil size={16} />
              </button>
              <BotaoCopiar
                codigo={link.codigo_curto}
                resultado={estado?.texto === urlCurta(link.codigo_curto) ? estado.ok : null}
                aoClicar={() => copiar(urlCurta(link.codigo_curto))}
              />
            </li>
          ))}
        </ul>
      )}

      <Modal aberto={emEdicao !== null} aoFechar={() => setEmEdicao(null)} titulo="Editar link">
        {emEdicao && <EditarLinkForm link={emEdicao} aoSalvar={() => setEmEdicao(null)} />}
      </Modal>
    </div>
  );
}

function BotaoCopiar({
  codigo,
  resultado,
  aoClicar,
}: {
  codigo: string;
  resultado: boolean | null;
  aoClicar: () => void;
}) {
  const rotulo =
    resultado === null ? `Copiar /${codigo}` : resultado ? "Copiado" : "Não foi possível copiar";

  return (
    <button onClick={aoClicar} className={CLASSE_ACAO} aria-label={rotulo} title={rotulo}>
      {resultado === null && <Copy size={16} />}
      {resultado === true && <Check size={16} className="text-green-500" />}
      {resultado === false && <X size={16} className="text-red-500" />}
    </button>
  );
}
