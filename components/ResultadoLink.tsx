"use client";

import { Copy } from "lucide-react";
import { textoCurto, urlCurta } from "@/lib/api";
import { useCopiar } from "@/lib/useCopiar";
import { BotaoBaixarQrCode, QrCodeImagem } from "@/components/QrCode";

/** Cartão da página inicial com o link curto, o botão de copiar e o QR Code. */
export default function ResultadoLink({ codigo, urlOriginal }: { codigo: string; urlOriginal: string }) {
  const { copiar, estado } = useCopiar();

  return (
    <div className="mt-6 w-full max-w-xl bg-white/5 border border-purple-500/30 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-5">
      <div className="w-full min-w-0 flex-1 text-left">
        <p className="text-xs text-gray-400">Seu link curto:</p>
        <p className="text-lg text-purple-300 font-medium break-all">{textoCurto(codigo)}</p>
        <p className="mb-4 text-xs text-gray-500 truncate">{urlOriginal}</p>
        <button
          onClick={() => copiar(urlCurta(codigo))}
          className="w-full flex items-center justify-center gap-2 text-sm font-medium bg-purple-600 hover:bg-purple-700 transition px-4 py-2.5 rounded-lg"
        >
          <Copy size={16} />
          {estado ? (estado.ok ? "Copiado!" : "Não foi possível copiar") : "Copiar link"}
        </button>
      </div>

      <div className="flex flex-col items-center gap-2 shrink-0">
        <QrCodeImagem codigo={codigo} tamanho={120} />
        <BotaoBaixarQrCode
          codigo={codigo}
          className="flex items-center gap-1 py-1 text-xs text-gray-300 hover:text-white transition"
        >
          Baixar QR Code
        </BotaoBaixarQrCode>
      </div>
    </div>
  );
}
