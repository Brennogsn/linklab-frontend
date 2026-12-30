"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { naoContar, pararDeContar, registrarVisita, voltarAContar } from "@/lib/aparelho";

// Abrir o site com ?naocontar=1 tira este navegador da contagem; ?naocontar=0 volta a contar.
function lerPedido() {
  return new URLSearchParams(window.location.search).get("naocontar");
}

function filtrar(evento: BeforeSendEvent) {
  // O contador pode rodar antes do efeito abaixo, então o pedido no endereço também vale
  const pedido = lerPedido();
  return pedido === "1" || (naoContar() && pedido !== "0") ? null : evento;
}

const semAssinatura = () => () => {};

/** Conta as visitas (Vercel Web Analytics e a nossa API), menos as de quem pediu para não contar. */
export default function ContadorVisitas() {
  const pedido = useSyncExternalStore(semAssinatura, lerPedido, () => null);

  useEffect(() => {
    const pedidoAtual = lerPedido();
    if (pedidoAtual === "0") voltarAContar();
    const tarefa = pedidoAtual === "1" ? pararDeContar() : registrarVisita();
    // Contar visitas nunca pode atrapalhar quem está usando o site
    tarefa.catch(() => {});
  }, []);

  if (pedido !== "1" && pedido !== "0") return <Analytics beforeSend={filtrar} />;

  return (
    <>
      <Analytics beforeSend={filtrar} />
      <p
        role="status"
        className="fixed top-4 inset-x-4 z-50 mx-auto max-w-sm rounded-lg bg-purple-600 px-4 py-3 text-center text-sm text-white shadow-lg"
      >
        {pedido === "1"
          ? "Pronto: as visitas deste navegador não serão contadas."
          : "Pronto: as visitas deste navegador voltaram a ser contadas."}
      </p>
    </>
  );
}
