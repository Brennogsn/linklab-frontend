export type LinkData = {
  codigo_curto: string;
  url_original: string;
  criado_em: string;
  total_clicks: number;
};

export type InteresseDominio = { dominio: string | null };

export type LinkCriado = Pick<LinkData, "codigo_curto" | "url_original">;

export type CliquesPorDia = {
  dia: string;
  cliques: number;
};

export type CliquesPorDispositivo = {
  desktop: number;
  mobile: number;
  tablet: number;
};

export type LinkRanking = {
  codigo_curto: string;
  url_original: string;
  total_clicks: number;
};

export type DashboardResumo = {
  total_links: number;
  total_cliques: number;
  cliques_hoje: number;
  taxa_cliques: number;
  cliques_por_dia: CliquesPorDia[];
  cliques_por_dispositivo: CliquesPorDispositivo;
  top_links: LinkRanking[];
};

export type PontoEvolucao = { label: string; cliques: number };
export type EvolucaoResponse = { periodo: string; total_cliques: number; pontos: PontoEvolucao[] };

export type Visita = { criado_em: string; pais: string | null; cidade: string | null };
export type Aparelho = {
  id: string;
  tipo: "desktop" | "mobile" | "tablet";
  modelo: string | null;
  sistema: string;
  navegador: string;
  primeira_visita: string;
  ultima_visita: string;
  total_visitas: number;
  visitas: Visita[];
};
export type Visitantes = { total_aparelhos: number; voltaram: number; aparelhos: Aparelho[] };

export type Conta = {
  id: number;
  nome: string;
  email: string;
  criado_em: string;
  admin: boolean;
  total_links: number;
  total_cliques: number;
  bloqueado_em: string | null;
};
export type ContasResponse = { total: number; contas: Conta[] };

export type LinkAdmin = LinkData & { dono_email: string | null; ativo: boolean };
export type LinksAdminResponse = { total: number; links: LinkAdmin[] };
export type AcaoAdmin = { id: number; descricao: string; criado_em: string };
export type ResumoAdmin = {
  contas: number;
  contas_novas_7_dias: number;
  contas_bloqueadas: number;
  links: number;
  links_desativados: number;
  cliques: number;
  cliques_hoje: number;
};
