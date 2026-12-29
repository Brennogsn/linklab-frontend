"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { apiFetch, mensagemDeErro, textoCurto } from "@/lib/api";
import { completarUrl } from "@/lib/url";
import type { LinkData } from "@/lib/types";
import { useDashboardModal } from "@/contexts/DashboardModalContext";

export default function EditarLinkForm({ link, aoSalvar }: { link: LinkData; aoSalvar: () => void }) {
  const { recarregarLinks } = useDashboardModal();
  const [url, setUrl] = useState(link.url_original);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvando(true);
    try {
      await apiFetch(`/links/${link.codigo_curto}`, {
        method: "PATCH",
        body: JSON.stringify({ url_original: completarUrl(url) }),
      });
      recarregarLinks();
      aoSalvar();
    } catch (err) {
      setErro(mensagemDeErro(err));
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        Mude para onde{" "}
        <strong className="text-purple-600 dark:text-purple-300 break-all">
          {textoCurto(link.codigo_curto)}
        </strong>{" "}
        leva. O link curto, o QR Code e os cliques continuam os mesmos.
      </p>
      <label htmlFor="urlDestino" className="mb-1 block text-xs text-gray-500 dark:text-gray-400">
        Endereço de destino
      </label>
      <input
        id="urlDestino"
        type="text"
        inputMode="url"
        autoCapitalize="none"
        autoCorrect="off"
        required
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-base sm:text-sm"
      />
      {erro && <p className="mt-2 text-sm text-red-500">{erro}</p>}
      <button
        type="submit"
        disabled={salvando}
        className="mt-4 w-full flex items-center justify-center bg-purple-600 hover:bg-purple-700 transition text-white text-sm font-medium py-2.5 rounded-lg disabled:opacity-60"
      >
        {salvando ? <Loader2 className="animate-spin" size={16} /> : "Salvar alteração"}
      </button>
    </form>
  );
}
