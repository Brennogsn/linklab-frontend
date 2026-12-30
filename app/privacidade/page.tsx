import type { Metadata } from "next";
import Link from "next/link";
import ControleVisitas from "@/components/ControleVisitas";

export const metadata: Metadata = {
  title: "Privacidade - LinkLab",
  alternates: { canonical: "/privacidade" },
};

const TOPICOS = [
  {
    titulo: "O que é registrado",
    texto:
      "Um código aleatório salvo no seu navegador, o tipo e o modelo do aparelho (quando o navegador informa), o sistema, o navegador, o país, a cidade aproximada e as datas das visitas.",
  },
  {
    titulo: "O que não é registrado",
    texto:
      "Seu nome e seu endereço IP não são guardados nesse registro. O IP é usado só na hora, pela hospedagem, para estimar o país e a cidade.",
  },
  {
    titulo: "Para que serve",
    texto:
      "Para o dono do site saber quantos aparelhos visitaram o LinkLab e se voltaram. Só ele vê a lista, e ela não é vendida nem usada para anúncios.",
  },
  {
    titulo: "Por quanto tempo",
    texto:
      "As visitas com mais de 90 dias são apagadas. O site também usa o Vercel Web Analytics, que conta visitas sem cookies.",
  },
];

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-[#0a0a12] text-white px-6 py-12">
      <main className="mx-auto max-w-2xl flex flex-col gap-8">
        <Link href="/" className="text-sm text-purple-300 hover:underline">
          Voltar ao LinkLab
        </Link>
        <h1 className="text-3xl font-bold">Privacidade nas visitas</h1>
        {TOPICOS.map(({ titulo, texto }) => (
          <section key={titulo}>
            <h2 className="font-semibold mb-1">{titulo}</h2>
            <p className="text-gray-300">{texto}</p>
          </section>
        ))}
        <ControleVisitas />
      </main>
    </div>
  );
}
