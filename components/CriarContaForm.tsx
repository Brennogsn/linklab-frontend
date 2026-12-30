"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { apiFetch, mensagemDeErro } from "@/lib/api";

const CAMPOS = [
  { nome: "nome", rotulo: "Nome", tipo: "text" },
  { nome: "email", rotulo: "E-mail", tipo: "email" },
  // Visível de propósito: o administrador precisa passar a senha para a pessoa
  { nome: "senha", rotulo: "Senha (mínimo de 8 caracteres)", tipo: "text" },
] as const;

export default function CriarContaForm({ aoCriar }: { aoCriar: (email: string) => void }) {
  const [valores, setValores] = useState({ nome: "", email: "", senha: "" });
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvando(true);
    try {
      await apiFetch("/admin/contas", { method: "POST", body: JSON.stringify(valores) });
      aoCriar(valores.email);
    } catch (err) {
      setErro(mensagemDeErro(err));
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="flex flex-col gap-4">
      {CAMPOS.map(({ nome, rotulo, tipo }) => (
        <div key={nome}>
          <label htmlFor={`conta-${nome}`} className="mb-1 block text-xs text-gray-500 dark:text-gray-400">
            {rotulo}
          </label>
          <input
            id={`conta-${nome}`}
            type={tipo}
            required
            minLength={nome === "senha" ? 8 : undefined}
            autoComplete="off"
            autoCapitalize={nome === "nome" ? "words" : "none"}
            spellCheck={false}
            value={valores[nome]}
            onChange={(e) => setValores({ ...valores, [nome]: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-base sm:text-sm"
          />
        </div>
      ))}
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Passe a senha para a pessoa. Ela pode trocar em Configurações.
      </p>
      {erro && <p className="text-sm text-red-500">{erro}</p>}
      <button
        type="submit"
        disabled={salvando}
        className="flex items-center justify-center bg-purple-600 hover:bg-purple-700 transition text-white text-sm font-medium py-2.5 rounded-lg disabled:opacity-60"
      >
        {salvando ? <Loader2 className="animate-spin" size={16} /> : "Criar conta"}
      </button>
    </form>
  );
}
