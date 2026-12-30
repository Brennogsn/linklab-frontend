"use client";

import { useEffect, useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { apiFetch, mensagemDeErro } from "@/lib/api";
import { lerCodigoAparelho } from "@/lib/aparelho";
import type { Aparelho, Visita, Visitantes } from "@/lib/types";

const TIPOS = {
  desktop: { nome: "Computador", Icone: Monitor },
  mobile: { nome: "Celular", Icone: Smartphone },
  tablet: { nome: "Tablet", Icone: Tablet },
};

const PAISES = new Intl.DisplayNames(["pt-BR"], { type: "region" });

function lugar({ cidade, pais }: Visita) {
  return [cidade, pais && PAISES.of(pais)].filter(Boolean).join(", ") || "Lugar desconhecido";
}

function dataHora(iso: string) {
  return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

function Cartao({ aparelho, meu }: { aparelho: Aparelho; meu: boolean }) {
  const { nome, Icone } = TIPOS[aparelho.tipo];
  const { total_visitas: total, visitas } = aparelho;

  return (
    <li className="border border-gray-200 dark:border-white/10 rounded-xl p-4 flex gap-3">
      <Icone className="shrink-0 mt-0.5 text-purple-500" size={20} />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-medium break-words">
          {aparelho.modelo ?? nome}
          {meu && (
            <span className="ml-2 text-xs font-normal text-purple-600 dark:text-purple-300">
              este aparelho
            </span>
          )}
        </p>
        <p className="text-gray-500 dark:text-gray-400 break-words">
          {[aparelho.modelo && nome, aparelho.sistema, aparelho.navegador].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-2">
          {total === 1 ? "Entrou 1 vez" : `Voltou: entrou ${total} vezes`}
        </p>
        <ul className="mt-1 text-gray-500 dark:text-gray-400">
          {visitas.map((visita) => (
            <li key={visita.criado_em}>
              {dataHora(visita.criado_em)}, {lugar(visita)}
            </li>
          ))}
          {total > visitas.length && <li>e mais {total - visitas.length}</li>}
        </ul>
      </div>
    </li>
  );
}

export default function VisitantesPage() {
  const [dados, setDados] = useState<Visitantes | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    apiFetch<Visitantes>("/visitas")
      .then(setDados)
      .catch((err) => setErro(mensagemDeErro(err)));
  }, []);

  if (erro) return <p className="text-sm text-red-500">{erro}</p>;
  if (!dados) return <p className="text-sm text-gray-500 dark:text-gray-400">Carregando...</p>;

  const meuCodigo = lerCodigoAparelho();

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-1">Visitantes</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
        Aparelhos que abriram o LinkLab nos últimos 90 dias. Só você vê esta página.
      </p>

      <dl className="grid grid-cols-2 gap-4 mb-6">
        {[
          { nome: "Aparelhos", valor: dados.total_aparelhos },
          { nome: "Voltaram", valor: dados.voltaram },
        ].map(({ nome, valor }) => (
          <div key={nome} className="border border-gray-200 dark:border-white/10 rounded-xl p-4">
            <dt className="text-sm text-gray-500 dark:text-gray-400">{nome}</dt>
            <dd className="text-2xl font-bold">{valor}</dd>
          </div>
        ))}
      </dl>

      {dados.aparelhos.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400">Ninguém visitou ainda.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {dados.aparelhos.map((aparelho) => (
            <Cartao key={aparelho.id} aparelho={aparelho} meu={aparelho.id === meuCodigo} />
          ))}
        </ul>
      )}
    </div>
  );
}
