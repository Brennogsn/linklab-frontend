"use client";

import { useEffect, useState } from "react";
import { Loader2, Trash2, UserPlus } from "lucide-react";
import CriarContaForm from "@/components/CriarContaForm";
import Modal from "@/components/Modal";
import { apiFetch, mensagemDeErro } from "@/lib/api";
import type { Conta, ContasResponse } from "@/lib/types";

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

export default function ContasPage() {
  const [busca, setBusca] = useState("");
  const [versao, setVersao] = useState(0);
  const [dados, setDados] = useState<ContasResponse | null>(null);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");

  const [criando, setCriando] = useState(false);
  const [paraExcluir, setParaExcluir] = useState<Conta | null>(null);
  const [excluindo, setExcluindo] = useState(false);
  const [erroExclusao, setErroExclusao] = useState("");

  useEffect(() => {
    let atual = true; // descarta a resposta de uma busca antiga que chegar atrasada
    const espera = setTimeout(async () => {
      try {
        const resposta = await apiFetch<ContasResponse>(
          `/admin/contas?busca=${encodeURIComponent(busca.trim())}`,
        );
        if (!atual) return;
        setDados(resposta);
        setErro("");
      } catch (err) {
        if (atual) setErro(mensagemDeErro(err));
      }
    }, busca ? 300 : 0);
    return () => {
      atual = false;
      clearTimeout(espera);
    };
  }, [busca, versao]);

  function concluir(mensagem: string) {
    setAviso(mensagem);
    setVersao((n) => n + 1);
  }

  function fecharExclusao() {
    setParaExcluir(null);
    setErroExclusao("");
  }

  async function excluir(conta: Conta) {
    setErroExclusao("");
    setExcluindo(true);
    try {
      await apiFetch(`/admin/contas/${conta.id}`, { method: "DELETE" });
      fecharExclusao();
      concluir(`Conta ${conta.email} excluída.`);
    } catch (err) {
      setErroExclusao(mensagemDeErro(err));
    } finally {
      setExcluindo(false);
    }
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Contas</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Só o administrador vê esta página.
          </p>
        </div>
        <button
          onClick={() => setCriando(true)}
          className="shrink-0 flex items-center gap-2 h-10 px-4 rounded-lg border border-purple-500 text-purple-600 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-600/10 transition text-sm font-medium"
        >
          <UserPlus size={16} />
          Criar conta
        </button>
      </div>

      <input
        type="search"
        aria-label="Buscar por nome ou e-mail"
        placeholder="Buscar por nome ou e-mail"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="w-full mb-4 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-base sm:text-sm"
      />

      {aviso && (
        <p role="status" className="mb-4 text-sm text-green-600 dark:text-green-400 break-words">
          {aviso}
        </p>
      )}
      {erro && <p className="mb-4 text-sm text-red-500">{erro}</p>}
      {!dados && !erro && <Loader2 className="animate-spin text-purple-500" size={24} />}

      {dados && (
        <>
          <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">
            {plural(dados.total, "conta", "contas")}
            {dados.total > dados.contas.length && ` (mostrando as ${dados.contas.length} mais novas)`}
          </p>
          {dados.contas.length > 0 && (
            <ul className="border border-gray-200 dark:border-white/10 rounded-xl divide-y divide-gray-100 dark:divide-white/5">
              {dados.contas.map((conta) => (
                <li key={conta.id} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {conta.nome}
                      {conta.admin && (
                        <span className="ml-2 text-xs font-normal text-purple-600 dark:text-purple-300">
                          administrador
                        </span>
                      )}
                    </p>
                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">{conta.email}</p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {plural(conta.total_links, "link", "links")} · desde{" "}
                      {new Date(conta.criado_em).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  {!conta.admin && (
                    <button
                      onClick={() => setParaExcluir(conta)}
                      className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition"
                      aria-label={`Excluir a conta ${conta.email}`}
                      title="Excluir conta"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <Modal aberto={criando} aoFechar={() => setCriando(false)} titulo="Criar conta">
        <CriarContaForm
          aoCriar={(email) => {
            setCriando(false);
            concluir(`Conta ${email} criada.`);
          }}
        />
      </Modal>

      <Modal aberto={paraExcluir !== null} aoFechar={fecharExclusao} titulo="Excluir conta">
        {paraExcluir && (
          <>
            <p className="mb-5 text-sm text-gray-600 dark:text-gray-300">
              Excluir <strong className="break-all">{paraExcluir.email}</strong>? A conta,{" "}
              {plural(paraExcluir.total_links, "link curto", "links curtos")} e todos os cliques são
              apagados na hora. Não dá para desfazer.
            </p>
            {erroExclusao && <p className="mb-3 text-sm text-red-500">{erroExclusao}</p>}
            <div className="flex gap-3">
              <button
                onClick={fecharExclusao}
                className="flex-1 border border-gray-200 dark:border-white/10 text-sm py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition"
              >
                Cancelar
              </button>
              <button
                onClick={() => excluir(paraExcluir)}
                disabled={excluindo}
                className="flex-1 flex items-center justify-center bg-red-600 hover:bg-red-700 transition text-white text-sm font-medium py-2.5 rounded-lg disabled:opacity-60"
              >
                {excluindo ? <Loader2 className="animate-spin" size={16} /> : "Excluir conta"}
              </button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
