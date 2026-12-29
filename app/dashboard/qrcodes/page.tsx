"use client";

import { useEffect, useState } from "react";
import { Maximize2 } from "lucide-react";
import { apiFetch, mensagemDeErro, textoCurto } from "@/lib/api";
import type { LinkData } from "@/lib/types";
import Modal from "@/components/Modal";
import { BotaoBaixarQrCode, QrCodeImagem } from "@/components/QrCode";
import BotaoNovoLink from "@/components/BotaoNovoLink";
import { useDashboardModal } from "@/contexts/DashboardModalContext";

export default function QrCodesPage() {
  const { versaoLinks } = useDashboardModal();
  const [links, setLinks] = useState<LinkData[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [linkSelecionado, setLinkSelecionado] = useState<LinkData | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const data = await apiFetch<LinkData[]>("/links");
        setLinks(data);
        setErro("");
      } catch (err) {
        setErro(mensagemDeErro(err));
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [versaoLinks]);

  if (erro) return <p className="text-sm text-red-500">{erro}</p>;
  if (loading) return <p className="text-sm text-gray-500 dark:text-gray-400">Carregando...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">QR Codes</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
        Todos os QR Codes gerados para os seus links
      </p>

      {links.length === 0 ? (
        <div className="p-8 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Você ainda não tem links. Que tal encurtar o primeiro?
          </p>
          <BotaoNovoLink className="flex px-4 py-2.5 rounded-lg" />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {links.map((link) => (
            <div
              key={link.codigo_curto}
              className="border border-gray-200 dark:border-white/10 rounded-xl p-3 sm:p-4 flex flex-col items-center gap-3"
            >
              <QrCodeImagem codigo={link.codigo_curto} tamanho={100} />

              <div className="text-center w-full">
                <p className="text-sm font-medium text-purple-600 dark:text-purple-300 truncate">
                  /{link.codigo_curto}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {link.url_original}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <button
                  onClick={() => setLinkSelecionado(link)}
                  className="sm:flex-1 flex items-center justify-center gap-1 text-xs border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 transition rounded-lg h-10 shrink-0 sm:shrink"
                >
                  <Maximize2 size={12} />
                  Ver
                </button>
                <BotaoBaixarQrCode
                  codigo={link.codigo_curto}
                  className="sm:flex-1 flex items-center justify-center gap-1 text-xs bg-purple-600 hover:bg-purple-700 transition text-white rounded-lg h-10 shrink-0 sm:shrink"
                >
                  Baixar
                </BotaoBaixarQrCode>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        aberto={linkSelecionado !== null}
        aoFechar={() => setLinkSelecionado(null)}
        titulo={linkSelecionado ? `QR Code — /${linkSelecionado.codigo_curto}` : ""}
      >
        {linkSelecionado && (
          <div className="flex flex-col items-center gap-4">
            <QrCodeImagem codigo={linkSelecionado.codigo_curto} tamanho={200} />
            <p className="text-sm text-purple-600 dark:text-purple-300 font-medium break-all text-center">
              {textoCurto(linkSelecionado.codigo_curto)}
            </p>
            <BotaoBaixarQrCode
              codigo={linkSelecionado.codigo_curto}
              className="flex items-center gap-2 text-sm bg-purple-600 hover:bg-purple-700 transition text-white rounded-lg px-4 py-2"
            >
              Baixar PNG
            </BotaoBaixarQrCode>
          </div>
        )}
      </Modal>
    </div>
  );
}
