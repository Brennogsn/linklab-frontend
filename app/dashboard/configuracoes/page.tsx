"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Loader2, Moon, Sun, Trash2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mensagemDeErro } from "@/lib/api";
import Modal from "@/components/Modal";

export default function ConfiguracoesPage() {
  const { usuario, alterarSenha, excluirConta } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();

  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarNovaSenha, setConfirmarNovaSenha] = useState("");
  const [salvandoSenha, setSalvandoSenha] = useState(false);
  const [mensagemSenha, setMensagemSenha] = useState("");
  const [erroSenha, setErroSenha] = useState("");

  const [modalExclusaoAberto, setModalExclusaoAberto] = useState(false);
  const [cienteExclusao, setCienteExclusao] = useState(false);
  const [senhaExclusao, setSenhaExclusao] = useState("");
  const [excluindo, setExcluindo] = useState(false);
  const [erroExclusao, setErroExclusao] = useState("");

  async function handleAlterarSenha(e: React.FormEvent) {
    e.preventDefault();
    setErroSenha("");
    setMensagemSenha("");

    if (novaSenha !== confirmarNovaSenha) {
      setErroSenha("As senhas novas não coincidem.");
      return;
    }

    if (novaSenha.length < 8) {
      setErroSenha("A nova senha precisa ter pelo menos 8 caracteres.");
      return;
    }

    setSalvandoSenha(true);
    try {
      await alterarSenha(senhaAtual, novaSenha);
      setMensagemSenha("Senha alterada com sucesso.");
      setSenhaAtual("");
      setNovaSenha("");
      setConfirmarNovaSenha("");
    } catch (err) {
      setErroSenha(mensagemDeErro(err));
    } finally {
      setSalvandoSenha(false);
    }
  }

  async function handleExcluirConta() {
    setErroExclusao("");
    setExcluindo(true);
    try {
      await excluirConta(senhaExclusao);
    } catch (err) {
      setErroExclusao(mensagemDeErro(err));
      setExcluindo(false);
    }
  }

  function fecharModalExclusao() {
    setModalExclusaoAberto(false);
    setCienteExclusao(false);
    setSenhaExclusao("");
    setErroExclusao("");
  }

  if (!usuario) return null;

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold mb-1">Configurações</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Gerencie sua conta e preferências
        </p>
      </div>

      {/* Perfil */}
      <section className="border border-gray-200 dark:border-white/10 rounded-xl p-5">
        <h2 className="text-sm font-semibold mb-4">Perfil</h2>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 shrink-0 rounded-full bg-purple-600 text-white flex items-center justify-center text-lg font-semibold">
            {usuario.nome.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-medium break-words">{usuario.nome}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 break-all">{usuario.email}</p>
          </div>
        </div>
      </section>

      {/* Aparência */}
      <section className="border border-gray-200 dark:border-white/10 rounded-xl p-5">
        <h2 className="text-sm font-semibold mb-4">Aparência</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme("light")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm border transition ${
              resolvedTheme === "light"
                ? "border-purple-500 bg-purple-50 dark:bg-purple-600/10 text-purple-600"
                : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400"
            }`}
          >
            <Sun size={16} />
            Tema Claro
          </button>
          <button
            onClick={() => setTheme("dark")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm border transition ${
              resolvedTheme === "dark"
                ? "border-purple-500 bg-purple-50 dark:bg-purple-600/10 text-purple-600 dark:text-purple-300"
                : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400"
            }`}
          >
            <Moon size={16} />
            Tema Escuro
          </button>
        </div>
      </section>

      {/* Segurança */}
      <section className="border border-gray-200 dark:border-white/10 rounded-xl p-5">
        <h2 className="text-sm font-semibold mb-4">Segurança</h2>
        <form onSubmit={handleAlterarSenha} className="flex flex-col gap-3">
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Senha atual</label>
            <input
              type="password"
              required
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Nova senha</label>
            <input
              type="password"
              required
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Confirmar nova senha</label>
            <input
              type="password"
              required
              value={confirmarNovaSenha}
              onChange={(e) => setConfirmarNovaSenha(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-purple-500 transition text-sm"
            />
          </div>

          {erroSenha && <p className="text-xs text-red-500">{erroSenha}</p>}
          {mensagemSenha && <p className="text-xs text-green-600 dark:text-green-400">{mensagemSenha}</p>}

          <button
            type="submit"
            disabled={salvandoSenha}
            className="self-start bg-purple-600 hover:bg-purple-700 transition text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-60"
          >
            {salvandoSenha ? <Loader2 className="animate-spin" size={14} /> : "Salvar nova senha"}
          </button>
        </form>
      </section>

      {/* Conta: a de administrador não pode ser excluída */}
      {!usuario.admin && (
        <section className="border border-red-200 dark:border-red-500/20 rounded-xl p-5">
          <h2 className="text-sm font-semibold mb-1 text-red-600 dark:text-red-400">Excluir conta permanentemente</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            Apaga sua conta, seus links curtos, os QR Codes e todo o histórico de cliques. Os links
            que você já compartilhou param de funcionar na hora. Não é possível recuperar depois.
          </p>
          <button
            onClick={() => setModalExclusaoAberto(true)}
            className="flex items-center gap-2 text-sm border border-red-300 dark:border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition px-4 py-2 rounded-lg"
          >
            <Trash2 size={14} />
            Excluir conta
          </button>
        </section>
      )}

      <Modal
        aberto={modalExclusaoAberto}
        aoFechar={fecharModalExclusao}
        titulo="Excluir conta permanentemente"
      >
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
          Você está prestes a excluir a conta <strong className="break-all">{usuario.email}</strong>.
          Ao confirmar:
        </p>
        <ul className="list-disc pl-5 mb-4 flex flex-col gap-1 text-sm text-gray-600 dark:text-gray-300">
          <li>seus links curtos e QR Codes param de funcionar;</li>
          <li>todas as estatísticas de cliques são apagadas;</li>
          <li>não será possível desfazer nem recuperar os dados.</li>
        </ul>
        <label className="flex items-start gap-3 p-3 mb-5 rounded-lg border border-red-200 dark:border-red-500/30 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={cienteExclusao}
            onChange={(e) => setCienteExclusao(e.target.checked)}
            className="mt-0.5 w-4 h-4 shrink-0 accent-red-600"
          />
          Estou ciente e tenho certeza de que quero excluir minha conta permanentemente.
        </label>
        <label className="block mb-5">
          <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Sua senha</span>
          <input
            type="password"
            autoComplete="current-password"
            value={senhaExclusao}
            onChange={(e) => setSenhaExclusao(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent outline-none focus:border-red-500 transition text-base sm:text-sm"
          />
        </label>
        {erroExclusao && <p className="text-xs text-red-500 mb-3">{erroExclusao}</p>}
        <div className="flex gap-3">
          <button
            onClick={fecharModalExclusao}
            className="flex-1 border border-gray-200 dark:border-white/10 text-sm py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleExcluirConta}
            disabled={!cienteExclusao || !senhaExclusao || excluindo}
            className="flex-1 bg-red-600 hover:bg-red-700 transition text-white text-sm py-2 rounded-lg flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {excluindo ? <Loader2 className="animate-spin" size={14} /> : "Excluir minha conta"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
