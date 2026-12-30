"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { apiFetch, getToken, setToken, clearToken, ApiError, EVENTO_SESSAO_EXPIRADA } from "@/lib/api";

type Usuario = { id: number; nome: string; email: string; criado_em: string; admin: boolean };

type AuthContextType = {
  usuario: Usuario | null;
  carregando: boolean;
  /** Há uma sessão salva, mas o servidor não respondeu. */
  semConexao: boolean;
  tentarNovamente: () => void;
  logar: (email: string, senha: string) => Promise<void>;
  registrar: (nome: string, email: string, senha: string) => Promise<void>;
  sair: () => void;
  alterarSenha: (senhaAtual: string, novaSenha: string) => Promise<void>;
  excluirConta: (senha: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  const [semConexao, setSemConexao] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    async function carregarUsuario() {
      try {
        if (getToken()) setUsuario(await apiFetch<Usuario>("/auth/me"));
        setSemConexao(false);
      } catch (err) {
        // Token inválido já é descartado pelo apiFetch; em falha de rede, mantém a sessão
        setSemConexao(!(err instanceof ApiError && err.status === 401));
      } finally {
        setCarregando(false);
      }
    }
    carregarUsuario();

    const encerrarSessao = () => setUsuario(null);
    window.addEventListener(EVENTO_SESSAO_EXPIRADA, encerrarSessao);
    return () => window.removeEventListener(EVENTO_SESSAO_EXPIRADA, encerrarSessao);
  }, [tentativa]);

  function tentarNovamente() {
    setCarregando(true);
    setTentativa((n) => n + 1);
  }

  async function logar(email: string, senha: string) {
    const resposta = await apiFetch<{ access_token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, senha }),
      auth: false,
    });
    setToken(resposta.access_token);
    const dados = await apiFetch<Usuario>("/auth/me");
    setUsuario(dados);
  }

  async function registrar(nome: string, email: string, senha: string) {
    await apiFetch("/auth/registrar", {
      method: "POST",
      body: JSON.stringify({ nome, email, senha }),
      auth: false,
    });
    await logar(email, senha);
  }

  function sair() {
    clearToken();
    // Recarrega de propósito, para não sobrar nada da sessão na memória
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  }

  async function alterarSenha(senhaAtual: string, novaSenha: string) {
    // As outras sessões caem; o token novo mantém esta
    const resposta = await apiFetch<{ access_token: string }>("/auth/senha", {
      method: "PUT",
      body: JSON.stringify({ senha_atual: senhaAtual, nova_senha: novaSenha }),
    });
    setToken(resposta.access_token);
  }

  async function excluirConta(senha: string) {
    await apiFetch("/auth/me", { method: "DELETE", body: JSON.stringify({ senha }) });
    sair();
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        carregando,
        semConexao,
        tentarNovamente,
        logar,
        registrar,
        sair,
        alterarSenha,
        excluirConta,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth precisa estar dentro de um AuthProvider");
  return context;
}
