import { gravarStorage, lerStorage } from "@/lib/storage";

// Guarda a URL que o visitante tentou encurtar antes de entrar, para criar o link após o login.
const CHAVE = "linklab_link_pendente";

export function guardarLinkPendente(url: string) {
  gravarStorage("sessionStorage", CHAVE, url);
}

export function retirarLinkPendente(): string | null {
  const url = lerStorage("sessionStorage", CHAVE);
  gravarStorage("sessionStorage", CHAVE, null);
  return url;
}
