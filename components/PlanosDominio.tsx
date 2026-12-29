import { Check } from "lucide-react";

const PLANOS = [
  {
    nome: "Grátis",
    preco: "US$ 0",
    descricao: "Para usar no dia a dia",
    endereco: "lklab.vercel.app/aB3xY",
    itens: ["Links ilimitados", "QR Code de cada link", "Estatísticas de cliques", "Trocar o destino quando quiser"],
    destaque: false,
  },
  {
    nome: "Domínio próprio",
    preco: "US$ 20",
    descricao: "Para quem quer a marca no link",
    endereco: "link.sualoja.com.br/promo",
    itens: ["Tudo do plano grátis", "Links com o seu domínio", "Final do link à sua escolha", "QR Code com o seu endereço"],
    destaque: true,
  },
];

export default function PlanosDominio() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {PLANOS.map((plano) => (
        <section
          key={plano.nome}
          className={`rounded-xl border p-5 flex flex-col ${
            plano.destaque
              ? "border-purple-500 bg-purple-50 dark:bg-purple-600/10"
              : "border-gray-200 dark:border-white/10"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">{plano.nome}</h2>
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                plano.destaque
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300"
              }`}
            >
              {plano.destaque ? "Em breve" : "Seu plano"}
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold">{plano.preco}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {plano.destaque ? "valor de demonstração" : "sem prazo para acabar"}
          </p>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{plano.descricao}</p>
          <p className="mt-3 rounded-lg px-3 py-2 text-sm font-medium break-all bg-white dark:bg-black/30 border border-gray-200 dark:border-white/10 text-purple-700 dark:text-purple-300">
            {plano.endereco}
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300">
            {plano.itens.map((item) => (
              <li key={item} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-purple-600 dark:text-purple-400" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
