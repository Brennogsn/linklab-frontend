"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// Abrir o site com ?naocontar=1 tira este navegador da contagem; ?naocontar=0 volta a contar.
const CHAVE = "linklab-nao-contar";

function lerPedido() {
  return new URLSearchParams(window.location.search).get("naocontar");
}

function salvarPedido() {
  const pedido = lerPedido();
  if (pedido === "1") localStorage.setItem(CHAVE, "1");
  if (pedido === "0") localStorage.removeItem(CHAVE);
}

function filtrar(evento: BeforeSendEvent) {
  try {
    salvarPedido();
    return localStorage.getItem(CHAVE) ? null : evento;
  } catch {
    // Navegador sem localStorage: conta normalmente
    return evento;
  }
}

const semAssinatura = () => () => {};

/** Conta as visitas (Vercel Web Analytics, sem cookies), menos as de quem pediu para não contar. */
export default function ContadorVisitas() {
  const pedido = useSyncExternalStore(semAssinatura, lerPedido, () => null);

  // Salva mesmo se um bloqueador de anúncios impedir o contador de carregar
  useEffect(() => {
    try {
      salvarPedido();
    } catch {}
  }, []);

  return (
    <>
      <Analytics beforeSend={filtrar} />
      {(pedido === "1" || pedido === "0") && (
        <p
          role="status"
          className="fixed top-4 inset-x-4 z-50 mx-auto max-w-sm rounded-lg bg-purple-600 px-4 py-3 text-center text-sm text-white shadow-lg"
        >
          {pedido === "1"
            ? "Pronto: as visitas deste navegador não serão contadas."
            : "Pronto: as visitas deste navegador voltaram a ser contadas."}
        </p>
      )}
    </>
  );
}
