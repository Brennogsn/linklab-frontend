"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { apiFetch, mensagemDeErro } from "@/lib/api";
import { plural } from "@/lib/plural";
import type { AcaoAdmin, ResumoAdmin } from "@/lib/types";

export default function AdministracaoPage() {
  const [resumo, setResumo] = useState<ResumoAdmin | null>(null);
  const [historico, setHistorico] = useState<AcaoAdmin[]>([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([
      apiFetch<ResumoAdmin>("/admin/resumo"),
      apiFetch<AcaoAdmin[]>("/admin/historico"),
    ])
      .then(([numeros, acoes]) => {
        setResumo(numeros);
        setHistorico(acoes);
      })
      .catch((err) => setErro(mensagemDeErro(err)));
  }, []);

  if (erro) return <p className="text-sm text-red-500">{erro}</p>;
  if (!resumo) return <Loader2 className="animate-spin text-purple-500" size={24} />;

  const numeros = [
    {
      nome: "Contas",
      valor: resumo.contas,
      detalhes: [
        plural(resumo.contas_novas_7_dias, "nova em 7 dias", "novas em 7 dias"),
        plural(resumo.contas_bloqueadas, "bloqueada", "bloqueadas"),
      ],
    },
    {
      nome: "Links",
      valor: resumo.links,
      detalhes: [plural(resumo.links_desativados, "desativado", "desativados")],
    },
    { nome: "Cliques", valor: resumo.cliques, detalhes: [`${resumo.cliques_hoje} hoje`] },
  ];

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-1">Visão geral</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
        Números do LinkLab inteiro. Só o administrador vê esta página.
      </p>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {numeros.map(({ nome, valor, detalhes }) => (
          <div key={nome} className="border border-gray-200 dark:border-white/10 rounded-xl p-4">
            <dt className="text-sm text-gray-500 dark:text-gray-400">{nome}</dt>
            <dd className="text-2xl font-bold">{valor.toLocaleString("pt-BR")}</dd>
            <dd className="mt-1 text-xs text-gray-500 dark:text-gray-400">{detalhes.join(" · ")}</dd>
          </div>
        ))}
      </dl>

      <h2 className="text-sm font-semibold mb-1">Histórico do administrador</h2>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
        O que foi feito com esta conta nos últimos 90 dias.
      </p>
      {historico.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400">Nada por enquanto.</p>
      ) : (
        <ul className="border border-gray-200 dark:border-white/10 rounded-xl divide-y divide-gray-100 dark:divide-white/5">
          {historico.map((acao) => (
            <li key={acao.id} className="px-4 py-3 text-sm">
              <p className="break-words">{acao.descricao}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {new Date(acao.criado_em).toLocaleString("pt-BR", {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
