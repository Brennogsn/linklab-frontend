import type { LinkCriado } from "@/lib/types";
import { gravarStorage, lerStorage } from "@/lib/storage";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/+$/, "");
// Endereço curto que aponta para a mesma API; sem ele, os links usam o endereço dela.
const SHORT_URL = (process.env.NEXT_PUBLIC_SHORT_URL || API_URL).replace(/\/+$/, "");
const TOKEN_KEY = "linklab_token";

export const EVENTO_SESSAO_EXPIRADA = "linklab:sessao-expirada";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return lerStorage("localStorage", TOKEN_KEY);
}

export function setToken(token: string) {
  gravarStorage("localStorage", TOKEN_KEY, token);
}

export function clearToken() {
  gravarStorage("localStorage", TOKEN_KEY, null);
}

export function urlCurta(codigo: string) {
  return `${SHORT_URL}/${codigo}`;
}

/** Versão para exibir na tela, sem o https://. */
export function textoCurto(codigo: string) {
  return urlCurta(codigo).replace(/^https?:\/\//, "");
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** Mensagem amigável para qualquer erro lançado por `apiFetch`. */
export function mensagemDeErro(erro: unknown): string {
  return erro instanceof ApiError
    ? erro.message
    : "Não foi possível conectar ao servidor. Tente novamente em instantes.";
}

const ERROS_POR_CAMPO: Record<string, string> = {
  email: "E-mail inválido. Confira se está completo (ex: nome@gmail.com).",
  nome: "Informe um nome com até 100 caracteres.",
  senha: "A senha precisa ter de 8 a 72 caracteres.",
  nova_senha: "A nova senha precisa ter de 8 a 72 caracteres.",
  dominio: "Domínio inválido. Use só o endereço, como link.sualoja.com.br.",
  url_original: "URL inválida. Confira o formato (ex: https://exemplo.com).",
};

/** Traduz a lista de erros do FastAPI, em que `loc` termina com o nome do campo. */
function explicarErroDeValidacao(erros: unknown): string {
  const loc = Array.isArray(erros) ? erros[0]?.loc : undefined;
  const campo = Array.isArray(loc) ? String(loc[loc.length - 1]) : "";
  return ERROS_POR_CAMPO[campo] ?? "Dados inválidos. Confira os campos e tente novamente.";
}

type ApiFetchOptions = RequestInit & { auth?: boolean };

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const { auth = true, headers, ...rest } = options;

  const finalHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string>),
  };

  if (auth) {
    const token = getToken();
    if (token) finalHeaders["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, { ...rest, headers: finalHeaders });

  if (!response.ok) {
    let detail = "Algo deu errado. Tente novamente.";
    try {
      const data = await response.json();
      // No 422 o FastAPI devolve uma lista de erros de validação, não um texto
      if (typeof data.detail === "string") detail = data.detail;
      else if (response.status === 422) detail = explicarErroDeValidacao(data.detail);
    } catch {
      // resposta sem corpo JSON
    }
    if (auth && response.status === 401) {
      clearToken();
      window.dispatchEvent(new Event(EVENTO_SESSAO_EXPIRADA));
    }
    throw new ApiError(response.status, detail);
  }

  if (response.status === 204) return undefined as T;
  return response.json();
}

export function criarLink(url: string) {
  return apiFetch<LinkCriado>("/shorten", { method: "POST", body: JSON.stringify({ url_original: url }) });
}
