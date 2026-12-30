import { apiFetch } from "@/lib/api";
import { gravarStorage, lerStorage } from "@/lib/storage";

const CHAVE_CODIGO = "linklab-aparelho";
const CHAVE_NAO_CONTAR = "linklab-nao-contar";

export function lerCodigoAparelho() {
  return lerStorage("localStorage", CHAVE_CODIGO);
}

export function naoContar() {
  return lerStorage("localStorage", CHAVE_NAO_CONTAR) !== null;
}

/** Modelo do celular, quando o navegador informa (Chrome no Android). */
async function lerModelo(): Promise<string | undefined> {
  type Dados = { getHighEntropyValues?: (campos: string[]) => Promise<{ model?: string }> };
  const dados = (navigator as Navigator & { userAgentData?: Dados }).userAgentData;
  try {
    return (await dados?.getHighEntropyValues?.(["model"]))?.model || undefined;
  } catch {
    return undefined;
  }
}

let registroEmAndamento: Promise<void> = Promise.resolve();

/** Avisa a API que este aparelho abriu o site. O código é aleatório e fica salvo no navegador. */
export function registrarVisita() {
  const registro = enviarVisita();
  registroEmAndamento = registro.catch(() => {});
  return registro;
}

async function enviarVisita() {
  if (naoContar()) return;
  let codigo = lerCodigoAparelho();
  if (!codigo) {
    codigo = crypto.randomUUID();
    gravarStorage("localStorage", CHAVE_CODIGO, codigo);
    // Sem armazenamento, cada página pareceria um aparelho novo: melhor não registrar
    if (lerCodigoAparelho() !== codigo) return;
  }
  const modelo = await lerModelo();
  if (naoContar()) return;
  await apiFetch("/visitas", {
    method: "POST",
    body: JSON.stringify({ aparelho: codigo, modelo }),
    auth: false,
  });
}

/** Para de registrar este navegador e apaga o que já foi guardado dele. */
export async function pararDeContar() {
  gravarStorage("localStorage", CHAVE_NAO_CONTAR, "1");
  // Um registro que ainda está a caminho chegaria depois do apagar e recriaria o histórico
  await registroEmAndamento;
  const codigo = lerCodigoAparelho();
  if (!codigo) return;
  await apiFetch(`/visitas/${codigo}`, { method: "DELETE", auth: false });
  // Só esquece o código depois de apagar; se falhar, dá para tentar de novo
  gravarStorage("localStorage", CHAVE_CODIGO, null);
}

export function voltarAContar() {
  gravarStorage("localStorage", CHAVE_NAO_CONTAR, null);
}
