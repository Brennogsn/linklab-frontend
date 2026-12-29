/** Armazenamento do navegador que não quebra a página quando está bloqueado ou cheio. */
type Tipo = "localStorage" | "sessionStorage";

export function lerStorage(tipo: Tipo, chave: string): string | null {
  try {
    return window[tipo].getItem(chave);
  } catch {
    return null;
  }
}

export function gravarStorage(tipo: Tipo, chave: string, valor: string | null) {
  try {
    if (valor === null) window[tipo].removeItem(chave);
    else window[tipo].setItem(chave, valor);
  } catch {
    // sem armazenamento, o dado só não sobrevive ao recarregar
  }
}
