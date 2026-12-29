import { useMemo, useSyncExternalStore } from "react";
import { apiFetch, ApiError } from "@/lib/api";
import { gravarStorage, lerStorage } from "@/lib/storage";

/** Link que o visitante criou sem conta. O token permite levá-lo para a conta depois. */
export type LinkTeste = { codigo_curto: string; url_original: string; token: string };

const CHAVE = "linklab_link_teste";
const EVENTO = "linklab:link-teste";

function assinar(aoMudar: () => void) {
  window.addEventListener(EVENTO, aoMudar);
  window.addEventListener("storage", aoMudar);
  return () => {
    window.removeEventListener(EVENTO, aoMudar);
    window.removeEventListener("storage", aoMudar);
  };
}

const ler = () => lerStorage("localStorage", CHAVE);

function interpretar(texto: string | null): LinkTeste | null {
  try {
    return texto ? JSON.parse(texto) : null;
  } catch {
    return null;
  }
}

function gravar(link: LinkTeste | null) {
  gravarStorage("localStorage", CHAVE, link && JSON.stringify(link));
  window.dispatchEvent(new Event(EVENTO));
}

export function useLinkTeste(): LinkTeste | null {
  const texto = useSyncExternalStore(assinar, ler, () => null);
  return useMemo(() => interpretar(texto), [texto]);
}

export async function criarLinkTeste(url: string): Promise<LinkTeste> {
  const link = await apiFetch<LinkTeste>("/shorten/teste", {
    method: "POST",
    body: JSON.stringify({ url_original: url }),
    auth: false,
  });
  gravar(link);
  return link;
}

/** Após entrar ou criar conta, passa o link de teste para o usuário logado. */
export async function resgatarLinkTeste() {
  const link = interpretar(ler());
  if (!link) return;
  try {
    await apiFetch("/links/resgatar", { method: "POST", body: JSON.stringify({ token: link.token }) });
  } catch (err) {
    // 404: token vencido ou link já resgatado. Em outras falhas, tenta de novo no próximo login.
    if (!(err instanceof ApiError && err.status === 404)) return;
  }
  gravar(null);
}
