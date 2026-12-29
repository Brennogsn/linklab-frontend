import { useEffect, useRef, useState } from "react";

/** Copia um texto e informa por 2 segundos se deu certo. */
export function useCopiar() {
  const [estado, setEstado] = useState<{ texto: string; ok: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copiar(texto: string) {
    let ok = true;
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      ok = false;
    }
    setEstado({ texto, ok });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setEstado(null), 2000);
  }

  return { copiar, estado };
}
