"use client";

import { useState } from "react";
import { apiFetch, mensagemDeErro } from "@/lib/api";
import { plural } from "@/lib/plural";
import type { Conta } from "@/lib/types";

const BOTAO =
  "w-full text-left px-4 py-3 rounded-lg border text-sm transition disabled:opacity-60 disabled:cursor-not-allowed";
const NEUTRO = `${BOTAO} border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5`;
const PERIGO = `${BOTAO} border-red-300 dark:border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10`;

type Props = {
  conta: Conta;
  /** Chamado depois que a API confirma a mudança. */
  aoConcluir: (mensagem: string) => void;
};

export default function GerenciarConta({ conta, aoConcluir }: Props) {
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const rota = `/admin/contas/${conta.id}`;
  const bloqueada = conta.bloqueado_em !== null;

  async function executar(caminho: string, metodo: string, corpo: object | null, mensagem: string) {
    setErro("");
    setEnviando(true);
    try {
      await apiFetch(caminho, { method: metodo, body: corpo ? JSON.stringify(corpo) : undefined });
      aoConcluir(mensagem);
    } catch (err) {
      setErro(mensagemDeErro(err));
      setEnviando(false);
    }
  }

  const explicacao = "block text-xs text-gray-500 dark:text-gray-400 mt-0.5";

  if (confirmando) {
    return (
      <>
        <p className="mb-5 text-sm text-gray-600 dark:text-gray-300">
          Excluir <strong className="break-all">{conta.email}</strong>? A conta,{" "}
          {plural(conta.total_links, "link curto", "links curtos")} e todos os cliques são apagados na
          hora. Não dá para desfazer.
        </p>
        {erro && <p className="mb-3 text-sm text-red-500">{erro}</p>}
        <div className="flex gap-3">
          <button onClick={() => setConfirmando(false)} className={`${NEUTRO} !text-center`}>
            Voltar
          </button>
          <button
            onClick={() => executar(rota, "DELETE", null, `Conta ${conta.email} excluída.`)}
            disabled={enviando}
            className="w-full rounded-lg bg-red-600 hover:bg-red-700 transition text-white text-sm font-medium disabled:opacity-60"
          >
            Excluir de vez
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm">
        <p className="font-medium break-words">{conta.nome}</p>
        <p className="text-gray-500 dark:text-gray-400 break-all">{conta.email}</p>
        <p className="text-gray-500 dark:text-gray-400">
          {plural(conta.total_links, "link", "links")} · {plural(conta.total_cliques, "clique", "cliques")} · desde{" "}
          {new Date(conta.criado_em).toLocaleDateString("pt-BR")}
        </p>
      </div>
      {erro && <p className="text-sm text-red-500">{erro}</p>}

      <button
        disabled={enviando}
        className={NEUTRO}
        onClick={() =>
          executar(
            rota,
            "PATCH",
            { bloqueada: !bloqueada },
            `Conta ${conta.email} ${bloqueada ? "desbloqueada" : "bloqueada"}.`,
          )
        }
      >
        {bloqueada ? "Desbloquear conta" : "Bloquear conta"}
        <span className={explicacao}>
          {bloqueada
            ? "A pessoa volta a conseguir entrar."
            : "A pessoa não entra mais. Os links dela continuam funcionando."}
        </span>
      </button>

      <button
        disabled={enviando}
        className={NEUTRO}
        onClick={() =>
          executar(`${rota}/sessoes`, "DELETE", null, `Sessões de ${conta.email} encerradas.`)
        }
      >
        Encerrar sessões
        <span className={explicacao}>Sai da conta em todos os aparelhos. A senha não muda.</span>
      </button>

      <form
        autoComplete="off"
        className="px-4 py-3 rounded-lg border border-gray-200 dark:border-white/10"
        onSubmit={(e) => {
          e.preventDefault();
          executar(
            `${rota}/senha`,
            "PUT",
            { nova_senha: novaSenha },
            `Senha de ${conta.email} redefinida. Passe a nova senha para a pessoa.`,
          );
        }}
      >
        <label htmlFor="nova-senha-conta" className="block text-sm mb-2">
          Redefinir senha
          <span className={explicacao}>Também encerra as sessões. Mínimo de 8 caracteres.</span>
        </label>
        <div className="flex gap-2">
          {/* Visível de propósito: o administrador precisa passar a senha para a pessoa */}
          <input
            id="nova-senha-conta"
            type="text"
            required
            minLength={8}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Nova senha"
            value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)}
            className="min-w-0 flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-base sm:text-sm"
          />
          <button
            type="submit"
            disabled={enviando}
            className="shrink-0 px-4 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-white text-sm font-medium disabled:opacity-60"
          >
            Salvar
          </button>
        </div>
      </form>

      <button disabled={enviando} className={PERIGO} onClick={() => setConfirmando(true)}>
        Excluir conta
      </button>
    </div>
  );
}
