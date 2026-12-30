"use client";

import { useState } from "react";
import { Loader2, UserPlus } from "lucide-react";
import CampoBusca from "@/components/CampoBusca";
import CriarContaForm from "@/components/CriarContaForm";
import GerenciarConta from "@/components/GerenciarConta";
import Modal from "@/components/Modal";
import { plural } from "@/lib/plural";
import type { Conta, ContasResponse } from "@/lib/types";
import { useBuscaAdmin } from "@/lib/useBuscaAdmin";

export default function ContasPage() {
  const { busca, setBusca, dados, erro, recarregar } = useBuscaAdmin<ContasResponse>("/admin/contas");
  const [aviso, setAviso] = useState("");
  const [criando, setCriando] = useState(false);
  const [emGestao, setEmGestao] = useState<Conta | null>(null);

  function concluir(mensagem: string) {
    setCriando(false);
    setEmGestao(null);
    setAviso(mensagem);
    recarregar();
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

      <CampoBusca rotulo="Buscar por nome ou e-mail" valor={busca} aoMudar={setBusca} />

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
                    <p className="truncate text-sm font-medium">{conta.nome}</p>
                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">{conta.email}</p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {plural(conta.total_links, "link", "links")} · desde{" "}
                      {new Date(conta.criado_em).toLocaleDateString("pt-BR")}
                      {conta.bloqueado_em && (
                        <span className="text-red-600 dark:text-red-400"> · bloqueada</span>
                      )}
                    </p>
                  </div>
                  {conta.admin ? (
                    <span className="shrink-0 text-xs text-purple-600 dark:text-purple-300">
                      administrador
                    </span>
                  ) : (
                    <button
                      onClick={() => setEmGestao(conta)}
                      aria-label={`Gerenciar a conta ${conta.email}`}
                      className="shrink-0 h-10 px-4 rounded-lg border border-gray-200 dark:border-white/10 text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition"
                    >
                      Gerenciar
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <Modal aberto={criando} aoFechar={() => setCriando(false)} titulo="Criar conta">
        <CriarContaForm aoCriar={(email) => concluir(`Conta ${email} criada.`)} />
      </Modal>

      <Modal aberto={emGestao !== null} aoFechar={() => setEmGestao(null)} titulo="Gerenciar conta">
        {emGestao && <GerenciarConta conta={emGestao} aoConcluir={concluir} />}
      </Modal>
    </div>
  );
}
