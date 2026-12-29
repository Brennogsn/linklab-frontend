const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/+$/, "");
const TOKEN_KEY = "linklab_token";

export const EVENTO_SESSAO_EXPIRADA = "linklab:sessao-expirada";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function urlCurta(codigo: string) {
  return `${API_URL}/${codigo}`;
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
      else if (response.status === 422) detail = "Dados inválidos. Confira os campos e tente novamente.";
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
