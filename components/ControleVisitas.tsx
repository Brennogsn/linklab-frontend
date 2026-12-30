"use client";

import { useState, useSyncExternalStore } from "react";
import { mensagemDeErro } from "@/lib/api";
import { naoContar, pararDeContar, registrarVisita, voltarAContar } from "@/lib/aparelho";

const semAssinatura = () => () => {};

export default function ControleVisitas() {
  // Depois de um clique, a escolha da pessoa vale mais que o valor lido ao abrir a página
  const inicial = useSyncExternalStore(semAssinatura, naoContar, () => false);
  const [escolha, setEscolha] = useState<boolean | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const desativado = escolha ?? inicial;

  async function trocar() {
    setErro("");
    setEnviando(true);
    // Mantém o texto atual até a API confirmar, senão a tela diria "apagado" antes da hora
    setEscolha(desativado);
    try {
      if (desativado) {
        voltarAContar();
        setEscolha(false);
        await registrarVisita();
      } else {
        await pararDeContar();
        setEscolha(true);
      }
    } catch (err) {
      setErro(mensagemDeErro(err));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="rounded-xl border border-white/10 p-5">
      <h2 className="font-semibold mb-1">Sua escolha</h2>
      <p role="status" className="text-gray-300 mb-4">
        {desativado
          ? "Este navegador não está sendo registrado."
          : "Você pode desativar o registro neste navegador. O histórico dele é apagado na hora."}
      </p>
      <button
        onClick={trocar}
        disabled={enviando}
        className="h-10 px-5 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-sm font-medium disabled:opacity-60"
      >
        {desativado ? "Permitir de novo" : "Desativar e apagar"}
      </button>
      {erro && <p className="mt-3 text-sm text-red-400">{erro}</p>}
    </section>
  );
}
