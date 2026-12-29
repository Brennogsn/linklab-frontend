"use client";

import { useEffect, useState } from "react";
import { BellRing, CircleCheck, Loader2 } from "lucide-react";
import { apiFetch, mensagemDeErro } from "@/lib/api";
import type { InteresseDominio } from "@/lib/types";
import PlanosDominio from "@/components/PlanosDominio";

const PASSOS = [
  "Você usa um domínio que já é seu, como sualoja.com.br.",
  "Conecta esse domínio ao LinkLab.",
  "Seus links passam a sair com a sua marca, no lugar da nossa.",
];

const DUVIDAS = [
  {
    pergunta: "O domínio está incluso no preço?",
    resposta: "Não. O domínio é seu e comprado à parte, em um site de registro como o Registro.br.",
  },
  {
    pergunta: "Meus links atuais param de funcionar?",
    resposta: "Não. Os links que você já compartilhou continuam abrindo normalmente.",
  },
  {
    pergunta: "Já dá para assinar?",
    resposta: "Ainda não. O valor é uma demonstração e ninguém é cobrado. A lista mostra se vale a pena lançar.",
  },
];

/** Tira https:// e o caminho, para aceitar um endereço colado do navegador. */
function limparDominio(texto: string) {
  return texto.trim().toLowerCase().replace(/^https?:\/\//, "").split("/")[0];
}

export default function DominiosPage() {
  const [salvo, setSalvo] = useState<string | null>(null);
  const [dominio, setDominio] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    apiFetch<InteresseDominio>("/dominios/interesse")
      .then((dados) => setSalvo(dados.dominio))
      .catch((err) => setErro(mensagemDeErro(err)))
      .finally(() => setCarregando(false));
  }, []);

  async function enviar(opcoes: RequestInit) {
    setErro("");
    setEnviando(true);
    try {
      const dados = await apiFetch<InteresseDominio>("/dominios/interesse", opcoes);
      setSalvo(dados.dominio);
      setDominio("");
    } catch (err) {
      setErro(mensagemDeErro(err));
    } finally {
      setEnviando(false);
    }
  }

  function entrarNaLista(e: React.FormEvent) {
    e.preventDefault();
    enviar({ method: "PUT", body: JSON.stringify({ dominio: limparDominio(dominio) }) });
  }

  const exemplo = limparDominio(dominio) || salvo || "link.sualoja.com.br";

  return (
    <div className="max-w-3xl flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold mb-1">Seu link com a sua marca</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Um endereço com o seu nome é mais fácil de reconhecer e de lembrar.
        </p>
      </div>

      <PlanosDominio />

      <section className="border border-gray-200 dark:border-white/10 rounded-xl p-5">
        <h2 className="text-sm font-semibold mb-4">Como vai funcionar</h2>
        <p className="text-lg font-semibold break-all text-purple-600 dark:text-purple-300">
          {exemplo}/promo
        </p>
        <ol className="mt-5 flex flex-col gap-3 text-sm text-gray-600 dark:text-gray-300">
          {PASSOS.map((passo, i) => (
            <li key={passo} className="flex gap-3">
              <span className="w-5 h-5 shrink-0 flex items-center justify-center rounded-full bg-purple-100 dark:bg-purple-600/20 text-purple-600 dark:text-purple-300 text-xs font-semibold">
                {i + 1}
              </span>
              {passo}
            </li>
          ))}
        </ol>
      </section>

      <section className="border border-gray-200 dark:border-white/10 rounded-xl p-5">
        <h2 className="text-sm font-semibold mb-1">Quero ser avisado</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Diga qual domínio você usaria e entre na lista. Não tem custo nem compromisso, e nada é
          cobrado agora.
        </p>

        {carregando ? (
          <Loader2 className="animate-spin text-purple-500" size={20} />
        ) : salvo ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <p className="min-w-0 flex-1 flex items-start gap-2 text-sm">
              <CircleCheck className="shrink-0 text-green-600 dark:text-green-400" size={18} />
              <span className="min-w-0 break-words">
                Você está na lista com <strong className="break-all">{salvo}</strong>.
              </span>
            </p>
            <button
              onClick={() => enviar({ method: "DELETE" })}
              disabled={enviando}
              className="h-10 px-4 rounded-lg border border-gray-200 dark:border-white/10 text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition disabled:opacity-60"
            >
              Sair da lista
            </button>
          </div>
        ) : (
          <form onSubmit={entrarNaLista} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              inputMode="url"
              autoCapitalize="none"
              autoCorrect="off"
              required
              aria-label="Domínio que você usaria"
              value={dominio}
              onChange={(e) => setDominio(e.target.value)}
              placeholder="link.sualoja.com.br"
              className="min-w-0 flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-base sm:text-sm"
            />
            <button
              type="submit"
              disabled={enviando}
              className="bg-purple-600 hover:bg-purple-700 transition text-white text-sm font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {enviando ? <Loader2 className="animate-spin" size={16} /> : <BellRing size={16} />}
              Entrar na lista
            </button>
          </form>
        )}

        {erro && <p className="mt-3 text-sm text-red-500">{erro}</p>}
      </section>

      <section className="border border-gray-200 dark:border-white/10 rounded-xl p-5">
        <h2 className="text-sm font-semibold mb-4">Dúvidas comuns</h2>
        <dl className="flex flex-col gap-4 text-sm">
          {DUVIDAS.map(({ pergunta, resposta }) => (
            <div key={pergunta}>
              <dt className="font-medium">{pergunta}</dt>
              <dd className="mt-1 text-gray-600 dark:text-gray-300">{resposta}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
