import { useEffect, useState } from "react";
import { apiFetch, mensagemDeErro } from "@/lib/api";

/** Lista do administrador com busca: espera a pessoa parar de digitar e ignora respostas atrasadas. */
export function useBuscaAdmin<T>(rota: string) {
  const [busca, setBusca] = useState("");
  const [versao, setVersao] = useState(0);
  const [dados, setDados] = useState<T | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let atual = true;
    const espera = setTimeout(
      async () => {
        try {
          const resposta = await apiFetch<T>(`${rota}?busca=${encodeURIComponent(busca.trim())}`);
          if (!atual) return;
          setDados(resposta);
          setErro("");
        } catch (err) {
          if (atual) setErro(mensagemDeErro(err));
        }
      },
      busca ? 300 : 0,
    );
    return () => {
      atual = false;
      clearTimeout(espera);
    };
  }, [rota, busca, versao]);

  return { busca, setBusca, dados, erro, recarregar: () => setVersao((n) => n + 1) };
}
