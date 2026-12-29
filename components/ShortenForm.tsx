"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, Check } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { apiFetch, ApiError, mensagemDeErro } from "@/lib/api";
import { completarUrl } from "@/lib/url";
import type { LinkCriado } from "@/lib/types";
import { guardarLinkPendente, retirarLinkPendente } from "@/lib/linkPendente";
import { criarLinkTeste, useLinkTeste } from "@/lib/linkTeste";
import ResultadoLink from "@/components/ResultadoLink";

const FEATURES = [
  "Teste sem criar conta",
  "QR Code",
  "Estatísticas de cliques",
  "100% gratuito",
];

export default function ShortenForm() {
  const { usuario, carregando } = useAuth();

  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [resultado, setResultado] = useState<LinkCriado | null>(null);
  const [limiteAtingido, setLimiteAtingido] = useState(false);
  const linkTeste = useLinkTeste();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setResultado(null);

    setLoading(true);
    try {
      if (usuario) {
        const data = await apiFetch<LinkCriado>("/shorten", {
          method: "POST",
          body: JSON.stringify({ url_original: completarUrl(url) }),
        });
        setResultado(data);
      } else {
        setResultado(await criarLinkTeste(completarUrl(url)));
        retirarLinkPendente();
      }
      setUrl("");
    } catch (err) {
      if (!usuario && err instanceof ApiError && err.status === 429) {
        guardarLinkPendente(completarUrl(url));
        setLimiteAtingido(true);
      }
      setErro(
        err instanceof ApiError && err.status === 422
          ? "URL inválida. Confira se digitou corretamente (ex: https://exemplo.com)."
          : mensagemDeErro(err)
      );
    } finally {
      setLoading(false);
    }
  }

  const exibido = usuario ? resultado : (linkTeste ?? resultado);
  const semTeste = !usuario && exibido !== null;

  return (
    <>
      {!semTeste && (
        <form
          onSubmit={handleSubmit}
          className="mt-10 w-full max-w-xl flex bg-white rounded-xl overflow-hidden shadow-lg"
        >
          <input
            type="text"
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Cole sua URL aqui..."
            className="flex-1 min-w-0 px-5 py-4 text-gray-900 outline-none"
          />
          <button
            type="submit"
            disabled={loading || carregando}
            className="bg-purple-600 hover:bg-purple-700 transition text-white font-medium px-6 flex items-center gap-2 disabled:opacity-60"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : "Encurtar →"}
          </button>
        </form>
      )}

      {erro && <p className="mt-4 text-sm text-red-400 max-w-xl">{erro}</p>}

      {exibido && (
        <ResultadoLink
          key={exibido.codigo_curto}
          codigo={exibido.codigo_curto}
          urlOriginal={exibido.url_original}
        />
      )}

      {(semTeste || limiteAtingido) && (
        <div className="mt-6 w-full max-w-xl flex flex-col items-center gap-3">
          <p className="text-sm text-gray-300">
            {semTeste
              ? "Gostou? Crie uma conta grátis para encurtar mais links e ver os cliques. Este link vai junto com você."
              : "Crie uma conta grátis para continuar encurtando."}
          </p>
          <Link
            href="/entrar?conta=nova"
            className="bg-purple-600 hover:bg-purple-700 transition font-medium px-6 py-3 rounded-lg"
          >
            Criar conta grátis
          </Link>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-400">
        {FEATURES.map((feature) => (
          <span key={feature} className="flex items-center gap-2">
            <Check size={16} className="text-purple-400" /> {feature}
          </span>
        ))}
      </div>
    </>
  );
}
