// Guarda a URL que o visitante tentou encurtar antes de entrar, para criar o link após o login.
const CHAVE = "linklab_link_pendente";

export function guardarLinkPendente(url: string) {
  sessionStorage.setItem(CHAVE, url);
}

export function retirarLinkPendente(): string | null {
  const url = sessionStorage.getItem(CHAVE);
  sessionStorage.removeItem(CHAVE);
  return url;
}
