"use client";

import { useEffect, useState } from "react";
import { Link2, MousePointerClick, CalendarClock, TrendingUp } from "lucide-react";
import { apiFetch, mensagemDeErro } from "@/lib/api";
import type { DashboardResumo, LinkData } from "@/lib/types";
import ListaDeLinks from "@/components/ListaDeLinks";
import StatCard from "@/components/StatCard";
import GraficoCliques from "@/components/GraficoCliques";
import DeviceDonutChart from "@/components/DeviceDonutChart";
import TopLinksRanking from "@/components/TopLinksRanking";
import { useDashboardModal } from "@/contexts/DashboardModalContext";

export default function DashboardPage() {
  const { versaoLinks } = useDashboardModal();
  const [resumo, setResumo] = useState<DashboardResumo | null>(null);
  const [links, setLinks] = useState<LinkData[]>([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const [resumoData, linksData] = await Promise.all([
          apiFetch<DashboardResumo>("/dashboard/resumo"),
          apiFetch<LinkData[]>("/links"),
        ]);
        setResumo(resumoData);
        setLinks(linksData);
        setErro("");
      } catch (err) {
        setErro(mensagemDeErro(err));
      }
    }
    carregar();
  }, [versaoLinks]);

  if (!resumo) {
    if (erro) return <p className="text-sm text-red-500">{erro}</p>;
    return <p className="text-sm text-gray-500 dark:text-gray-400">Carregando...</p>;
  }

  return (
    <div>
      {erro && <p className="mb-4 text-sm text-red-500">{erro}</p>}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Visão geral dos seus links
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={Link2}
          label="Total de Links"
          value={resumo.total_links}
          colorClass="bg-purple-100 dark:bg-purple-600/20 text-purple-600 dark:text-purple-300"
        />
        <StatCard
          icon={MousePointerClick}
          label="Cliques Totais"
          value={resumo.total_cliques}
          colorClass="bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-blue-300"
        />
        <StatCard
          icon={CalendarClock}
          label="Cliques Hoje"
          value={resumo.cliques_hoje}
          colorClass="bg-orange-100 dark:bg-orange-600/20 text-orange-600 dark:text-orange-300"
        />
        <StatCard
          icon={TrendingUp}
          label="Cliques de hoje (%)"
          value={`${resumo.taxa_cliques}%`}
          colorClass="bg-green-100 dark:bg-green-600/20 text-green-600 dark:text-green-300"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="border border-gray-200 dark:border-white/10 rounded-xl p-4">
          <h2 className="text-sm font-semibold mb-4">Cliques nos últimos 7 dias</h2>
          <GraficoCliques
            altura={220}
            tituloBalao={(label) => `Dia ${label}`}
            // "2026-01-31" vira "31/01"
            pontos={resumo.cliques_por_dia.map(({ dia, cliques }) => ({
              label: dia.slice(5).split("-").reverse().join("/"),
              cliques,
            }))}
          />
        </div>
        <DeviceDonutChart dados={resumo.cliques_por_dispositivo} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 min-w-0">
          <ListaDeLinks links={links} />
        </div>

        <TopLinksRanking links={resumo.top_links} />
      </div>
    </div>
  );
}
